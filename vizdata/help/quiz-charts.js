'use strict';

// Fictional newsroom data. No external resources, DOM access or student state.
const QuizCharts = (() => {
  const questions = [
    {
      topic: 'compare',
      types: ['line', 'barhSimple'],
      correct: 1,
      ru: {
        title: 'Планёрка без людей',
        prompt: 'Пока редакторы спали, офисные вещи предложили темы. Где авторы расположены по убыванию числа одобренных тем?',
        explanation: 'Бруски идут от самого длинного к самому короткому. Первое место у фикуса с 18 темами, второе — у кулера с 17. На линейном графике вторым слева стоит степлер, хотя у него меньше всего одобренных тем.',
        alts: [
          'Линия соединяет четыре значения. Слева направо кулер 17, степлер 9, принтер 14, фикус 18.',
          'Горизонтальные бруски. Сверху вниз фикус 18, кулер 17, принтер 14, степлер 9.',
        ],
      },
      en: {
        title: 'No humans invited',
        prompt: 'While the editors slept, objects around the office pitched stories. Which chart ranks the authors from most to fewest approved pitches?',
        explanation: 'The plant leads with 18 approved pitches and the cooler comes second with 17. The bar chart puts them in that order. On the line chart the stapler comes second from the left even though it has the fewest approvals.',
        alts: [
          'A line connects four values. From left to right, cooler 17, stapler 9, printer 14, plant 18.',
          'Horizontal bars. From top to bottom, plant 18, cooler 17, printer 14, stapler 9.',
        ],
      },
    },
    {
      topic: 'compare',
      types: ['barSimple', 'barSimple'],
      correct: 0,
      ru: {
        title: 'Чайник даёт интервью',
        prompt: 'Вчера чайник дал 90 интервью, сегодня 100. На какой диаграмме высоты столбцов пропорциональны числу интервью?',
        explanation: 'Число интервью выросло примерно на 11 %. На шкале от нуля второй столбец выше первого примерно на 11 %. Если начать с 80, видимые высоты составят 10 и 20 единиц. Так рост покажется двукратным.',
        alts: [
          'Два столбца на шкале от 0 до 100. Верхушка вчерашнего столбца посередине между 80 и 100, сегодняшнего — на отметке 100.',
          'Два столбца на шкале от 80 до 100. Вчерашний столбец доходит до отметки 90, сегодняшний — до 100.',
        ],
      },
      en: {
        title: 'The kettle speaks',
        prompt: 'The kettle gave 90 interviews yesterday and 100 today. Which chart keeps column heights proportional to the interview counts?',
        explanation: 'The count rose by about 11%. With a zero baseline, the second column is about 11% taller. Starting at 80 leaves visible heights of 10 and 20 units, making the count look as if it doubled.',
        alts: [
          'Two columns on a scale from 0 to 100. Yesterday’s column ends halfway between 80 and 100. Today’s reaches 100.',
          'Two columns on a scale from 80 to 100. Yesterday’s column reaches 90. Today’s reaches 100.',
        ],
      },
    },
    {
      topic: 'timeline',
      types: ['line', 'line'],
      correct: 0,
      ru: {
        title: 'Побег кактуса',
        prompt: 'Сбежавший кактус трижды сообщал пройденное расстояние, каждый раз в полдень. На каком графике по наклону линии можно сравнить среднюю скорость на двух участках?',
        explanation: 'Первые 8 км кактус прошёл за два дня, следующие 8 км — за восемь. Средняя скорость снизилась с 4 до 1 км в день. Второй промежуток на оси времени должен быть в четыре раза шире первого. При равных промежутках наклон получается одинаковым.',
        alts: [
          'Линия пути. 1 мая — 0 км, 3 мая — 8 км, 11 мая — 16 км. Между второй и третьей датой на оси в четыре раза больше места, чем между первой и второй.',
          'Линия пути. 1 мая — 0 км, 3 мая — 8 км, 11 мая — 16 км. Три даты расположены на одинаковом расстоянии.',
        ],
      },
      en: {
        title: 'The great cactus escape',
        prompt: 'The runaway cactus sent three distance readings, each at noon. Which graph lets you compare its average speed on the two legs by looking at the slopes?',
        explanation: 'The first 8 km took two days and the next 8 km took eight. Average speed fell from 4 to 1 km per day. The second gap on the time axis must be four times as wide. Spacing the dates evenly makes the slopes look identical.',
        alts: [
          'Line chart of distance. May 1, 0 km. May 3, 8 km. May 11, 16 km. The second date gap is four times as wide as the first.',
          'Line chart of distance. May 1, 0 km. May 3, 8 km. May 11, 16 km. The dates are evenly spaced.',
        ],
      },
    },
    {
      topic: 'shares',
      types: ['barSimple', 'barSimple'],
      correct: 1,
      ru: {
        title: 'В эфире носки',
        prompt: 'В отделе спорта заговорили 30 носков из 60, в отделе культуры — 18 из 20. Где по высоте столбцов можно сравнить доли говорящих носков в отделах?',
        explanation: 'В каждом отделе делим число говорящих носков на общее число носков. В спорте это 30 из 60, или 50 %. В культуре — 18 из 20, или 90 %. Говорящих носков больше в спорте, а их доля выше в культуре.',
        alts: [
          'Число говорящих носков. Столбец спорта доходит до 30, культуры до 18.',
          'Доля говорящих носков в каждом отделе. Столбец спорта доходит до 50 процентов, культуры до 90 процентов.',
        ],
      },
      en: {
        title: 'Socks on air',
        prompt: 'At the Sports desk 30 of 60 socks started talking. At the Arts desk 18 of 20 did. Which chart lets you compare the share of talking socks at each desk by column height?',
        explanation: 'Divide each desk’s talking socks by its total number of socks. Sports has 30 out of 60, or 50%. Arts has 18 out of 20, or 90%. Sports has more talking socks, but Arts has the larger share.',
        alts: [
          'Number of talking socks. The Sports column reaches 30 and Arts reaches 18.',
          'Share of talking socks at each desk. Sports reaches 50 percent and Arts reaches 90 percent.',
        ],
      },
    },
    {
      topic: 'accessible',
      types: ['line', 'line'],
      correct: 1,
      ru: {
        title: 'Ксерокс съел краски',
        prompt: 'Лифты и люди жалуются друг на друга. Представьте, что на копии обе линии стали чёрными. На каком графике всё ещё видно, сколько жалоб подала каждая сторона в пятницу?',
        explanation: 'В пятницу люди подали 9 жалоб, а лифты — 5. Названия и числа стоят прямо у концов линий. На графике с легендой отличить одну линию от другой можно только по цвету, а точные числа не подписаны.',
        alts: [
          'Две линии пересекаются. По легенде фиолетовая линия обозначает лифты, бирюзовая — людей. Пятничные значения не подписаны.',
          'Две линии пересекаются. У конца бирюзовой линии в пятницу стоит подпись «Люди 9», у конца фиолетовой — «Лифты 5».',
        ],
      },
      en: {
        title: 'The copier ate color',
        prompt: 'Lifts and people file complaints about each other. Imagine the copier turns both lines black. Which chart still tells you exactly how many complaints each side filed on Friday?',
        explanation: 'People filed 9 complaints on Friday and lifts filed 5. The labels at the ends of the lines give both the group and the count. The other chart relies on color to match the lines to the legend and leaves the exact counts unlabeled.',
        alts: [
          'Two lines cross. The legend shows purple for Lifts and teal for People. The Friday values are unlabeled.',
          'Two lines cross. The Friday endpoints are labeled People 9 on the teal line and Lifts 5 on the purple line.',
        ],
      },
    },
    {
      topic: 'intervals',
      types: ['histogram', 'barSimple'],
      correct: 0,
      ru: {
        title: 'Сделайте турникету комплимент',
        prompt: 'Турникет требует комплимент на входе. Гриша замерил, сколько длилась каждая из 24 попыток пройти. Где видно, в какие два интервала по 10 секунд попало больше всего попыток?',
        explanation: 'На гистограмме два пика. В интервалы от 10 до 20 секунд и от 40 до 50 секунд попало по 8 попыток. Среднее время в каждой смене равно 30 секундам. По среднему нельзя узнать, сколько попыток пришлось на каждый интервал.',
        alts: [
          'Гистограмма. В последовательных интервалах по 10 секунд от 0 до 60 насчитано 2, 8, 2, 2, 8 и 2 попытки.',
          'Столбцы среднего времени по сменам. Утром и вечером по 30 секунд.',
        ],
      },
      en: {
        title: 'Flatter the turnstile',
        prompt: 'The turnstile only opens after a compliment. Gus timed 24 attempts to get through. Which chart shows the two 10-second intervals with the most attempts?',
        explanation: 'The histogram has two peaks. Eight attempts lasted from 10 to under 20 seconds and eight from 40 to under 50. Both shifts averaged 30 seconds. Those averages do not tell us how many attempts fell in each interval.',
        alts: [
          'Histogram. The six successive 10-second bins from 0 to 60 seconds contain 2, 8, 2, 2, 8 and 2 attempts.',
          'Columns for mean time by shift. Morning and evening both average 30 seconds.',
        ],
      },
    },
    {
      topic: 'relations',
      types: ['line', 'point'],
      correct: 1,
      ru: {
        title: 'Котов много не бывает?',
        prompt: 'Редактор уверен, что каждая заметка с двумя котами в анонсе набирает ровно 50 кликов. По какой диаграмме можно проверить, так ли это?',
        explanation: 'Над отметкой «2» видны три точки. Одна ниже 25 кликов, другая выше 75. Значит, заметки получили разное число кликов. На линии видно лишь среднее по трём заметкам. Оно равно 50 кликам.',
        alts: [
          'Линия показывает среднее число кликов. Для анонсов с двумя котами она проходит через отметку 50.',
          'Каждая точка обозначает одну заметку. Над отметкой «2» три точки. Одна ниже 25 кликов, вторая чуть выше 50, третья выше 75.',
        ],
      },
      en: {
        title: 'Peak cat?',
        prompt: 'The editor insists that every story with two cats in its teaser gets exactly 50 clicks. Which chart lets you check that claim for individual stories?',
        explanation: 'Above the two-cat mark there are three dots. One is below 25 clicks and another is above 75, so the stories got different results. The line shows only their mean of 50 clicks.',
        alts: [
          'A line shows the mean number of clicks. At two cats it passes through 50 clicks.',
          'Each dot represents one story. At two cats there are three dots, one below 25 clicks, one just above 50 and one above 75.',
        ],
      },
    },
    {
      topic: 'panels',
      types: ['barSimple', 'barSimple'],
      correct: 0,
      ru: {
        title: 'Прогноз из холодильника',
        prompt: 'В среду холодильник на кухне прислал 12 сводок погоды, а холодильник в буфете — 60. В каком варианте можно сравнить число сводок из двух комнат по высоте столбцов?',
        explanation: 'На общей шкале от 0 до 75 столбец буфета за среду в пять раз выше кухонного. Если шкала кухни заканчивается на 15, а буфета на 75, столбцы одинаковой высоты обозначают разные числа.',
        alts: [
          'Обе шкалы от 0 до 75. В среду столбец буфета в пять раз выше столбца кухни.',
          'Шкала кухни от 0 до 15, буфета от 0 до 75. В среду оба столбца одной высоты.',
        ],
      },
      en: {
        title: 'Fridge forecasts',
        prompt: 'On Wednesday the kitchen fridge sent 12 weather reports and the café fridge sent 60. Which option lets you compare the fridges’ report counts by column height?',
        explanation: 'On a shared scale from 0 to 75, Wednesday’s café column is five times as tall as the kitchen column. When the kitchen scale ends at 15 and the café scale at 75, equal heights represent different counts.',
        alts: [
          'Both scales run from 0 to 75. On Wednesday the café column is five times as tall as the kitchen column.',
          'The kitchen scale runs from 0 to 15 and the café scale from 0 to 75. The two Wednesday columns are equally tall.',
        ],
      },
    },
    {
      topic: 'rates',
      types: ['barhSimple', 'barhSimple'],
      correct: 0,
      ru: {
        title: 'Шутки по лицензии',
        prompt: 'В редакции два отдела. Комитет по юмору одобрил 9 шуток из 10 у отдела «Ой» и 9 из 90 у отдела «Упс». Где верно показана доля одобренных шуток во всей редакции?',
        explanation: 'Из 100 шуток комитет одобрил 9 + 9 = 18, то есть 18 %. Если сложить 90 % и 10 % и разделить пополам, выйдет 50 %. Так оба отдела получат одинаковый вес, хотя «Упс» прислал в девять раз больше шуток.',
        alts: [
          'Полосы долей одобренных шуток. «Ой» 90 процентов, «Упс» 10 процентов, вся редакция 18 процентов.',
          'Полосы долей одобренных шуток. «Ой» 90 процентов, «Упс» 10 процентов, вся редакция 50 процентов.',
        ],
      },
      en: {
        title: 'Licensed to joke',
        prompt: 'Only two desks submitted jokes. The Humor Board approved 9 of 10 from Oh and 9 of 90 from Oops. Which chart shows the correct approval rate for all jokes combined?',
        explanation: 'The desks submitted 100 jokes in total. The board approved 9 + 9 = 18, or 18%. Averaging 90% and 10% gives 50%. That gives both desks equal weight even though Oops submitted nine times as many jokes.',
        alts: [
          'Bars for the share of approved jokes. Oh 90 percent, Oops 10 percent, newsroom 18 percent.',
          'Bars for the share of approved jokes. Oh 90 percent, Oops 10 percent, newsroom 50 percent.',
        ],
      },
    },
    {
      topic: 'uncertainty',
      types: ['barSimple', 'barSimple'],
      correct: 1,
      ru: {
        title: 'Эффект пончика',
        prompt: 'Гриша случайно разделил подписчиков на две группы и отправил им одно и то же письмо. Только в одной группе он добавил в тему эмодзи пончика. Какой заголовок подтверждают результаты эксперимента?',
        explanation: 'В этой рассылке письмо с пончиком открыли 43 % получателей, без него — 40 %. Разница составила 3 процентных пункта. Доверительный интервал от −2 до +8 включает ноль. Возможны и снижение, и отсутствие эффекта, и рост. Объявлять пончик причиной роста рано.',
        alts: [
          'Заголовок «Пончик повышает долю открытий». Без пончика 40 процентов, с пончиком 43 процента. Разница плюс 3 процентных пункта. 95-процентный доверительный интервал от минус 2 до плюс 8 процентных пунктов.',
          'Заголовок «Эффект пончика пока неясен». Без пончика 40 процентов, с пончиком 43 процента. Разница плюс 3 процентных пункта. 95-процентный доверительный интервал от минус 2 до плюс 8 процентных пунктов.',
        ],
      },
      en: {
        title: 'The doughnut effect',
        prompt: 'Gus randomly split subscribers into two groups and sent both the same email. Only one group saw a doughnut emoji in the subject line. Which headline does the experiment support?',
        explanation: 'In this test, 43% opened the email with the doughnut and 40% opened it without, a difference of 3 percentage points. The confidence interval from −2 to +8 includes zero. A decrease, no effect and an increase are all plausible. We cannot conclude that the doughnut increases open rates.',
        alts: [
          'Headline “Doughnuts increase open rates”. Without the doughnut 40 percent, with it 43 percent. The difference is plus 3 percentage points. The 95% confidence interval runs from minus 2 to plus 8 percentage points.',
          'Headline “Doughnut effect still unclear”. Without the doughnut 40 percent, with it 43 percent. The difference is plus 3 percentage points. The 95% confidence interval runs from minus 2 to plus 8 percentage points.',
        ],
      },
    },
  ];

  const ink = '#20243e', dim = '#535a72', grid = '#dae0ea', axis = '#a1aabe';
  const blue = '#6155cf', teal = '#07877e';
  const escape = s => String(s).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;');
  const label = (x, y, value, anchor = 'middle', size = 16, color = ink, bold = false) =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" fill="${color}" font-weight="${bold ? 700 : 400}">${escape(value)}</text>`;
  const heading = title => label(13, 25, title, 'start', 18, ink, true);
  const number = (x, y, value, anchor = 'middle', color = ink) => label(x, y, value, anchor, 17, color, true);
  const line = (x1, y1, x2, y2, color = grid, width = 1) =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${width}"/>`;
  const rect = (x, y, w, h, color) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${color}"/>`;
  const dot = (x, y, c, r = 5.5) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
  const series = (pts, color) =>
    `<polyline points="${pts.join(' ')}" fill="none" stroke="${color}" stroke-width="3.5" stroke-linejoin="round"/>`;
  const gridY = (ticks, y, x1, x2) =>
    ticks.map((t, i) => line(x1, y(t), x2, y(t), i ? grid : axis, i ? 1 : 1.5) +
      label(x1 - 9, y(t) + 5, t, 'end', 15, dim)).join('');

  function pitches(ranked, t) {
    const rows = [
      [t('Кулер', 'Cooler'), 17],
      [t('Степлер', 'Stapler'), 9],
      [t('Принтер', 'Printer'), 14],
      [t('Фикус', 'Plant'), 18],
    ];
    let out = heading(t('Одобренные темы', 'Approved pitches'));
    if (ranked) {
      out += line(99, 43, 99, 214, axis);
      rows.sort((a, b) => b[1] - a[1]).forEach(([name, count], i) => {
        const y = 65 + i * 42;
        out += label(88, y + 6, name, 'end') + rect(99, y - 12, 12.5 * count, 24, blue);
        out += number(108 + 12.5 * count, y + 6, count, 'start');
      });
    } else {
      const x = i => 46 + 96 * i;
      const y = v => 193 - v * 7.2;
      out += line(15, y(0), 365, y(0), axis);
      out += series(rows.map(([, v], i) => [x(i), y(v)]), blue);
      rows.forEach(([name, count], i) => {
        out += number(x(i), y(count) - 10, count) + label(x(i), 218, name, 'middle', 15);
      });
    }
    return out;
  }

  // Use a scale for questions about height and direct labels for exact readings.
  function columns(title, names, values, color, ticks) {
    const min = ticks ? ticks[0] : 0;
    const max = ticks ? ticks.at(-1) : Math.max(...values);
    const y = n => 195 - (n - min) * (ticks ? 147 : 133) / (max - min);
    let out = heading(title) + (ticks ? gridY(ticks, y, 48, 359) : line(15, 195, 365, 195, axis));
    values.forEach((v, i) => {
      const x = (ticks ? 131 : 117.5) + i * 145;
      out += rect(x - 38, y(v), 76, 195 - y(v), color);
      if (!ticks) out += number(x, y(v) - 9, v);
      out += label(x, 220, names[i]);
    });
    return out;
  }

  function distance(even, t) {
    const dates = t(['1 мая', '3 мая', '11 мая'], ['May 1', 'May 3', 'May 11']);
    const x = even ? [47, 194.5, 342] : [47, 106, 342];
    const y = v => 194 - v * 8.25;
    const points = [0, 8, 16].map((v, i) => [x[i], y(v)]);
    let out = heading(t('Путь кактуса, км', 'Distance traveled, km')) + line(47, y(0), 342, y(0), axis);
    out += series(points, blue);
    points.forEach(([a, b], i) => {
      out += dot(a, b, blue) + number(a, b - 12, i * 8) + label(a, 220, dates[i], 'middle', 15);
    });
    return out;
  }

  function complaints(endLabels, t) {
    const days = t(['Пн', 'Вт', 'Ср', 'Чт', 'Пт'], ['Mon', 'Tue', 'Wed', 'Thu', 'Fri']);
    const x = i => 44 + i * 60;
    const y = n => 193 - n * 9.5;
    let out = heading(t('Жалобы по дням', 'Complaints by day'));
    out += gridY([0, 4, 8, 12], y, x(0), x(4));
    days.forEach((d, i) => { out += label(x(i), 219, d); });
    const data = [
      [t('Лифты', 'Lifts'), [3, 6, 9, 7, 5], blue],
      [t('Люди', 'People'), [10, 8, 5, 4, 9], teal],
    ];
    data.forEach(([name, values, color], i) => {
      const points = values.map((value, j) => [x(j), y(value)]);
      out += series(points, color);
      if (endLabels) {
        const [end, height] = points.at(-1);
        out += label(end + 9, height + 5, name + ' ' + values.at(-1), 'start', 16, color, true);
      } else {
        const key = 16 + i * 145;
        out += line(key, 53, key + 46, 53, color, 3.5) + label(key + 56, 58, name, 'start');
      }
    });
    return out;
  }

  function turnstile(averages, t) {
    if (averages) return columns(t('Среднее время по сменам, с', 'Mean time by shift, seconds'),
      t(['Утро', 'Вечер'], ['Morning', 'Evening']), [30, 30], teal);
    const y = n => 193 - n * 14;
    let out = heading(t('Время на уговоры, с', 'Time spent on compliments, seconds'));
    out += label(13, 51, t('Число попыток', 'Number of attempts'), 'start', 15, dim);
    out += line(28, y(0), 352, y(0), axis);
    [2, 8, 2, 2, 8, 2].forEach((count, i) => {
      const x = 28 + 54 * i;
      out += rect(x + 0.7, y(count), 52.6, 193 - y(count), teal);
      out += number(x + 27, y(count) - 7, count);
      out += label(x, 218, 10 * i, 'middle', 15, dim);
    });
    return out + label(352, 218, 60, 'middle', 15, dim);
  }

  function clicks(individual, t) {
    const counts = [[20, 30, 40], [15, 45, 60], [10, 55, 85], [45, 60, 75], [50, 70, 90]];
    const x = i => 56 + 72 * i;
    const y = n => 172 - n * 1.25;
    let out = heading(individual ? t('Клики по каждой заметке', 'Clicks per story') :
      t('Среднее число кликов', 'Mean clicks per story'));
    out += gridY([0, 25, 50, 75, 100], y, 51, 355);
    const means = counts.map((group, i) => [x(i), y(group.reduce((sum, n) => sum + n, 0) / group.length)]);
    if (!individual) out += series(means, blue);
    counts.forEach((group, i) => {
      out += label(x(i), 193, i, 'middle', 15, dim);
      if (individual) out += group.map(v => dot(x(i), y(v), blue)).join('');
    });
    return out + label(200, 219, t('Число котов в анонсе', 'Cats per teaser'));
  }

  function forecasts(independent, t) {
    let out = heading(t('Сводки погоды от холодильников', 'Weather reports from fridges'));
    const days = t(['Пн', 'Вт', 'Ср'], ['Mon', 'Tue', 'Wed']);
    [t('Кухня', 'Kitchen'), t('Буфет', 'Café')].forEach((room, i) => {
      const start = 38 + i * 187;
      // Vizdata rounds each panel to five equal tick intervals.
      const max = independent && i === 0 ? 15 : 75;
      const y = v => 193 - v * 116 / max;
      out += label(start + 70, 55, room, 'middle', 16, ink, true);
      out += gridY(Array.from({ length: 6 }, (_, j) => max * j / 5), y, start, start + 140);
      days.forEach((d, j) => {
        const count = (j + 1) * (i === 0 ? 4 : 20);
        const x = start + 25 + j * 45;
        out += rect(x - 15, y(count), 30, 193 - y(count), blue);
        out += label(x, 217, d, 'middle', 15);
      });
    });
    return out;
  }

  function jokes(unweighted, t) {
    let out = heading(t('Доля одобренных шуток', 'Joke approval rate'));
    const names = t(['Ой', 'Упс', 'Редакция'], ['Oh', 'Oops', 'Newsroom']);
    const values = [90, 10, unweighted ? 50 : 18];
    out += line(103, 44, 103, 214, axis);
    values.forEach((v, i) => {
      const y = 69 + i * 59;
      out += label(93, y + 5, names[i], 'end');
      out += rect(103, y - 15, v * 2.25, 30, teal);
      out += number(112 + v * 2.25, y + 6, v + t(' %', '%'), 'start');
    });
    return out;
  }

  function subjectTest(cautious, t) {
    const title = cautious ? t('Эффект пончика пока неясен', 'Doughnut effect still unclear') :
      t('Пончик повышает долю открытий', 'Doughnuts increase open rates');
    const names = t(['Без пончика', 'С пончиком'], ['Without doughnut', 'With doughnut']);
    const y = v => 145 - v * 1.9;
    let out = heading(title) + line(15, y(0), 365, y(0), axis);
    [40, 43].forEach((value, i) => {
      const x = 109 + 162 * i;
      out += rect(x - 37, y(value), 74, y(0) - y(value), blue);
      out += number(x, y(value) - 8, value + t(' %', '%'));
      out += label(x, 167, names[i], 'middle', 15);
    });
    return out + label(13, 196, t('Разница в тесте +3 п. п.', 'Observed difference +3 percentage points'), 'start', 15, dim) +
      label(13, 218, t('95%-й доверительный интервал от −2 до +8 п. п.', '95% confidence interval from −2 to +8 points'), 'start', 15, dim);
  }

  const charts = [
    pitches,
    (trimmed, t) => columns(t('Интервью чайника', 'Kettle interviews'),
      t(['Вчера', 'Сегодня'], ['Yesterday', 'Today']), [90, 100], blue,
      trimmed ? [80, 85, 90, 95, 100] : [0, 20, 40, 60, 80, 100]),
    distance,
    (share, t) => columns(share ? t('Доля говорящих носков, %', 'Share of talking socks, %') :
      t('Число говорящих носков', 'Number of talking socks'), t(['Спорт', 'Культура'], ['Sports', 'Arts']),
      share ? [50, 90] : [30, 18], teal, share ? [0, 20, 40, 60, 80, 100] : [0, 6, 12, 18, 24, 30]),
    complaints,
    turnstile,
    clicks,
    forecasts,
    jokes,
    subjectTest,
  ];

  function render(index, option, lang = 'ru') {
    const t = (ru, en) => lang === 'ru' ? ru : en;
    const alt = questions[index][lang].alts[option];
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 380 232" role="img" aria-label="${escape(alt)}"` +
      ` font-family="VZRoot, system-ui, sans-serif">${charts[index](option, t)}</svg>`;
  }
  return { questions, render };
})();
