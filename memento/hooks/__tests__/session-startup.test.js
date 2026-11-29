const fs = require('fs');
const os = require('os');
const path = require('path');
const { execFileSync } = require('child_process');
const { processHook } = require('../session-startup');
const { serializeHookOutput } = require('../../../shared');

let root;
let homeDir;
const git = (...args) => execFileSync('git', args, { cwd: root, stdio: 'pipe' });
const call = (event = 'UserPromptSubmit', id = 'one') => processHook({
  cwd: root, hook_event_name: event, session_id: id,
}, { homeDir });

beforeEach(() => {
  root = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'memento-discovery-')));
  homeDir = fs.mkdtempSync(path.join(os.tmpdir(), 'memento-home-'));
  git('init', '-b', 'main');
});
afterEach(() => {
  fs.rmSync(root, { recursive: true, force: true });
  fs.rmSync(homeDir, { recursive: true, force: true });
});

test('startup and prompts never create a session or require one', () => {
  git('checkout', '-b', 'feature/fix');
  expect(serializeHookOutput(call('SessionStart'))).toEqual({});
  expect(serializeHookOutput(call())).toEqual({});
  expect(fs.existsSync(path.join(root, '.memento'))).toBe(false);
});

test('existing session paths are delivered on startup and resume, but not repeated', () => {
  const dir = path.join(root, '.memento', 'sessions');
  fs.mkdirSync(dir, { recursive: true });
  const file = path.join(dir, 'main.md');
  fs.writeFileSync(file, '# Current state');
  expect(call('SessionStart').hookSpecificOutput.additionalContext).toContain(file);
  expect(serializeHookOutput(call())).toEqual({});
  expect(call('SessionStart').hookSpecificOutput.additionalContext).toContain(file);
});

test('branch and session-file changes are observed independently in each host session', () => {
  call('SessionStart', 'one');
  call('SessionStart', 'two');
  git('checkout', '-b', 'feature/fix');
  const dir = path.join(root, '.memento', 'sessions');
  fs.mkdirSync(dir, { recursive: true });
  const file = path.join(dir, 'feature-fix.md');
  fs.writeFileSync(file, '# Current state');
  expect(call().hookSpecificOutput.additionalContext).toContain(file);
  expect(call('UserPromptSubmit', 'two').hookSpecificOutput.additionalContext).toContain(file);
  expect(serializeHookOutput(call())).toEqual({});
});

test('configured and legacy paths still use the resolver', () => {
  fs.mkdirSync(path.join(root, '.claude', 'sessions'), { recursive: true });
  const file = path.join(root, '.claude', 'sessions', 'main.md');
  fs.writeFileSync(file, '# Legacy state');
  expect(call('SessionStart').hookSpecificOutput).toMatchObject({ sessionPath: file, legacy: true });
  expect(fs.existsSync(path.join(root, '.memento', 'sessions'))).toBe(false);
});
