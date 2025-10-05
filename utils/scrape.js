const axios = require('axios');
const cheerio = require('cheerio');

/**
 * Attempt to fetch and parse the body text of a given publication URL.
 * For PMC articles the HTML structure contains an abstract within a
 * div[id=abstract] element.  If extraction fails the function
 * resolves to an empty string so that downstream summarisation will
 * fall back on the title alone.
 *
 * @param {string} url Link to the publication
 * @returns {Promise<string>} Extracted body text
 */
async function fetchArticleText(url) {
  try {
    const { data } = await axios.get(url, { timeout: 10000 });
    const $ = cheerio.load(data);
    // Try to extract the abstract if present
    const abstract = $('#abstract').text().trim();
    if (abstract) return abstract;
    // Fallback: extract all paragraphs within the article body
    const paragraphs = [];
    $('p').each((_, el) => {
      const text = $(el).text().trim();
      if (text) paragraphs.push(text);
    });
    return paragraphs.slice(0, 10).join(' ');
  } catch (err) {
    console.error('Failed to fetch article text:', url, err.message);
    return '';
  }
}

module.exports = { fetchArticleText };