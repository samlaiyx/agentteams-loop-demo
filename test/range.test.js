const test = require('node:test');
const assert = require('node:assert');
const { range } = require('../src/range');

test('range(n) returns 1..n inclusive', () => {
  assert.deepStrictEqual(range(3), [1, 2, 3]);
  assert.deepStrictEqual(range(1), [1]);
});
