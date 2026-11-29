#!/usr/bin/env node
'use strict';

const { execFileSync } = require('child_process');
const fs = require('fs');
let shared;
try { shared = require('../lib/shared'); } catch { shared = require('../../shared'); }
const paths = require('../lib/paths');

function git(cwd, args) {
  try { return execFileSync('git', args, { cwd, encoding: 'utf8', stdio: ['pipe', 'pipe', 'pipe'] }).trim(); }
  catch { return null; }
}

function observe(input, force = false) {
  const cwd = input.cwd || process.cwd();
  const gitRoot = git(cwd, ['rev-parse', '--show-toplevel']);
  const branch = git(cwd, ['branch', '--show-current']);
  if (!gitRoot || !branch) return {};
  const session = paths.resolveSession(gitRoot, branch);
  const sessionExists = fs.existsSync(session.sessionPath);
  const stateFile = shared.getStateFile('Memento', input.homeDir, input.session_id);
  const state = shared.loadState(stateFile);
  const observation = JSON.stringify([gitRoot, branch, session.sessionPath, sessionExists, session.warnings]);
  if (!force && state.observation === observation) return {};
  shared.saveState(stateFile, { observation, hadSession: sessionExists });
  const context = [];
  if (sessionExists) {
    context.push(`📂 Session: ${session.sessionPath}`);
    context.push(`🗂️ Branch metadata: ${session.branchMetadataPath}`);
  }
  if (!sessionExists && state.hadSession) context.push(`Memento: no session for branch ${branch}`);
  for (const warning of session.warnings) context.push(`memento: ${warning}`);
  return {
    additionalContext: context.join('\n'),
    extra: { sessionPath: session.sessionPath, sessionExists, legacy: session.legacy },
  };
}

function processHook(input, overrides = {}) {
  return shared.processHook({
    pluginName: 'Memento',
    ...overrides,
    onSessionStart: value => observe(value, true),
    onUserPromptSubmit: value => observe(value),
  }, { ...input, homeDir: overrides.homeDir });
}

if (require.main === module) {
  let input = '';
  process.stdin.setEncoding('utf8');
  process.stdin.on('data', chunk => { input += chunk; });
  process.stdin.on('end', () => {
    try { console.log(JSON.stringify(shared.serializeHookOutput(processHook(JSON.parse(input))))); }
    catch (error) {
      process.stderr.write(`memento: session discovery unavailable: ${error.message}\n`);
      console.log('{}');
    }
  });
}

module.exports = { processHook };
