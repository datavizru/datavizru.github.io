// Keep function words with their complements when the renderer wraps a caption.
const glueWords = new Set((
  'без безо благодаря в во вне внутри возле вокруг вместо вдоль до для за из из-за из-под изо ' +
  'к ко кроме между меж мимо на над надо напротив насчёт насчет несмотря о об обо около от ото ' +
  'перед передо по под подо после посреди при про против путём путем ради с со сверх сквозь ' +
  'согласно среди через чрез у и а но да или либо ни зато однако что чтобы чтоб если когда ' +
  'пока поскольку потому так как хотя хоть будто словно точно нежели чем также тоже причём причем ' +
  'about above across after against along alongside amid among around as at before behind below ' +
  'beneath beside between beyond by despite during except for from in inside into near of off ' +
  'on onto outside over since through throughout to toward towards under until upon via with ' +
  'within without and or nor but if unless whereas whether while although because than that'
).split(/\s+/));
const interjections = new Set('ах ох ой ай эх эй ого увы ура ух уф фу ба ну wow oh ah hey alas ouch oops hooray'.split(' '));

function captionSpacing(text) {
  if (typeof text !== 'string') return text;
  // Match standalone words, leaving URLs, hyphenated names and explicit line breaks intact.
  return text.replaceAll('{br}', '\n').replaceAll('\\n', '\n').replace(/(?<![^\s«“„(\[])\p{L}+(?:-\p{L}+)*([,!?…]?) +(?=[\p{L}\p{N}«“„"'(])/gu,
    (match, punctuation) => {
      const token = match.trimEnd();
      const word = (punctuation ? token.slice(0, -1) : token).toLowerCase();
      return (interjections.has(word) || (!punctuation && glueWords.has(word))) ? token + '\u00a0' : match;
    });
}

module.exports = { captionSpacing };
