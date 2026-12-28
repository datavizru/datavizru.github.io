// The editor and the generator share vocabulary, but only the editor stores visible codes.
const { linkWords } = require('../assets/renderer/typograph.js');

function captionSpacing(text, language) {
  if (typeof text !== 'string') return text;
  return linkWords(text.replaceAll('{br}', '\n').replaceAll('\\n', '\n'), {
    language, prepositions: true, conjunctions: true, interjections: true, articles: language === 'en'
  });
}

module.exports = { captionSpacing };
