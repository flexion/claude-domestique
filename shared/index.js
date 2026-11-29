'use strict';

const fs = require('fs');
const path = require('path');
const os = require('os');

function ensureDir(dirPath) {
  try {
    if (!fs.existsSync(dirPath)) {
      fs.mkdirSync(dirPath, { recursive: true });
    }
  } catch {
    // Ignore
  }
}

/**
 * Resolve a plugin's state file.
 *
 * `homeDir` is injectable so callers - tests especially - can redirect state
 * away from the real home directory, rather than reading and writing the
 * user's actual ~/.claude/<plugin>-state.json.
 *
 * `sessionId` separates concurrent agents. A single file per machine is shared
 * by every session on it, so the recorded branch belongs to whichever session
 * wrote last - which made memento announce a branch switch in worktrees that
 * had never changed branch. The hook input carries session_id; when it is
 * absent the unsuffixed path is still used, so hosts that send no id keep
 * working as before. Stale files are swept at session start by
 * [pruneStateFiles].
 *
 * @param {string} pluginName
 * @param {string} [homeDir] - Defaults to the current user's home directory
 * @param {string} [sessionId] - Hook input session_id, when the host sends one
 * @returns {string} Absolute path to the state file
 */
function getStateFile(pluginName, homeDir = os.homedir(), sessionId = null) {
  const suffix = sessionKey(sessionId);
  const name = `${pluginName.toLowerCase()}-state${suffix ? `-${suffix}` : ''}.json`;
  return path.join(homeDir, '.claude', name);
}

/**
 * Reduce a host session id to a filename-safe key, or null when unusable.
 * Any character outside [A-Za-z0-9_-] is dropped rather than escaped - dots
 * included, so no id can form a traversal or a hidden file. The key only has to
 * be stable and distinct per session, not reversible.
 */
function sessionKey(sessionId) {
  if (typeof sessionId !== 'string') return null;
  const key = sessionId.replace(/[^A-Za-z0-9_-]/g, '').slice(0, 64);
  return key.length > 0 ? key : null;
}

// One state file per session means the directory grows by a file per plugin per
// agent launch, and a herd launches a lot of agents. Nothing else would ever
// remove them, so each session start sweeps the ones that have gone stale.
const STATE_RETENTION_MS = 7 * 24 * 60 * 60 * 1000;

function pruneStateFiles(directory, prefix, now = Date.now()) {
  let names;
  try {
    names = fs.readdirSync(directory);
  } catch {
    return; // No state directory yet.
  }

  for (const name of names) {
    if (!name.startsWith(prefix) || !name.endsWith('.json')) continue;
    const file = path.join(directory, name);
    try {
      if (now - fs.statSync(file).mtimeMs > STATE_RETENTION_MS) fs.unlinkSync(file);
    } catch {
      // A concurrent session may have removed or replaced it.
    }
  }
}

function loadState(filePath, defaultValue = {}) {
  try {
    if (fs.existsSync(filePath)) {
      return JSON.parse(fs.readFileSync(filePath, 'utf8'));
    }
  } catch {
    // Ignore
  }
  return defaultValue;
}

function saveState(filePath, state) {
  try {
    ensureDir(path.dirname(filePath));
    fs.writeFileSync(filePath, JSON.stringify(state, null, 2));
  } catch {
    // Ignore
  }
}

// Plugins provide observed state, not a second source of project instructions.
function eventResponse(eventName, augment = {}) {
  return {
    ...(augment.statusLine ? { systemMessage: augment.statusLine } : {}),
    hookSpecificOutput: {
      hookEventName: eventName,
      additionalContext: augment.additionalContext || '',
      ...augment.extra,
    },
  };
}

function processSessionStart(config, input) {
  pruneStateFiles(path.join(config.homeDir || os.homedir(), '.claude'), `${config.pluginName.toLowerCase()}-state-`);
  const augment = config.onSessionStart?.(input, { statusLine: '', additionalContext: '' });
  return eventResponse('SessionStart', augment || {});
}

function processUserPromptSubmit(config, input) {
  const augment = config.onUserPromptSubmit?.(input, { statusLine: '', additionalContext: '' });
  return eventResponse('UserPromptSubmit', augment || {});
}

function processHook(config, input) {
  if (input.hook_event_name === 'SessionStart') return processSessionStart(config, input);
  return processUserPromptSubmit(config, input);
}

const HOOK_OUTPUT_SCHEMA = {
  SessionStart: {
    top: ['systemMessage'],
    hookSpecific: ['hookEventName', 'additionalContext'],
  },
  UserPromptSubmit: {
    top: ['systemMessage'],
    hookSpecific: ['hookEventName', 'additionalContext'],
  },
};

function serializeHookOutput(result) {
  if (!result || typeof result !== 'object' || Array.isArray(result)) return {};
  const nested = result.hookSpecificOutput;
  if (nested && !nested.additionalContext && !result.systemMessage) return {};
  if (!nested || typeof nested !== 'object') return result;

  const schema = HOOK_OUTPUT_SCHEMA[nested.hookEventName];
  if (!schema) return result;

  const output = {};
  for (const field of schema.top) {
    if (result[field] !== undefined) output[field] = result[field];
  }
  const hookSpecificOutput = {};
  for (const field of schema.hookSpecific) {
    if (nested[field] !== undefined) hookSpecificOutput[field] = nested[field];
  }
  output.hookSpecificOutput = hookSpecificOutput;
  return output;
}

async function runHook(config) {
  let inputData = '';
  for await (const chunk of process.stdin) {
    inputData += chunk;
  }

  let input;
  try {
    input = inputData ? JSON.parse(inputData) : { cwd: process.cwd() };
  } catch {
    input = { cwd: process.cwd() };
  }

  // Merge cwd into config
  config.cwd = input.cwd || process.cwd();

  const result = processHook(config, input);
  console.log(JSON.stringify(serializeHookOutput(result)));
}

module.exports = {
  serializeHookOutput, runHook, processHook, processSessionStart, processUserPromptSubmit,
  getStateFile, sessionKey, pruneStateFiles, ensureDir, loadState, saveState,
};
