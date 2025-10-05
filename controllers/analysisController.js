const Publication = require('../models/publicationModel');

// Very simple list of stop words for word frequency analysis
const STOPWORDS = new Set([
  'the', 'and', 'of', 'in', 'to', 'a', 'for', 'with', 'on', 'at', 'by', 'an',
  'as', 'is', 'are', 'from', 'that', 'be', 'can', 'this', 'into', 'using',
  'during', 'their', 'over', 'effects', 'study', 'studies', 'analysis',
]);

/**
 * Generate basic statistics for the dataset.  Returns total count,
 * counts by publication year (if available) and the top ten words
 * appearing across all titles after removing stop words and
 * punctuation.
 */
exports.getStats = async (req, res, next) => {
  try {
    const pubs = await Publication.find();
    const total = pubs.length;
    const yearCounts = {};
    const wordCounts = {};
    pubs.forEach(pub => {
      if (pub.year) {
        yearCounts[pub.year] = (yearCounts[pub.year] || 0) + 1;
      }
      // Tokenise title into words
      const tokens = pub.title
        .toLowerCase()
        .replace(/[^a-z0-9\s]/g, '')
        .split(/\s+/)
        .filter(t => t && !STOPWORDS.has(t));
      tokens.forEach(word => {
        wordCounts[word] = (wordCounts[word] || 0) + 1;
      });
    });
    // Top ten words
    const topWords = Object.entries(wordCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 10)
      .map(([word, count]) => ({ word, count }));
    res.json({ totalPublications: total, yearCounts, topWords });
  } catch (err) {
    next(err);
  }
};