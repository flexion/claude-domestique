/**
 * Tests for shared module
 */

const fs = require('fs');
const path = require('path');
const os = require('os');

const shared = require('../index.js');

describe('shared module', () => {
  let tmpDir;

  beforeEach(() => {
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'shared-test-'));
  });

  afterEach(() => {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  describe('state management', () => {
    it('getStateFile returns correct path', () => {
      const stateFile = shared.getStateFile('TestPlugin');
      expect(stateFile).toContain('.claude');
      expect(stateFile).toContain('testplugin-state.json');
    });

    it('getStateFile honours an injected home directory', () => {
      expect(shared.getStateFile('TestPlugin', tmpDir))
        .toBe(path.join(tmpDir, '.claude', 'testplugin-state.json'));
    });

    it('getStateFile defaults to the real home when none is injected', () => {
      expect(shared.getStateFile('TestPlugin'))
        .toBe(path.join(os.homedir(), '.claude', 'testplugin-state.json'));
    });

    it('getStateFile separates sessions by session_id', () => {
      expect(shared.getStateFile('TestPlugin', tmpDir, 'abc-123'))
        .toBe(path.join(tmpDir, '.claude', 'testplugin-state-abc-123.json'));
      expect(shared.getStateFile('TestPlugin', tmpDir, 'abc-123'))
        .not.toBe(shared.getStateFile('TestPlugin', tmpDir, 'def-456'));
    });

    it('getStateFile keeps a session id from escaping the state directory', () => {
      const stateFile = shared.getStateFile('TestPlugin', tmpDir, '../../etc/passwd');
      expect(path.dirname(stateFile)).toBe(path.join(tmpDir, '.claude'));
      expect(stateFile).not.toContain('..');
    });

    // One file per session per plugin, with a herd launching agents all day and
    // nothing else ever deleting them.
    it('pruneStateFiles removes stale state and keeps recent and unrelated files', () => {
      const directory = path.join(tmpDir, '.claude');
      fs.mkdirSync(directory, { recursive: true });
      const stale = path.join(directory, 'test-state-old.json');
      const recent = path.join(directory, 'test-state-new.json');
      const other = path.join(directory, 'other-plugin-state-old.json');
      const unrelated = path.join(directory, 'settings.json');
      for (const file of [stale, recent, other, unrelated]) fs.writeFileSync(file, '{}');

      const past = new Date(Date.now() - 8 * 24 * 60 * 60 * 1000);
      for (const file of [stale, other, unrelated]) fs.utimesSync(file, past, past);

      shared.pruneStateFiles(directory, 'test-state-');

      expect(fs.existsSync(stale)).toBe(false);
      expect(fs.existsSync(recent)).toBe(true);
      expect(fs.existsSync(other)).toBe(true);
      expect(fs.existsSync(unrelated)).toBe(true);
    });

    it('pruneStateFiles tolerates a directory that does not exist', () => {
      expect(() => shared.pruneStateFiles(path.join(tmpDir, 'absent'), 'test-state-')).not.toThrow();
    });

    it('a session start sweeps the plugin own stale state', () => {
      const directory = path.join(tmpDir, '.claude');
      fs.mkdirSync(directory, { recursive: true });
      const stale = path.join(directory, 'test-state-gone.json');
      fs.writeFileSync(stale, '{}');
      const past = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
      fs.utimesSync(stale, past, past);

      shared.processSessionStart({ pluginName: 'Test', pluginRoot: tmpDir, homeDir: tmpDir }, { cwd: tmpDir });

      expect(fs.existsSync(stale)).toBe(false);
    });

    it('sessionKey rejects ids that carry no usable characters', () => {
      expect(shared.sessionKey(null)).toBeNull();
      expect(shared.sessionKey('')).toBeNull();
      expect(shared.sessionKey('///')).toBeNull();
      expect(shared.sessionKey(42)).toBeNull();
      expect(shared.sessionKey('a'.repeat(200))).toHaveLength(64);
    });

    it('loadState returns default when file does not exist', () => {
      const stateFile = path.join(tmpDir, 'state.json');
      const state = shared.loadState(stateFile, { count: 0 });
      expect(state).toEqual({ count: 0 });
    });

    it('saveState and loadState work together', () => {
      const stateFile = path.join(tmpDir, 'state.json');
      shared.saveState(stateFile, { count: 5, data: 'test' });

      const loaded = shared.loadState(stateFile, {});
      expect(loaded).toEqual({ count: 5, data: 'test' });
    });
  });

  describe('mechanical hook dispatch', () => {
    it('does not load project or plugin instructions', () => {
      fs.mkdirSync(path.join(tmpDir, 'rules'));
      fs.writeFileSync(path.join(tmpDir, 'rules', 'policy.md'), 'UNREQUESTED POLICY');
      const config = { pluginName: 'Test', pluginRoot: tmpDir, homeDir: tmpDir };
      const result = shared.processSessionStart(config, { cwd: tmpDir });
      expect(shared.serializeHookOutput(result)).toEqual({});
    });

    it('is silent on an ordinary prompt without a changed observation', () => {
      const config = { pluginName: 'Test', homeDir: tmpDir };
      for (let i = 0; i < 20; i += 1) {
        expect(shared.serializeHookOutput(shared.processUserPromptSubmit(config, {}))).toEqual({});
      }
    });

    it('delivers observations and preserves internal metadata', () => {
      const config = {
        pluginName: 'Test', homeDir: tmpDir,
        onSessionStart: () => ({ additionalContext: 'Issue: 42', extra: { currentIssue: '42' } }),
      };
      const result = shared.processHook(config, { hook_event_name: 'SessionStart' });
      expect(result.hookSpecificOutput.currentIssue).toBe('42');
      expect(shared.serializeHookOutput(result)).toEqual({
        hookSpecificOutput: { hookEventName: 'SessionStart', additionalContext: 'Issue: 42' },
      });
    });
  });
});

