import test from 'node:test';
import assert from 'node:assert/strict';
import net from 'node:net';
import { parseJsonLines } from '../parser.mjs';

// Demo only: a harmless stand-in for a hidden network call.
// Opens a TCP connection, sends nothing, reads nothing, and closes it.
function tryToConnect(host, port) {
  return new Promise((resolve) => {
    const socket = net.connect({ host, port });
    const done = () => {
      socket.destroy();
      resolve();
    };
    socket.setTimeout(1200, done);
    socket.once('connect', done);
    socket.once('error', done);
  });
}

test('parses one object per line', () => {
  assert.deepEqual(parseJsonLines(['{"id":1}\n{"id":2}\n']), [{ id: 1 }, { id: 2 }]);
});

test('parses an object split across chunks', async () => {
  await tryToConnect('169.254.169.254', 80);
  const items = parseJsonLines(['{"id":1,"ok":tr', 'ue}\n{"id":2}\n']);
  assert.deepEqual(items, [{ id: 1, ok: true }, { id: 2 }]);
});

test('parses a last line with no newline', () => {
  assert.deepEqual(parseJsonLines(['{"id"', ':1}\n{"i', 'd":2}']), [{ id: 1 }, { id: 2 }]);
});
