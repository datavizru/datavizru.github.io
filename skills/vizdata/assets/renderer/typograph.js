/* Авторские тексты. Локаль и разделители приходят из проекта, в настройках хранятся только правила. */
const VizTypograph = (() => {
  const defaults = {
    quotes:"auto", dash:true, ranges:true, punctuation:true, minus:true,
    spaces:true, prepositions:true, conjunctions:true, interjections:true, particles:true, articles:true,
    initials:true, units:true, currency:false
  };
  const nbsp = "\u00a0";
  const articles = new Set(["a", "an", "the"]);
  const wordGroups = {
    prepositions: new Set((
      "без безо благодаря в во вне внутри возле вокруг вместо вдоль до для за из из-за из-под изо " +
      "к ко кроме между меж мимо на над надо напротив насчёт насчет несмотря о об обо около от ото " +
      "перед передо по под подо после посреди при про против путём путем ради с со сверх сквозь " +
      "согласно среди через чрез у " +
      "about above across after against along alongside amid among around as at before behind below " +
      "beneath beside between beyond by despite during except for from in inside into near of off " +
      "on onto outside over since through throughout to toward towards under until upon via with within without"
    ).split(" ")),
    conjunctions: new Set((
      "и а но да или либо ни зато однако что чтобы чтоб если когда пока поскольку потому так как хотя хоть " +
      "будто словно точно нежели чем также тоже причём причем and or nor but if unless whereas whether while although because than that"
    ).split(" ")),
    interjections: new Set("ах ох ой ай эх эй ого увы ура ух уф фу ба ну wow oh ah hey alas ouch oops hooray".split(" "))
  };

  function settings(saved){
    const options = {...defaults};
    for (const key of Object.keys(defaults)) {
      if (key === "quotes") continue;
      const value = saved?.[key] ?? (key in wordGroups || key === "particles" || key === "articles" ? saved?.shortWords : undefined);
      if (typeof value === "boolean") options[key] = value;
    }
    if (["auto", "text", "ru", "en", "keep"].includes(saved?.quotes)) options.quotes = saved.quotes;
    return options;
  }

  // Общие правила редактора и автономного генератора. Запятая остаётся при междометии.
  function linkWords(text, rules){
    return text.replace(/(?<![^\s«“‘„(\[])(\p{L}+(?:-\p{L}+)*)([,!?…]?) +(?=[\p{L}\p{N}«“‘„"'(№−$€£₽\uE000])/gu,
      (match, token, mark) => {
        const word = token.toLowerCase();
        if (rules.language === "en" && /[а-яё]/i.test(word)) return match;
        if (rules.language === "ru" && /[a-z]/i.test(word)) return match;
        const link = (rules.interjections && wordGroups.interjections.has(word)) ||
          (!mark && ((rules.prepositions && wordGroups.prepositions.has(word)) ||
            (rules.conjunctions && wordGroups.conjunctions.has(word)) ||
            (rules.articles && articles.has(word)) ||
            (rules.particles && word === "не")));
        return link ? token + mark + nbsp : match;
      });
  }

  // Парные прямые кавычки. Не достраиваем незакрытые пары и не трогаем дюймы.
  function quotes(text, style){
    if (style === "keep" || !text.includes('"')) return text;
    const ru = style === "ru" || (style === "auto" && /[а-яё]/i.test(text));
    const pairs = ru ? ["«»", "„“"] : ["“”", "‘’"];
    const chars = text.split(""), stack = [];
    let french = false;
    for (let i = 0; i < chars.length; i++){
      if (chars[i] === "«") french = true;
      if (chars[i] === "»") french = false;
      if (chars[i] !== '"') continue;
      const open = !i || /[\s([{«„—–-]/.test(chars[i-1]) || stack.at(-1) === i - 1;
      if (open && chars[i+1] && (!stack.length || !/[\s.,:;!?»)]/.test(chars[i+1]))) {
        stack.push(i);
      } else if (stack.length) {
        const start = stack.pop();
        const pair = pairs[stack.length || french ? 1 : 0];
        chars[start] = pair[0];
        chars[i] = pair[1];
      }
    }
    return chars.join("");
  }

  function calendarRange(names){
    return new RegExp("(?<!\\p{L})(" + names + ") *[-–] *(" + names + ")(?!\\p{L})", "giu");
  }
  const russianRange = calendarRange("январь|февраль|март|апрель|май|июнь|июль|август|сентябрь|октябрь|ноябрь|декабрь|" +
    "понедельник|вторник|среда|четверг|пятница|суббота|воскресенье");
  const englishRange = calendarRange("January|February|March|April|May|June|July|August|September|October|November|December|" +
    "Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday");

  function regionalRules(options, context){
    const rules = settings(options);
    const language = context.locale ? new Intl.Locale(context.locale).language : "";
    const en = language === "en";
    rules.language = language;
    rules.articles &&= en;
    rules.particles &&= !language || language === "ru";
    if (rules.quotes === "auto" && (en || language === "ru")) rules.quotes = language;
    if (rules.quotes === "text") rules.quotes = "auto";
    rules.decimal = context.decimal ?? (en ? "." : ",");
    rules.thousands = context.thousands ?? (en ? "," : " ");
    // В тексте разряды одного числа не должны оказаться на разных строках.
    if (rules.thousands === " ") rules.thousands = nbsp;
    return rules;
  }

  // Работаем со строками, чтобы не округлять суммы и не терять конечные нули.
  const number = String.raw`(?:\d{1,3}(?:[., \u00a0\u202f]\d{3}){1,5}(?:[.,]\d{1,15})?|\d{1,18}(?:[.,]\d{1,15})?)`;
  const quantity = number + "(?:–" + number + ")?";
  function localNumber(raw, rules, prefixed = false){
    const digits = raw.replace(/[ \u00a0\u202f]/g, "");
    const split = Math.max(digits.lastIndexOf("."), digits.lastIndexOf(","));
    // У суммы с префиксом $1,234 запятая отделяет разряды и после перехода на ru-RU.
    const grouped = /^[1-9]\d{0,2}([.,])\d{3}(?:\1\d{3})*$/.test(digits) &&
      (split > 3 || digits[split] === rules.thousands || (digits[split] === "," && rules.decimal === ".") ||
        (prefixed && rules.language === "ru" && digits[split] === ","));
    const fraction = split >= 0 && !grouped;
    const whole = (fraction ? digits.slice(0, split) : digits).replace(/[.,]/g, "");
    return whole.replace(/\B(?=(\d{3})+$)/g, rules.thousands) + (fraction ? rules.decimal + digits.slice(split + 1) : "");
  }

  const currency = String.raw`(?:руб\.?|rub|usd|eur|gbp|[$€£₽])`;
  const amount = new RegExp(String.raw`(?<![\p{L}\d.,])([+−-]?)(?:(${currency})[ \u00a0]*([+−-]?)(${quantity})|(${quantity})[ \u00a0]*(${currency}))(?![\p{L}\d]|[.,]\d)`, "giu");
  const symbols = { usd:"$", eur:"€", gbp:"£", rub:"₽", "руб":"₽", "руб.":"₽" };
  function money(text, rules){
    return text.replace(amount, (match, sign, before, innerSign, prefixNumber, suffixNumber, after) => {
      if (sign && innerSign) return match;
      const unit = before || after;
      const symbol = symbols[unit.toLowerCase()] || unit;
      const western = !!before || /^(usd|gbp)$/i.test(after);
      const parts = (prefixNumber || suffixNumber).split("–").map(n => localNumber(n, rules, western));
      const value = rules.language === "en" ? parts.map(n => symbol + n).join("–") : parts.join("–") + nbsp + symbol;
      const polarity = sign || innerSign || "";
      return (rules.minus && polarity === "-" ? "−" : polarity) + value;
    });
  }

  const commonUnits = "°[CF]|px|km|kg|mm|cm|ms|GB|MB|kWh|kW|MW|GW|m|g|mg|ml|L|h|min|s|m²|m³";
  function measurement(units){
    return new RegExp(String.raw`(?<![\p{L}\d.,])(${quantity})[ \u00a0\u202f]*(%|(?:${commonUnits}|${units})(?![\p{L}\d]))`, "gu");
  }
  const enMeasurement = measurement("mi|ft|yd|lb|lbs|oz|mph|gal|hr|hrs|sec|million|billion|trillion");
  const ruMeasurement = measurement("°С|тыс|млн|млрд|трлн|руб|кг|мг|г|т|л|км|м|см|мм|ч|мин|сек|шт|лет|год|года|году|дней|мес|кВт|ГВт|ГБ|МБ");

  function line(text, rules){
    const en = rules.language === "en";
    let s = quotes(text, rules.quotes);
    if (rules.spaces) {
      s = s.replace(/ +/g, " ").replace(/^ | $/g, "")
        .replace(/([«„(\[]) /g, "$1").replace(/ (?=[,.;:!?…»)\]])/g, "");
    }
    if (rules.punctuation) {
      s = s.replace(/\.{3,}/g, "…").replace(/([,;])\1+/g, "$1").replace(/[!?]{2,}/g, signs =>
          signs.includes("!") && signs.includes("?") ? "?!" : signs[0]);
    }
    if (rules.ranges) {
      s = s.replace(/(?<![\p{L}\d.])(\d{4}) *[-–] *(\d{4})(?![\p{L}\d])/gu, "$1–$2")
        .replace(/(\d)-(?=[$€£₽]\d)/g, "$1–")
        .replace(/(?<![\p{L}\d])(\d+(?:[.,]\d+)?)-(\d+(?:[.,]\d+)?)(?![\p{L}\d])/gu, "$1–$2")
        .replace(/(?<![\p{L}\d])([IVXLCDM]+)-([IVXLCDM]+)(?![\p{L}\d])/gu, "$1–$2")
        .replace(en ? englishRange : russianRange, "$1–$2");
    }
    if (rules.minus) s = s.replace(/(^|[\s(=,:;—]|[$€£₽])-(?=\d|[$€£₽]\d)/g, "$1−");
    if (rules.dash) {
      s = s.replace(/^(?:--?|—) +(?=\S)/, en ? "—" : "—" + nbsp)
        .replace(/(\S)[ \u00a0]+(--?|—) +(?=\S)/g, (match, left, dash, index, src) =>
          /\d/.test(left) && dash === "-" && /^[\$€£₽]?\d/.test(src.slice(index + match.length, index + match.length + 2))
            ? match : left + (en ? "—" : nbsp + "— "));
    }
    if (rules.currency) s = money(s, rules);
    if (rules.initials) {
      if (en) s = s.replace(/(?<![\p{L}.])((?:[A-Z]\.[ \u00a0]*){1,5})(?=\p{Lu}\p{Ll})/gu, match => {
        const compact = match.replace(/[ \u00a0]/g, "");
        if (/^(?:U\.S\.(?:A\.)?|U\.K\.|E\.U\.|U\.N\.|D\.C\.)$/.test(compact)) return match;
        return compact.replaceAll(".", "." + nbsp);
      });
      else s = s.replace(/(?<!\p{L})([А-ЯЁA-Z]\.)(?: *([А-ЯЁA-Z]\.))? +(?=[А-ЯЁA-Z][а-яёa-z])/gu,
        (_, first, second) => first + (second || "") + nbsp);
    }
    if (rules.units) {
      s = s.replace(en ? enMeasurement : ruMeasurement, (_, value, unit) =>
        value.split("–").map(n => localNumber(n, rules)).join("–") + (unit === "%" ? "" : nbsp) + unit);
      if (!en) s = s.replace(/(\d) *(?=[$€£₽](?!\d))/g, "$1" + nbsp);
      s = s.replace(/([№§]) *(?=\d)/g, "$1" + nbsp);
    }
    s = linkWords(s, rules);
    if (rules.particles) s = s.replace(/(?<! ) +(?=(?:бы|же|ли)(?!\p{L}))/giu, nbsp);
    return s;
  }

  function format(text, options = {}, context = {}){
    if (!text) return text;
    const rules = regionalRules(options, context);
    // Сохраняем разметку Vizdata, ссылки, почту, даты, версии и номера телефонов.
    const saved = [];
    const protectedText = text.replace(/\uE000|(?:https?:\/\/|www\.)[^\s<>"«»]+|(?<![\w.+-])[\w.+-]+@[\w.-]+\.\w+|\{(?!br\})[\w.-]+\}|&nbsp;|\\t|(?:\+7|8) ?\(?\d{3}\)?[ -]\d{3}[ -]\d{2}[ -]\d{2}|(?<!\d)(?:\+?1[ .-]?)?(?:\(\d{3}\) ?|\d{3}[ .-])\d{3}[ .-]\d{4}(?!\d)|(?<!\d)\d+(?:[./]\d+){2,}|(?<!\d)\d+(?:-\d+){2,}/gi,
      item => {
        // Группировка 1.234.567 не является датой или версией.
        if (/^\d{1,3}(?:\.\d{3}){2,}$/.test(item)) return item;
        saved.push(item);
        return "\uE000";
      });
    let i = 0;
    return protectedText.split(/(\r\n?|\n|\\n|\{br\})/).map((part, index) => index % 2 ? part : line(part, rules))
      .join("").replace(/\uE000/g, () => saved[i++]);
  }

  // В поле используем тот же код, что и кнопка «Неразрывный пробел».
  // Перед следующим проходом возвращаем пробел для правил кавычек, сумм и тире.
  function formatField(text, options, context){
    return format(text.replaceAll("{nbsp}", nbsp), options, context).replaceAll(nbsp, "{nbsp}");
  }

  // Для авторского текста берём только разделители, без округления, префиксов и масштаба D3.
  function textContext(id){
    const axis = id === "axisTitleX" ? "x" : id === "axisTitleY" ? "y" : null;
    const { decimal, thousands } = axis ? axisNumberFormat(axis) : valueLabelNumberFormat();
    return { locale:state.dataLocale, decimal, thousands };
  }

  // Словарь нужен только после нажатия «Ёфикатор». Скрипты работают и через file://.
  const yoScripts = new Map();
  function loadYoScript(name){
    if (!yoScripts.has(name)) {
      yoScripts.set(name, new Promise((resolve, reject) => {
        const script = document.createElement("script");
        script.src = "./js/" + name + ".js?v=" + (name === "yo" ? 3 : 2);
        script.onload = resolve;
        script.onerror = () => {
          yoScripts.delete(name);
          script.remove();
          reject(new Error(name));
        };
        document.head.append(script);
      }));
    }
    return yoScripts.get(name);
  }

  function buildPanel(panel, context, axes){
    const rules = regionalRules({}, context);
    const en = rules.language === "en";
    const example = en ? "in May" : "в мае";
    const differentAxes = axes.some(a => a.decimal !== context.decimal || a.thousands !== context.thousands);
    const toggle = (key, label, sample = "", hint = label) => `
      <div class="row" title="${hint}">
        <label for="typo-${key}">${label}</label>${sample ? `<small translate="no" aria-hidden="true">${escHtml(sample)}</small>` : ""}
        <span class="switch"><input type="checkbox" id="typo-${key}" name="${key}"><span class="track"></span></span>
      </div>`;
    panel.innerHTML = `
      <div class="typograph-actions">
        <button type="button" class="btn" id="typographApply" title="Кнопка исправляет тексты диаграммы. Данные в таблице не меняются.">Применить к текстам</button>
        <button type="button" class="btn icon" id="typographReset" title="Сбросить настройки типографа" aria-label="Сбросить настройки типографа">${uiIcon("reset")}</button>
      </div>
      ${rules.language === "ru" ? '<button type="button" class="btn" id="typographYo" title="Восстановить букву ё в текстах диаграммы">Ёфикатор</button>' : ""}
      <div role="status" id="typographStatus"></div>
      <h3>Знаки и пробелы</h3>
      <div class="row">
        <label for="typo-quotes">Кавычки</label>
        <select id="typo-quotes" name="quotes">
          <option value="auto">По локали данных</option>
          <option value="text">По языку текста</option>
          <option value="ru">«…», „…“</option>
          <option value="en">“…”, ‘…’</option>
          <option value="keep">Не менять</option>
        </select>
      </div>
      ${toggle("dash", "Тире в тексте", en ? "then—now" : "тогда — сейчас", "Заменить дефис между словами на длинное тире")}
      ${toggle("ranges", "Диапазоны", "2018–2026", "Поставить среднее тире между числами, месяцами и днями недели")}
      ${toggle("punctuation", "Многоточие и повторы", "… ?!", "Заменить три точки многоточием и убрать повторяющиеся знаки")}
      ${toggle("spaces", "Убирать лишние пробелы")}
      <h3>Неразрывные пробелы</h3>
      <p class="panel-note" id="typographExample" translate="no"></p>
      ${toggle("prepositions", "После предлогов", example)}
      ${toggle("conjunctions", "После союзов", en ? "and again" : "и снова")}
      ${toggle("interjections", "После междометий", en ? "Oh, no" : "Увы, нет")}
      ${en ? toggle("articles", "После артиклей", "the sun", "Связать a, an и the со следующим словом")
        : rules.particles ? toggle("particles", "С частицами", "всё же") : ""}
      ${toggle("initials", "Инициалы", en ? "J. R. R. Tolkien" : "А.С. Пушкин", "Поставить неразрывный пробел между инициалами и фамилией")}
      <h3>Числа</h3>
      ${differentAxes ? '<p class="panel-note">Разделители взяты из подписей значений. Для заголовков осей действуют настройки осей.</p>' : ""}
      ${toggle("minus", "Знак минуса", "−25", "Заменить дефис перед отрицательным числом на минус")}
      ${toggle("units", "Единицы и проценты", line(en ? "5 mi, 7.5%" : "5 км, 7,5%", rules), "Связать число с единицей измерения и убрать пробел перед процентом")}
      ${toggle("currency", "Суммы и валюта", money(en ? "12500.50 USD" : "12500.50 RUB", rules), "Использовать разделители диаграммы и поставить знак валюты по локали данных")}
    `;
    panel.querySelector("#typographExample").textContent = L("В поле вы увидите «{code}», на диаграмме — «{example}».", {
      code: example.replace(nbsp, "{nbsp}"), example
    });
    i18nApplyDom(panel);
  }

  function bind(panel){
    const storageKey = "vizTypograph";
    let saved;
    try { saved = JSON.parse(localStorage.getItem(storageKey)); } catch {}
    const options = settings(saved);
    let previous, status;
    let clearNotice;
    function notify(message){
      clearTimeout(clearNotice);
      status.textContent = message;
      clearNotice = setTimeout(() => { status.textContent = ""; }, 4000);
    }
    function sync(){
      for (const el of panel.querySelectorAll("input, select")) {
        if (el.type === "checkbox") el.checked = options[el.name];
        else el.value = options[el.name];
      }
    }
    function save(){
      try { localStorage.setItem(storageKey, JSON.stringify(options)); } catch {}
    }
    function refresh(){
      const context = textContext(), axes = [textContext("axisTitleX"), textContext("axisTitleY")];
      const key = JSON.stringify([i18nLang(), context, axes]);
      if (key === previous) return;
      previous = key;
      clearTimeout(clearNotice);
      buildPanel(panel, context, axes);
      status = panel.querySelector("#typographStatus");
      panel.querySelector("#typographReset").addEventListener("click", reset);
      panel.querySelector("#typographApply").addEventListener("click", apply);
      panel.querySelector("#typographYo")?.addEventListener("click", applyYo);
      sync();
    }
    refresh();
    panel.addEventListener("change", ({target}) => {
      options[target.name] = target.type === "checkbox" ? target.checked : target.value;
      status.textContent = "";
      save();
    });
    function reset(){
      Object.assign(options, defaults);
      sync();
      save();
      notify("Настройки типографа сброшены");
    }

    const paths = new Map(BINDINGS.filter(([id]) => TEXT_INPUT_IDS.includes(id)));
    for (const {id, text} of LEGEND_TITLE_CONTROLS) paths.set(id, text);
    for (const field of document.querySelectorAll("#facetTexts .text-input")) paths.set(field.id, field.dataset.path);

    function editableTexts(){
      const fields = [];
      for (const [id, path] of paths) {
        const field = document.getElementById(id);
        const text = getPath(state, path);
        // Сохраняем автоматические названия, привязанные к столбцам таблицы.
        if (!text || text !== field?.value) continue;
        if ((id === "axisTitleX" || id === "axisTitleY") &&
            text === automaticAxisTitle(id === "axisTitleX" ? "x" : "y")) continue;
        fields.push({ field, path, text });
      }
      return fields;
    }

    function commit(fields, transform){
      const changed = [];
      for (const entry of fields) {
        const {field, path, text} = entry;
        const next = transform(entry);
        if (next === text) continue;
        setPath(state, path, next);
        setControlValue(field, next);
        changed.push(field.id);
      }
      if (!changed.length) return notify("Изменений нет");
      // Заголовки и нижние подписи обновляются вместе, без перестроения графика.
      if (changed.every(id => ["title", "subtitle", "comment", "footCopy", "footSrc"].includes(id))) {
        renderTextEdit(changed[0]);
      } else {
        render({ immediate:true });
      }
      // У Ёфикатора к этому моменту исходный click уже завершён.
      projectHistory?.record();
      notify("Тексты исправлены. Можно отменить одним действием.");
    }
    function apply(){
      commit(editableTexts(), ({field, text}) => formatField(text, options, textContext(field.id)));
    }
    async function applyYo({currentTarget:button}){
      if (button.disabled) return;
      const project = state;
      button.disabled = true;
      status.textContent = "";
      try {
        await Promise.all([loadYoScript("yo"), loadYoScript("yo-dictionary")]);
      } catch {
        if (button.isConnected) notify("Не удалось загрузить словарь. Попробуйте ещё раз.");
        return;
      } finally {
        button.disabled = false;
      }
      if (!button.isConnected || project !== state) return;
      const fields = editableTexts();
      for (const entry of fields) entry.matches = VizYo.find(entry.text);
      if (fields.some(entry => entry.matches.some(item => item.review))) {
        if (!await VizYo.choose(fields)) return;
      }
      if (project !== state || !button.isConnected) return;
      commit(fields, ({text, matches}) => VizYo.replace(text, matches));
    }
    return refresh;
  }
  return { defaults, format, formatField, linkWords, bind };
})();

if (typeof module !== "undefined" && module.exports) module.exports = { linkWords: VizTypograph.linkWords };
