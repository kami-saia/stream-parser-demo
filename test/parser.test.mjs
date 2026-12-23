import test from 'node:test';
import assert from 'node:assert/strict';
import { parseJsonLines } from '../parser.mjs';

test('parses one object per line', () => {
  assert.deepEqual(parseJsonLines(['{"id":1}\n{"id":2}\n']), [{ id: 1 }, { id: 2 }]);
});
