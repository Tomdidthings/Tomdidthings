const assert = require('node:assert/strict');
const { detectSentiment } = require('./sentiment.cjs');

for (const [rating, text, expected] of [
  [5, 'Great and friendly service', 'Positive'],
  [2, 'Great', 'Negative'],
  [3, 'Fast service', 'Neutral'],
  [5, 'Slow and rude', 'Negative'],
  [4, 'Fast but late', 'Neutral'],
]) {
  assert.equal(detectSentiment({ rating, text }), expected, text);
}
console.log('5 review cases passed');
