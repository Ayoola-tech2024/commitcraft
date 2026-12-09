import test from 'node:test';
import assert from 'node:assert/strict';
import { parseGitCommandLine } from './gitCommandParser.ts';

test('returns unknown for empty input', () => {
  const result = parseGitCommandLine('   ');
  assert.equal(result.action, 'unknown');
});

test('parses clear command', () => {
  const result = parseGitCommandLine('clear');
  assert.equal(result.action, 'clear');
});

test('parses git commit with -m message', () => {
  const result = parseGitCommandLine('git commit -m "initial commit"');
  assert.equal(result.action, 'commit');
  assert.equal(result.message, 'initial commit');
});

test('parses bare status command', () => {
  const result = parseGitCommandLine('status');
  assert.equal(result.action, 'status');
});
