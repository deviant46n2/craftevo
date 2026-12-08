import test from 'node:test';
import assert from 'node:assert/strict';
import { parseOwnerCommand } from '../src/commands.js';

test('parses explicit owner commands and natural aliases', () => {
  assert.equal(parseOwnerCommand('!come'), 'come');
  assert.equal(parseOwnerCommand('come here'), 'come');
  assert.equal(parseOwnerCommand('follow me'), 'follow');
  assert.equal(parseOwnerCommand('stop following'), 'stop');
  assert.equal(parseOwnerCommand('!status'), 'status');
  assert.equal(parseOwnerCommand('help'), 'help');
});

test('ignores unrelated chat and empty messages', () => {
  assert.equal(parseOwnerCommand('hello everyone'), null);
  assert.equal(parseOwnerCommand(''), null);
  assert.equal(parseOwnerCommand('build an iron farm'), null);
});

test('recognizes a bot-addressed command', () => {
  assert.equal(parseOwnerCommand('@CraftEvo, come here!', 'CraftEvo'), 'come');
  assert.equal(parseOwnerCommand('CraftEvo: follow me', 'CraftEvo'), 'follow');
});
