const test = require('node:test');
const assert = require('node:assert');
const { sumArray } = require('../src/sum');

test('sumArray adds every element', () => {
  assert.strictEqual(sumArray([1, 2, 3, 4]), 10);
  assert.strictEqual(sumArray([]), 0);
  assert.strictEqual(sumArray([7]), 7);
});