// Codex validates hook stdout against a strict schema and rejects an unknown field
// inside hookSpecificOutput, reporting only "hook returned invalid session start
// JSON output". Memento and Onus both emitted plugin metadata there and both
// failed on Codex while Mantra, which builds its own minimal envelope, passed.
describe('serializeHookOutput', () => {
  const { serializeHookOutput } = require('../index');

  const SESSION_START = {
    systemMessage: '📍 Memento: issue-feature-42-auth.md',
    hookSpecificOutput: {
      hookEventName: 'SessionStart',
      additionalContext: 'context',
      files: ['sessions'],
      tokens: 42,
      source: 'startup',
      sessionPath: '/abs/.claude/sessions/x.md',
      isNew: false,
    },
  };

  const USER_PROMPT_SUBMIT = {
    systemMessage: '📍 Onus: #42',
    hookSpecificOutput: {
      hookEventName: 'UserPromptSubmit',
      additionalContext: 'context',
      promptCount: 3,
      refreshed: true,
      currentIssue: '42',
      platform: 'github',
      branchChanged: true,
    },
  };

  test('emits only hookEventName and additionalContext for SessionStart', () => {
    const output = serializeHookOutput(SESSION_START);
    expect(Object.keys(output.hookSpecificOutput).sort())
      .toEqual(['additionalContext', 'hookEventName']);
    expect(output.systemMessage).toBe('📍 Memento: issue-feature-42-auth.md');
    expect(Object.keys(output).sort()).toEqual(['hookSpecificOutput', 'systemMessage']);
  });

  test('emits only hookEventName and additionalContext for UserPromptSubmit', () => {
    const output = serializeHookOutput(USER_PROMPT_SUBMIT);
    expect(Object.keys(output.hookSpecificOutput).sort())
      .toEqual(['additionalContext', 'hookEventName']);
    expect(Object.keys(output).sort()).toEqual(['hookSpecificOutput', 'systemMessage']);
  });

  // Named individually because each one was observed in a failing payload.
  test.each([
    'files', 'tokens', 'source', 'currentIssue', 'platform',
    'promptCount', 'refreshed', 'sessionPath', 'branchChanged', 'isNew',
  ])('strips the unsupported field %s', field => {
    for (const result of [SESSION_START, USER_PROMPT_SUBMIT]) {
      expect(serializeHookOutput(result).hookSpecificOutput).not.toHaveProperty(field);
    }
  });

  test('a plugin extra cannot reintroduce an unknown field', () => {
    const output = serializeHookOutput({
      hookSpecificOutput: {
        hookEventName: 'SessionStart',
        additionalContext: 'c',
        somethingNewAPluginAdds: 'x',
      },
    });
    expect(Object.keys(output.hookSpecificOutput)).toEqual(['hookEventName', 'additionalContext']);
  });

  test('the returned object keeps its metadata for the hooks own tests', () => {
    const before = JSON.stringify(SESSION_START);
    serializeHookOutput(SESSION_START);
    expect(JSON.stringify(SESSION_START)).toBe(before);
  });

  // checkpoint.js and herdr-orient.js already build minimal envelopes for these.
  test('passes through events it does not constrain', () => {
    const preToolUse = { hookSpecificOutput: { hookEventName: 'PreToolUse', additionalContext: 'c' } };
    expect(serializeHookOutput(preToolUse)).toEqual(preToolUse);
  });

  test('tolerates an empty or malformed result', () => {
    expect(serializeHookOutput({})).toEqual({});
    expect(serializeHookOutput(null)).toEqual({});
    expect(serializeHookOutput([])).toEqual({});
    expect(serializeHookOutput({ hookSpecificOutput: null })).toEqual({ hookSpecificOutput: null });
  });
});
