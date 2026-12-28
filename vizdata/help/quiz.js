'use strict';

// A round lives only in this page. Its counters never enter the URL or browser storage.
function createQuizRound(questions) {
  let index = -1, choice = null, score = 0, correct = 0, streak = 0;
  return {
    next() {
      if (index >= questions.length || (index >= 0 && choice === null)) return false;
      index++;
      choice = null;
      return true;
    },
    answer(option) {
      if (!questions[index] || choice !== null || ![0, 1].includes(option)) return false;
      choice = option;
      if (choice === questions[index].correct) {
        score += 2 * index + 1;
        correct++;
        streak++;
      } else streak = 0;
      return true;
    },
    state() {
      const total = questions.length;
      const answered = Math.max(0, index + Number(choice !== null));
      return {
        index, choice, correct, score, streak, total, answered,
        accuracy: answered ? Math.round(100 * correct / answered) : 0,
        value: index >= 0 && index < total ? 2 * index + 1 : 0,
      };
    },
  };
}

const QuizApp = (() => {
  let view, round, locale;
  const L = (ru, en) => locale === 'ru' ? ru : en;
  const percent = n => n + L(' %', '%');
  const mascot = pose => '<span aria-hidden="true" class="quiz-mascot qm-' + pose + '"></span>';
  const primary = (act, label, glyph = 'right') =>
    '<button type="button" class="vq-go" data-step="' + act + '">' + label + icon(glyph) + '</button>';
  const label = i => L(['А', 'Б'], ['A', 'B'])[i];
  const points = n => n + L(n === 1 ? ' балл' : n === 3 ? ' балла' : ' баллов', n === 1 ? ' point' : ' points');
  // Office stickers are decorative. They never intercept clicks or carry quiz data.
  const stickers = [
    ['#ffc847', 'M24 4 30 17 44 19 34 29 36 43 24 36 12 43 14 29 4 19 18 17Z', 'M19 23v2m10-2v2m-9 4q4 5 8 0'],
    ['#6bd4b2', 'M7 14H33V17H37C47 17 47 33 33 33Q31 42 21 42H16Q7 42 7 32Z', 'M33 22q10-2 0 6M16 9l-2-4m9 4 1-4M14 28l5 4 8-9'],
    ['#ff8369', 'M24 42 7 25C-4 9 15 1 24 14 33 1 52 9 41 25Z', 'M11 18q0-5 5-5'],
    ['#ffdc62', 'M6 38 9 28 31 6Q35 2 38 5L43 10Q45 13 41 17L19 39 5 43Z', 'M9 28l10 11M27 10l11 10M13 33l18-18M6 38l4 4'],
    ['#82cefa', 'M4 20 44 5 32 43 22 32 13 39 15 26Z', 'M15 26 44 5 22 32m-9 7 6-10'],
    ['#bfaffc', 'M6 6H42V31L31 42H6Z', 'M31 42V31H42M13 24l6-6 5 4 10-10M28 12h6v6'],
    ['#ffc847', 'M17 7H31V12H41V41H7V12H17Z', 'M17 13h14M14 23l7 7 13-13'],
    ['#7ae1bc', 'M24 4A20 20 0 1 1 23.99 4Z', 'M15 24l7 7 12-15'],
    ['#ff6c62', 'M4 35 6 29 10 28 8 21 4 20 4 14Q20 5 41 11L44 20 14 23 16 29H43V37H4Z', 'M8 16 37 13M16 29H10M21 33h14M10 19h1'],
  ];
  const random = (lo, hi) => lo + Math.random() * (hi - lo);
  function burst() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !Element.prototype.animate) return;
    const box = view.querySelector('.is-right .vq-caption').getBoundingClientRect();
    const width = innerWidth, height = innerHeight;
    const layer = document.createElement('div');
    layer.className = 'vq-burst';
    layer.setAttribute('aria-hidden', 'true');
    layer.innerHTML = stickers.map(([color, shape, detail]) =>
      `<svg class="vq-sticker" viewBox="-1 -1 50 50"
        stroke-linejoin="round" stroke-linecap="round">
        <path d="${shape}" stroke="#fff" stroke-width="8" fill="#fff"/>
        <path d="${shape}" fill="${color}" stroke="#20243e" stroke-width="2.4"/>
        <path d="${detail}" stroke="#20243e" stroke-width="2.7" fill="none"/></svg>`
    ).join('');
    document.body.append(layer);
    const phase = random(0, 2 * Math.PI);
    const animations = Array.from(layer.children, (sticker, i) => {
      const size = Math.min(80, width * .14) * random(.72, 1);
      sticker.style.width = size + 'px';
      const x = box.left + box.width * random(.2, .8);
      const y = Math.max(.24 * height, Math.min(.78 * height, box.top + random(-14, 14)));
      const angle = phase + 2 * Math.PI * (i + random(-.31, .31)) / stickers.length;
      const dx = Math.cos(angle), dy = Math.sin(angle);
      // Intersect this ray with the viewport expanded by a full sticker on each side.
      const length = Math.min(((dx > 0 ? width - x : x) + size) / Math.abs(dx),
        ((dy > 0 ? height - y : y) + size) / Math.abs(dy));
      const bend = random(-.65, .65) * length;
      const lift = random(.12, .48) * height;
      const spin = random(-410, 410);
      const frames = Array.from({ length: 25 }, (_, k) => {
        const t = k / 24, arc = 4 * (1 - t) * t;
        const left = x + dx * length * t - dy * bend * arc - size / 2;
        const top = y + dy * length * t + (dx * bend - lift) * arc - size / 2;
        return { transform: `translate3d(${left}px,${top}px,0) rotate(${spin * t}deg) scale(${Math.min(1, .2 + 5 * t)})` };
      });
      return sticker.animate(frames, {
        delay: random(0, 190), duration: random(900, 1430), easing: 'cubic-bezier(.15,.43,.66,.94)', fill: 'forwards',
      }).finished;
    });
    Promise.allSettled(animations).then(() => layer.remove());
  }
  const credit = () => '<div class="vq-credit">' + courseSource() + '</div>';

  function cover() {
    return `<div class="vq-cover">
      <div class="vq-splash">
        <div class="vq-copy">
          <span class="vq-edition">${L('Тест по визуализации', 'Data visualization quiz')}</span>
          <h1 tabindex="-1">${L('Срочно <br>в номер!', 'Stop the <br>press!')}</h1>
          <p>${L('У редактора Гриши горит дедлайн. Помогите ему выбрать, какую из двух диаграмм отправить в печать.',
              'Gus the editor has a deadline. Help him decide which of two charts deserves a spot in the paper.')}</p>
          ${primary('next', L('Начать тест', 'Start quiz'))}
        </div>
        ${mascot('desk')}
      </div>
      <div class="vq-rules">
        <div>${icon('columns')}<b>${L('10 вопросов', '10 questions')}</b><p>${L('Сначала выбор графика, затем редакционные решения. После каждого ответа будет разбор.',
              'Start with chart choices and work up to editorial decisions. Every answer comes with an explanation.')}</p></div>
        <div>${icon('star')}<b>${L('100 баллов', '100 points')}</b><p>${L('Вопросы стоят 1, 3, 5 баллов и дальше до 19. Чем сложнее задача, тем больше награда.',
              'Questions are worth 1, 3, 5 points and so on up to 19. Harder questions earn more.')}</p></div>
        <div>${icon('trophy')}<b>${L('Сертификат PDF', 'PDF certificate')}</b><p>${L('В конце можно вписать имя и фамилию. Весь тест работает в браузере без сохранения данных.',
              'Add your name at the end if you like. The quiz runs in your browser without saving your data.')}</p></div>
      </div>
      ${credit()}
    </div>`;
  }

  function progress(s) {
    const n = Math.min(s.index + 1, s.total);
    const segments = Array.from({ length: s.total }, (_, i) =>
      '<i class="' + (i < s.answered ? 'filled' : i === s.index ? 'now' : '') + '"></i>'
    ).join('');
    return `<div class="vq-meter">
      <b>${L('Вопрос ', 'Question ')}${n}${L(' из ', ' of ')}${s.total}</b>
      <div class="vq-track" role="progressbar" aria-label="${L('Отвечено', 'Answered')}" aria-valuenow="${s.answered}" aria-valuemin="0" aria-valuemax="${s.total}">${segments}</div>
      <span class="vq-score">${icon('star')}<b>${s.score} / 100</b> ${L('баллов', 'points')}</span>
      <span class="vq-rate">${icon('tick')}<b>${percent(s.accuracy)}</b> ${L('верных', 'correct')}</span>
    </div>`;
  }

  function option(question, i, s) {
    const closed = s.choice !== null, selected = s.choice === i, right = question.correct === i;
    const caption = !closed ? L('Вариант ', 'Option ') + label(i) :
      right ? L('Верно', 'Correct') : selected ? L('Ваш выбор', 'Your choice') : L('Вариант ', 'Option ') + label(i);
    const alt = question[locale].alts[i];
    return `<button type="button" data-option="${i}" class="vq-card ${closed ? right ? 'is-right' : selected ? 'is-miss' : 'is-other' : ''}"
      aria-label="${escape(L('Вариант ', 'Option ') + label(i) + '. ' + alt + (closed ? ' ' + caption : ''))}"
      ${closed ? 'disabled' : ''}>
      <span class="vq-graph" aria-hidden="true">${QuizCharts.render(s.index, i, locale)}</span>
      <span class="vq-caption"><span class="vq-letter">${label(i)}</span>
        ${!closed ? L('Выбрать', 'Choose') : caption}
        ${closed && selected && right ? '<small>' + L('Ваш выбор', 'Your choice') + '</small>' : ''}
        ${closed ? right ? icon('tick') : selected ? icon('close') : '' : icon('right')}
      </span>
    </button>`;
  }

  function feedback(s, q) {
    const ok = s.choice === q.correct;
    const praise = s.streak > 1 ? L('Верных подряд — ', 'On a roll! ') + s.streak + L('!', ' in a row!') :
      L('В печать!', 'Send it to print!');
    const hint = L('Ещё можно поправить!', 'We can fix this!');
    return `<div class="vq-feedback ${ok ? 'vq-good' : 'vq-try'}" tabindex="-1" role="group" aria-labelledby="vq-verdict" aria-describedby="vq-why">
      <div class="vq-reaction">${mascot(ok ? 'win' : 'sad')}</div>
      <div class="vq-reason"><h2 id="vq-verdict">${ok ? praise + ' +' + points(s.value) : hint + ' ' + L('Лучше вариант ', 'Go with ') + label(q.correct)}</h2>
      <p id="vq-why">${escape(q[locale].explanation)}</p>
      <a href="#${locale}/${q.topic}" target="_blank" rel="noopener">${L('Разбор в уроке', 'Review the lesson')}${icon('external')}</a></div>
      ${primary('next', s.answered === s.total ? L('К результатам', 'See results') : L('Дальше', 'Next'))}
    </div>`;
  }

  function task(s) {
    const q = QuizCharts.questions[s.index], text = q[locale];
    return `${progress(s)}
      <div class="vq-brief">
        ${mascot('desk')}
        <div class="vq-brief-copy"><h1 tabindex="-1" aria-describedby="vq-prompt">${escape(text.title)}</h1>
        <p id="vq-prompt">${escape(text.prompt)}</p></div>
        <span class="vq-value">${icon('star')}${points(s.value)}</span>
      </div>
      <div class="vq-pair">${option(q, 0, s)}${option(q, 1, s)}</div>
      ${s.choice === null ? '' : feedback(s, q)}
      <div class="vq-foot"><p class="vq-disclaimer">${L('Все ситуации и данные вымышлены.', 'All situations and data are fictional.')}</p>
        <button type="button" class="vq-restart" data-step="restart">${icon('replay')}${L('Начать заново', 'Start over')}</button>
      </div>`;
  }

  function result(s) {
    return `<div class="vq-finish">
      <div class="vq-result"><div class="vq-story">
        <span class="vq-edition">${L('Итоги смены', 'End of shift')}</span>
        <h1 tabindex="-1">${L('Номер вышел!', 'It’s in print!')}</h1>
        <p>${s.correct === s.total ? L('Все десять решений верны. Гриша уже заказал торт в форме гистограммы.',
          'Ten good calls. Gus ordered a histogram-shaped cake.') :
          L('Гриша отправил выпуск в печать. Кофемашина просит указать её в соавторах.',
          'Gus sent the issue to print. The coffee machine wants a byline.')}</p>
        ${mascot('cup')}
        </div><div class="vq-totals">
          <div><b>${percent(s.score)}</b>${L('баллов', 'of points')}</div>
          <div><b>${s.correct}${L(' из ', ' of ')}${s.total}</b>${L('верных ответов', 'correct answers')}</div>
          <div><b>${percent(s.accuracy)}</b>${L('точность', 'accuracy')}</div>
        </div>
      </div>
      <div class="vq-links"><button type="button" class="vq-restart" data-step="restart">${icon('replay')}${L('Пройти ещё раз', 'Try again')}</button>
        <a href="#${locale}/learn">${icon('cap')}${L('Вернуться к урокам', 'Back to lessons')}</a></div>
      <div class="vq-cert"><h2>${icon('trophy')}${L('Именной сертификат', 'Your certificate')}</h2>
        <p>${L('Имя и фамилия появятся только в вашем PDF. Браузер создаст файл на этом устройстве. После скачивания поля очистятся.',
          'Your name appears only in your PDF. Your browser creates it on this device and then clears both fields.')}</p>
        <form autocomplete="off">
          <label>${L('Имя', 'First name')}<input type="text" autocomplete="off" spellcheck="false" maxlength="50" required></label>
          <label>${L('Фамилия', 'Last name')}<input type="text" autocomplete="off" spellcheck="false" maxlength="50" required></label>
          <button type="submit" class="vq-go">${icon('download')}${L('Скачать PDF', 'Download PDF')}</button>
        </form>
        <div class="vq-status" role="status"></div>
      </div>
      ${credit()}
    </div>`;
  }

  function reset() {
    document.querySelectorAll('.vq-burst').forEach(layer => layer.remove());
    view?.querySelector('form')?.reset();
    view = round = null;
  }

  async function save(e) {
    e.preventDefault();
    e.stopPropagation();
    const form = e.target, status = view.querySelector('.vq-status'), submit = form.querySelector('button');
    if (submit.disabled) return;
    const fields = Array.from(form.querySelectorAll('input'));
    const missing = fields.find(f => !f.value.trim());
    if (missing) {
      status.textContent = L('Заполните оба поля.', 'Fill in both fields.');
      missing.focus();
      return;
    }
    const { score, correct } = round.state();
    const lang = locale;
    submit.disabled = true;
    status.textContent = L('Создаём сертификат…', 'Preparing your certificate…');
    try {
      const pdf = await QuizCertificate.create({lang, score, correct, name: fields.map(f => f.value.trim()).join(' ')});
      if (!form.isConnected) return;
      const a = document.createElement('a');
      const url = URL.createObjectURL(pdf);
      a.href = url;
      a.download = 'Vizdata-' + lang + '-certificate.pdf';
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 4000);
      form.reset();
      status.textContent = L('Сертификат готов. Проверьте загрузки браузера.', 'Your certificate is ready. Check your downloads.');
    } catch {
      status.textContent = L('Не удалось создать PDF. Попробуйте ещё раз.', 'Could not create the PDF. Please try again.');
    } finally {
      submit.disabled = false;
    }
  }

  function paint(moveFocus) {
    const s = round.state();
    view.innerHTML = s.index < 0 ? cover() : s.index === s.total ? result(s) : task(s);
    if (!moveFocus) return;
    const target = view.querySelector('.vq-feedback') || view.querySelector('h1');
    target.focus({preventScroll:true});
    const area = s.choice !== null ? target : view;
    area.scrollIntoView({block: s.choice !== null ? 'nearest' : 'start'});
    if (s.choice !== null && s.choice === QuizCharts.questions[s.index].correct) burst();
  }

  function mount(el, lang) {
    view = el;
    locale = lang;
    round ??= createQuizRound(QuizCharts.questions);
    view.addEventListener('click', e => {
      const button = e.target.closest('button');
      if (!button || button.disabled) return;
      const d = button.dataset;
      if (d.step === 'restart') {
        view.querySelector('form')?.reset();
        round = createQuizRound(QuizCharts.questions);
        round.next();
      } else if (d.step === 'next') {
        if (!round.next()) return;
      } else if (d.option === undefined || !round.answer(Number(d.option))) return;
      paint(true);
    });
    view.addEventListener('submit', save);
    paint(false);
  }

  // Never restore a name or result when a browser revives a cached page.
  window.addEventListener('pagehide', () => {
    if (!view) return;
    view.replaceChildren();
    reset();
  });
  window.addEventListener('pageshow', event => {
    const shell = event.persisted && document.querySelector('#vz-help .vq');
    if (shell) {
      view = shell;
      round = createQuizRound(QuizCharts.questions);
      paint(false);
    }
  });
  return { mount, reset };
})();
