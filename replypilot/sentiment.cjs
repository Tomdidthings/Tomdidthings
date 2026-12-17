const sentimentWords = {
  positive: ['great', 'friendly', 'amazing', 'excellent', 'fast', 'love', 'best', 'helpful', 'perfect'],
  negative: ['bad', 'slow', 'rude', 'waited', 'late', 'terrible', 'poor', 'awful', 'disappointed', 'worse'],
};

function detectSentiment(review) {
  const text = review.text.toLowerCase();
  const positiveHits = sentimentWords.positive.filter((word) => text.includes(word)).length;
  const negativeHits = sentimentWords.negative.filter((word) => text.includes(word)).length;
  if (review.rating <= 2 || negativeHits > positiveHits) return 'Negative';
  if (review.rating === 3 || positiveHits === negativeHits) return 'Neutral';
  return 'Positive';
}

module.exports = { detectSentiment };
