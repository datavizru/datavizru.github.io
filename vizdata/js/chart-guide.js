/* The guide explains the relationship between the shape of the data, the
 * reader's question and the chart. Answers never change the open project. */
const ChartGuide = (() => {
  const charts = {
    barSimple: ["Один столбец на категорию. Положительные значения идут вверх от нуля, отрицательные — вниз. Для них можно выбрать отдельный цвет.", "Use one column per category. Positive values rise above zero and negative values extend below it. You can give negatives their own color."],
    barhSimple: ["Один брусок на категорию. Слева поместятся длинные названия. Значения меньше нуля можно выделить цветом.", "Use one bar per category when names are long. You can highlight values below zero in a separate color."],
    bar: ["В каждой категории сравните несколько значений, например план и факт. В поле «Ряд / серия (цвет)» укажите, чем различаются столбцы.", "Compare several values in each category, such as a target and a result. Use Series (color) to tell the columns apart."],
    barh: ["Бруски разных рядов стоят друг под другом. Сравните их длину в каждой группе или проследите один цвет по всему списку.", "Bars from different series sit one above another. Compare lengths within a group or follow one color down the list."],
    barStack: ["Сравните суммы за разные периоды по высоте столбцов. Цветные участки показывают, из каких сумм сложился каждый итог.", "Column height shows the total for a period. The height of each colored section tells you how much that part contributed."],
    barhStack: ["Длина бруска показывает итог по группе. Поместите важную для сравнения часть слева, чтобы она начиналась от общей линии.", "Bar length shows the group total. Place the part you want to compare first so it starts at the same point in every bar."],
    barStackNorm: ["Каждый столбец делится на доли в процентах. Сравните высоту участков одного цвета, чтобы увидеть, как менялась доля по месяцам.", "Each column shows percentages for one period. Compare the height of the same color across columns to see its share change."],
    barhStackNorm: ["Бруски одной длины, даже если суммы разные. Сравните участки одного цвета, чтобы узнать, где доля этой статьи в расходах выше.", "Bars have the same length even when totals differ. Compare sections of the same color to see where an item takes a larger share."],
    lollipop: ["Высота точки показывает значение. Когда категорий много, по ряду точек легко заметить отдельные пики и провалы.", "Each dot’s height shows its value. With many categories, peaks and dips stand out along the row of dots."],
    lollipopH: ["Чем правее точка, тем больше значение. В отсортированном списке видно, где соседи почти равны, а где между ними заметный отрыв.", "Dots farther right mean larger values. Sort the list to see close matches and big gaps between neighbors."],
    bullet: ["Широкий столбец показывает план, узкий поверх него — факт. Там, где узкий столбец выше широкого, план перевыполнили.", "The wide column shows the target and the narrow one shows the result. If the narrow column is taller, the result beat the target."],
    bulletH: ["Широкая полоса задаёт план, узкая показывает факт. По незакрытой части широкой полосы видно, сколько осталось до цели.", "The wide bar shows the target and the narrow one shows the result. Any uncovered length on the right is the shortfall."],
    dumbbell: ["Сравните значения до и после события. Чем дальше точки друг от друга по вертикали, тем сильнее изменился показатель.", "Compare values before and after an event. The greater the vertical distance between the dots, the larger the change."],
    dumbbellH: ["В каждой строке отрезок соединяет два значения. Чем он длиннее, тем больше разница. Точка справа показывает большее значение.", "Each row connects two values. A longer line means a bigger gap, and the dot on the right marks the larger value."],
    line: ["Проследите, когда рост сменялся спадом и где были пики. Чтобы сравнить несколько групп, проведите по одной линии для каждой.", "Follow the line to spot peaks and turning points. Use a separate line for each group to see whether their trends differ."],
    lineStepBefore: ["Выберите этот вариант, если дата отмечает конец периода. Ступень слева от точки показывает тариф, который действовал до этой даты.", "Use this when the date marks the end of a period. The step to the left of the dot shows the rate in effect up to that date."],
    lineStepAfter: ["Выберите этот вариант, если дата отмечает начало периода. Ступень справа от точки показывает тариф с этой даты до следующей смены.", "Use this when the date marks the start of a period. The step to the right of the dot shows the rate from that date until the next change."],
    area: ["Верхняя граница показывает, как менялась общая сумма. Чтобы оценить вклад каждой части, сравните толщину её слоя в разные даты.", "The top edge tracks the total over time. To see how one part’s contribution changed, compare its layer’s thickness across dates."],
    point: ["Каждая точка показывает два измерения одного объекта. По расположению точек видно, растут ли показатели вместе и где есть исключения.", "Each dot shows two measurements for one item. Look for an upward or downward pattern and for dots that fall outside it."],
    bubble: ["Положение круга показывает два значения, его площадь — третье. Для размера выберите столбец с положительными числами.", "A circle’s position shows two values and its area shows a third. Choose a column of positive numbers for size."],
    histogram: ["Редактор разобьёт числовую шкалу на интервалы. При равной ширине самый высокий столбец покажет, где больше всего наблюдений.", "The editor groups individual values into bins. With equal bin widths, the tallest bar shows which range has the most observations."],
    heatmap: ["Цвет ячейки показывает значение на пересечении строки и столбца. Ищите скопления похожих оттенков и сверяйте их со шкалой.", "Each cell’s color shows a value where a row and column meet. Look for clusters of similar shades and check them against the scale."]
  };

  function goal(id, title, example, types, advice){
    return { id, title, example, types, advice };
  }
  const groups = [
    {
      id:"category", title:["Категории", "Categories"],
      preview:["barSimple","magnitude"], pattern:["По одному числу на категорию, например объём продаж каждого магазина.", "One value per category, such as the sales figure for each store."],
      sampleTypes:["text","number"],
      example:["Продажи по магазинам", "Sales by store"],
      hint:["В каждой строке есть название магазина и одно число. Это может быть сумма продаж за месяц или разница с прошлым месяцем.", "Each row has a store name and one number. That number can be a monthly sales total or the change since last month."],
      sample:[
        [["Магазин","Продажи"],["Север","850"],["Маяк","620"],["Парк","790"]],
        [["Store","Sales"],["North","850"],["Beacon","620"],["Park","790"]]
      ],
      goals:[
        goal("magnitude", ["Сравнить значения", "Compare values"],
          ["Как различаются продажи магазинов за месяц?", "How do monthly sales compare across stores?"], ["barSimple","barhSimple","lollipop"],
          ["В разделе «Данные» выберите магазин как категорию, а продажи как значение. Для столбцов и брусков достаточно этих двух полей.", "In Data, use store as the category and sales as the value. These two fields are all you need for a column or bar chart."]),
        goal("rank", ["Составить рейтинг", "Rank categories"],
          ["Какой магазин лидирует и с каким отрывом?", "Which store leads and by how much?"], ["barhSimple","lollipopH"],
          ["Откройте «Таблицу» и отсортируйте строки по продажам от большего к меньшему. Лидер окажется вверху, рядом с ближайшим соперником.", "Open Table and sort the sales column from highest to lowest. The leader will appear at the top, just above the runner-up."]),
        goal("deviation", ["Показать рост и спад", "Show gains and losses"],
          ["Где продажи выросли с прошлого месяца, а где упали?", "Where did sales rise or fall since last month?"], ["barSimple","barhSimple","lollipop","lollipopH"],
          ["Для каждого магазина вычтите из продаж за этот месяц продажи за прошлый. В разделе «Заливка и палитра» можно выбрать цвет отрицательных значений или отключить подсветку.", "For each store, subtract last month’s sales from this month’s and plot the difference. In Fill and palette, choose a color for negative values or turn off highlighting."])
      ]
    },
    {
      id:"time", title:["Даты и значения", "Dates and values"],
      preview:["line"], pattern:["Один показатель за разные периоды, например выручка по месяцам.", "One measure tracked over time, such as monthly revenue."],
      sampleTypes:["date","number"],
      example:["Выручка по месяцам", "Revenue by month"],
      hint:["Дата может обозначать целый месяц, как в примере с выручкой, или момент изменения, например день введения нового тарифа.", "A date can stand for a whole period, as in the monthly revenue example, or mark a change such as a new rate taking effect."],
      sample:[
        [["Дата","Выручка, тыс. ₽"],["2026-01-31","84"],["2026-02-28","105"],["2026-03-31","96"]],
        [["Date","Revenue, $k"],["2026-01-31","84"],["2026-02-28","105"],["2026-03-31","96"]]
      ],
      goals:[
        goal("trend", ["Проследить динамику", "Track a trend"],
          ["Когда выручка начала снижаться?", "When did revenue start to fall?"], ["line","barSimple"],
          ["Расположите даты от ранних к поздним. Для пропущенного месяца оставьте дату в таблице, а ячейку с выручкой — пустой.", "Sort dates from earliest to latest. If a month is missing, keep the date in the table and leave the revenue cell blank."]),
        goal("level", ["Показать длительность", "Show durations"],
          ["Как долго действовал каждый тариф?", "How long was each rate in effect?"], ["lineStepAfter","lineStepBefore"],
          ["Для каждого тарифа укажите дату начала или окончания его действия. Придерживайтесь одного правила во всей таблице, чтобы ступени совпали с периодами.", "For each rate, enter either the date it took effect or the date it ended. Use the same rule throughout the table so the steps match the periods."]),
        goal("parts", ["Сравнить вклад частей", "Compare contributions"],
          ["Как менялся вклад магазинов в общую выручку?", "How did each store’s contribution to revenue change?"], ["area","barStack","barStackNorm"],
          ["Разбейте месячный итог по магазинам. Запишите для каждого магазина и месяца отдельную строку с датой, названием и выручкой. Для цвета выберите магазин.", "Break each monthly total down by store. Enter one row per store and month with the date, store name and revenue. Use store for color."])
      ]
    },
    {
      id:"pair", title:["Пары значений", "Paired values"],
      preview:["dumbbellH"], pattern:["Два числа для каждой группы, например план и факт по отделам.", "Two figures per group, such as target and actual sales for each team."],
      sampleTypes:["text","number","number"],
      example:["План и факт по отделам", "Target and actual by team"],
      hint:["Для каждого отдела известны план и результат в одних единицах. Так же можно сравнить два года или показатели до и после изменений.", "Each team has a target and a result in the same units. Other pairs could be two years or measurements before and after a change."],
      sample:[
        [["Отдел","План","Факт"],["Книги","120","108"],["Игры","85","99"],["Музыка","90","74"]],
        [["Team","Target","Actual"],["Books","120","108"],["Games","85","99"],["Music","90","74"]]
      ],
      goals:[
        goal("target", ["Сверить с планом", "Check progress"],
          ["Какие отделы превысили план?", "Which teams exceeded the target?"], ["bulletH","bullet"],
          ["Для таблицы из примера выберите «В отдельных столбцах». Укажите «План» как первый ряд и «Факт» как второй. Тогда результат будет виден на фоне плана.", "For the sample table, choose In separate columns. Select Target as the first series and Actual as the second so the result appears on top of the target."]),
        goal("gap", ["Оценить разрыв", "Compare gaps"],
          ["Где разница между планом и фактом больше всего?", "Which team was farthest from its target?"], ["dumbbellH","dumbbell"],
          ["Выберите отдел как категорию, а план и факт как два ряда. Проверьте, что в каждом отделе есть оба значения, иначе на месте пары останется одна точка.", "Use team as the category and target and actual as the two series. Check that each team has both values. A missing value leaves a single dot."]),
        goal("levels", ["Сравнить сами значения", "Compare the figures"],
          ["Сколько планировали продать и сколько продали?", "What were the planned and actual sales?"], ["bar","barh"],
          ["Если план и факт в разных столбцах, выберите «Таблица» → «В плоскую таблицу…». У каждого отдела будет по две строки. Для цвета выберите столбец с названиями рядов.", "If target and actual are in separate columns, choose Table → Unpivot table… to get two rows per team. Use the series names for color."])
      ]
    },
    {
      id:"composition", title:["Части целого", "Parts of a whole"],
      preview:["barStack"], pattern:["Части складываются в общий итог, как статьи расходов в бюджете.", "Several amounts add up to a total, like expenses in a budget."],
      sampleTypes:["date","text","number"],
      example:["Расходы по статьям бюджета", "Spending by budget item"],
      hint:["За один месяц в таблице несколько строк, по одной на каждую статью расходов. Вместе они дают месячный итог.", "Each month has several rows, one for each budget item. Adding them up gives the total spent that month."],
      sample:[
        [["Дата","Статья","Сумма"],["2026-01-31","Аренда","40"],["2026-01-31","Связь","10"],["2026-02-28","Аренда","45"],["2026-02-28","Связь","15"]],
        [["Date","Item","Cost"],["2026-01-31","Rent","40"],["2026-01-31","Phone","10"],["2026-02-28","Rent","45"],["2026-02-28","Phone","15"]]
      ],
      goals:[
        goal("total", ["Сравнить суммы", "Compare totals"],
          ["В каком месяце потратили больше и на что ушли деньги?", "Which month cost more and where did the money go?"], ["barStack","barhStack"],
          ["Для цвета выберите статью расходов, для значения — сумму. Уберите строки «Итого», иначе редактор учтёт каждую трату дважды.", "Use the budget item for color and its cost for the value. Remove total rows so each expense is counted only once."]),
        goal("shares", ["Сравнить доли", "Compare shares"],
          ["Какая часть расходов уходит на аренду?", "What share of spending goes to rent?"], ["barStackNorm","barhStackNorm"],
          ["Укажите суммы по всем статьям за каждый месяц. Редактор вычислит доли от месячного итога. Если пропустить статью, доли остальных окажутся завышены.", "Include every budget item for each month. The editor calculates shares of the monthly total. Leaving an expense out inflates the remaining shares."]),
        goal("change", ["Показать изменения", "Track changes"],
          ["Как менялись расходы на аренду и связь?", "How did rent and phone costs change over time?"], ["area","barStackNorm"],
          ["Расположите месяцы по порядку и задайте цвет по статье расходов. Выберите слои, чтобы проследить за суммами, или столбцы одной высоты, чтобы сравнить доли.", "Sort the months and use budget item for color. Choose layers to track amounts or equal-height columns to compare shares."])
      ]
    },
    {
      id:"measures", title:["Наблюдения", "Observations"],
      preview:["point"], pattern:["В строке данные об одном объекте, например цена и площадь квартиры.", "Each row describes one item, such as a home with its price and floor area."],
      sampleTypes:["number","number","number"],
      example:["Площадь и цена квартир", "Floor area and home price"],
      hint:["Каждая строка описывает одну квартиру. По одному столбцу можно изучить разброс цен, по нескольким — связь цены с площадью и числом комнат.", "Each row represents one home. A single column shows the spread of prices. Add other columns to explore how price relates to floor area and room count."],
      sample:[
        [["м²","млн ₽","Комнат"],["34","5,2","1"],["56","7,1","2"],["72","9,8","3"]],
        [["m²","Price, $k","Rooms"],["34","52","1"],["56","71","2"],["72","98","3"]]
      ],
      goals:[
        goal("frequency", ["Распределение", "Distribution"],
          ["В каком ценовом диапазоне больше всего квартир?", "Which price range has the most homes?"], ["histogram"],
          ["Выберите столбец с ценами отдельных квартир. Для обзора задайте число интервалов, для одинакового шага — ширину. Границы ценовых групп можно указать вручную.",
            "Choose the column of individual prices. Set a bin count for an overview, a width for a fixed step or your own boundaries for specific price ranges."]),
        goal("relation", ["Найти связь", "Explore a relationship"],
          ["Как связаны цена и площадь?", "How does price relate to floor area?"], ["point","bubble"],
          ["Отложите площадь по горизонтали, цену по вертикали. Сравните квартиры похожей площади и посмотрите, насколько различаются их цены.", "Plot floor area horizontally and price vertically. Compare homes with similar floor areas to see how much their prices vary."]),
        goal("size", ["Добавить третий показатель", "Add a third measure"],
          ["Как связаны цена, площадь и число комнат?", "How do price, floor area and room count relate?"], ["bubble"],
          ["По оси X укажите площадь, по оси Y — цену. В поле «Размер (площадь круга)» выберите число комнат. Чем их больше, тем крупнее круг.", "Choose floor area for X and price for Y. Select room count for Size (circle area). Larger circles represent homes with more rooms."])
      ]
    },
    {
      id:"matrix", title:["По двум признакам", "Two categories"],
      preview:["heatmap"], pattern:["Итог для каждой пары признаков, например заказы по дням и часам.", "One value per combination, such as the order count for each day and hour."],
      sampleTypes:["date","time","number"],
      example:["Заказы по дням и часам", "Orders by day and hour"],
      hint:["В каждой строке указано число заказов за один час конкретного дня. Можно искать самые загруженные часы или сравнивать одни и те же часы в разные дни.", "Each row counts orders in one hour on one day. Find the busiest times or compare the same hour across days."],
      sample:[
        [["Дата","Час","Заказы"],["2026-01-26",9,"16"],["2026-01-26",10,"45"],["2026-01-27",9,"28"],["2026-01-27",10,"72"]],
        [["Date","Hour","Orders"],["2026-01-26",9,"16"],["2026-01-26",10,"45"],["2026-01-27",9,"28"],["2026-01-27",10,"72"]]
      ],
      goals:[
        goal("pattern", ["Найти часы пик", "Find busy times"],
          ["В какие часы и дни больше заказов?", "Which days and times are busiest?"], ["heatmap"],
          ["В разделе «Данные» укажите часы для столбцов, даты для строк и число заказов для цвета. У каждой пары «дата и час» должен быть один итог.", "In Data, use hours for columns, dates for rows and order count for color. Make sure each date and hour has a single total."]),
        goal("groups", ["Сравнить дни", "Compare days"],
          ["В какой день в девять утра было больше заказов?", "Which day had more orders at nine in the morning?"], ["barh","bar"],
          ["Выберите час как категорию, число заказов как значение, а дату в поле «Ряд / серия (цвет)». Тогда за каждый час вы увидите рядом результаты разных дней.", "Use hour as the category, order count as the value and date as Series (color). The results for different days will sit together for each hour."]),
        goal("cycles", ["Найти повторяющиеся пики", "Find recurring peaks"],
          ["В одно ли время каждый день растёт спрос?", "Does demand rise at the same time each day?"], ["line","heatmap"],
          ["Расположите часы по порядку слева направо. Для каждого дня отведите отдельную линию или строку, чтобы сравнить время пиков.", "Arrange hours from earliest to latest along the horizontal axis. Give each day a separate line or row to compare when peaks occur."])
      ]
    }
  ];

  // Label, chart types, illustration context and selection advice for each filter.
  const filters = [
    [["Все диаграммы","All charts"], Object.keys(charts), "all",
      ["Выберите задачу, чтобы сузить список. Схемы показывают на условных данных, как читать каждый график.",
       "Choose what you want to show to narrow the list. The illustrations use sample data to show how each chart works."]],
    [["Сравнение","Comparison"], ["barSimple","barhSimple","bar","barh","lollipop","lollipopH","bulletH","bullet","dumbbellH","dumbbell"], "compare",
      ["Для одного числа на категорию подойдут столбцы или бруски. Если в каждой категории несколько рядов, выберите вариант с группировкой.",
       "Use columns or bars for one value per category. If you have several series in each category, choose grouped columns or grouped bars."]],
    [["Рейтинг","Ranking"], ["barhSimple","lollipopH","barSimple","lollipop"], "rank",
      ["Отсортируйте строки по показателю. Бруски подчеркнут разницу в величинах, а точки помогут заметить отрыв от соседей.",
       "Sort rows by the measure you want to rank. Bars emphasize magnitude, while dots highlight gaps between neighbors."]],
    [["Отклонения","Deviation"], ["barSimple","barhSimple","lollipop","lollipopH","bulletH","bullet","dumbbellH","dumbbell"], "deviation",
      ["Готовую разницу покажите столбцами, брусками или точками с линией от нуля. Если важны и план, и факт, покажите оба значения в каждой категории.",
       "Show the difference with columns, bars or dots connected to zero. If both the target and the result matter, show them together for each category."]],
    [["Динамика","Change over time"], ["line","lineStepAfter","lineStepBefore","area","barSimple","barStack"], "trend",
      ["Линия показывает направление изменений, ступени — время действия каждого значения, столбцы — итоги отдельных периодов.",
       "A line shows the direction of change, steps show how long each value held, and columns compare totals for separate periods."]],
    [["Состав","Parts of a whole"], ["barStack","barhStack","barStackNorm","barhStackNorm","area"], "composition",
      ["Столбцы с накоплением показывают общую сумму и её состав. В нормированных столбцах одинаковой высоты удобнее сравнивать доли.",
       "Let column heights vary to compare totals. To compare shares, give each total the same height and compare the sections within it."]],
    [["Связь","Relationships"], ["point","bubble","heatmap"], "relationships",
      ["Для двух числовых показателей подойдут точки. Для двух категорий и одного числа на их пересечении выберите тепловую карту.",
       "Use dots for two numeric measures. When two categories define each cell and a number sets its color, choose a heatmap."]],
    [["Распределение","Distribution"], ["histogram","barSimple"], "frequency",
      ["Для отдельных измерений выберите гистограмму. Если у вас уже есть количество объектов по категориям, сравните их столбцами.",
       "Choose a histogram for individual measurements. If you already have counts by category, compare them with columns."]]
  ];
  const lang = pair => pair[i18nLang() === "en" ? 1 : 0];
  const text = (ru, en) => lang([ru, en]);
  // The interface language chooses the headings, the project locale controls dates.
  function sampleTable(group){
    const [headers, ...rows] = lang(group.sample);
    const format = CsvParser.temporalFormatter(state.dataLocale);
    return [headers, ...rows.map(row => row.map((value, i) => {
      if (group.sampleTypes[i] === "date") return format(value);
      if (group.sampleTypes[i] === "time") return format(String(value).padStart(2, "0") + ":00");
      return value;
    }))];
  }

  function caption(type, purpose){
    if (isLollipop(type) && (purpose === "deviation" || purpose === "all")) {
      return type === "lollipop"
        ? text("Точки выше нуля показывают рост, ниже — спад. При спаде подсветка заменяет цвет ряда и у точки, и у линии.",
          "Dots above zero show gains and those below show losses. For negative values, the highlight replaces the series color on both the dot and the stem.")
        : text("Слева от нуля видны потери, справа — прирост. По положению точек легко найти категории с похожими изменениями.",
          "Losses appear to the left of zero and gains to the right. Look for dots that line up to find categories with similar changes.");
    }
    if (isSimpleBar(type)) {
      if (purpose === "rank") return type === "barSimple"
        ? text("Для короткого списка расположите столбцы по убыванию слева направо. Самые заметные перепады высоты покажут большие разрывы.",
          "For a short list, order columns from tallest to shortest, left to right. Look for large drops between neighboring columns.")
        : text("Самый длинный брусок показывает лидера. Сравните правые края соседних брусков, чтобы оценить отрыв.",
          "The longest bar marks the leader. Compare the right ends of neighboring bars to see how far apart they are.");
      if (purpose === "deviation") return type === "barSimple"
        ? text("Столбцы выше нуля показывают рост, ниже нуля — спад. Чем дальше край столбца от нуля, тем сильнее изменение.",
          "Columns above zero show gains and those below show losses. The farther a column reaches from zero, the larger the change.")
        : text("Потери видны слева от нуля, прирост — справа. Бруски удобны для длинного списка или длинных названий.",
          "Losses extend left of zero and gains extend right. Horizontal bars leave room for a long list or lengthy names.");
      if (purpose === "frequency") return text("Используйте столбцы, если уже подсчитали объекты в каждой категории. Например, сравните число квартир в разных районах.",
        "Use columns when you already have a count for each category. For example, compare the number of homes in each neighborhood.");
      if (purpose === "trend") return text("Каждый столбец показывает итог за отдельный период. Сравните соседние столбцы, чтобы понять, в каком месяце выручка была выше.",
        "Each column shows one period’s total. Compare neighboring columns to see which month brought in more revenue.");
      if (purpose === "magnitude" || purpose === "compare") return type === "barSimple"
        ? text("Высота столбца показывает значение для одной категории. Короткие названия легко помещаются под столбцами.",
          "Each column’s height shows the value for one category. Short names fit neatly below the columns.")
        : text("Сравните значения по длине брусков. Слева поместятся длинные названия, а список удобно читать сверху вниз.",
          "Compare values by bar length. Long names fit on the left, so readers can scan the list from top to bottom.");
    }
    if (type === "bar" || type === "barh") {
      if (purpose === "levels") return type === "bar"
        ? text("Для каждого отдела поставьте рядом два столбца. Цвет поможет отличить план от факта, а высота покажет объём продаж.",
          "Place two columns side by side for each team. Use color to tell target and actual apart, and height to compare amounts.")
        : text("В каждой паре один брусок показывает план, другой — факт. Слева останется место для длинных названий отделов.",
          "One bar in each pair shows the target and the other shows the result. Long team names fit on the left.");
      if (purpose === "groups") return type === "bar"
        ? text("На каждый час приходится группа столбцов. Найдите нужный час и сравните высоту столбцов за разные дни.",
          "Columns are grouped by hour. Find an hour and compare column heights to see which day had more orders.")
        : text("Каждый цвет обозначает отдельный день. Сравните длину брусков в одной группе, чтобы найти самый загруженный день в этот час.",
          "Each color represents a day. Compare bar lengths within one group to find the busiest day for that hour.");
    }
    if (purpose === "gap" && type === "dumbbell") return text("Одна точка показывает план, другая — факт. Найдите самую длинную линию и проверьте по цвету, какое значение оказалось выше.",
      "One dot marks the target and the other marks the result. Find the longest line and check the upper dot’s color to see which was higher.");
    if (purpose === "relation" && type === "bubble") return text("Выберите круги, если хотите учесть ещё и число комнат. Сравните размеры кругов у квартир с похожей ценой и площадью.",
      "Use bubbles to include room count. Compare the sizes of circles for homes with similar prices and floor areas.");
    if (purpose === "cycles") return type === "line"
      ? text("Каждая линия показывает, как менялось число заказов в течение дня. Сравните, в какие часы начинаются подъёмы и спады.",
        "Each line tracks orders over one day. Compare the hours when demand starts to rise and fall.")
      : text("Каждая строка показывает один день. Если в одном столбце часто встречается цвет высоких значений, пик повторяется в этот час.",
        "Each row shows one day. Look down a column for repeated high values to see whether the same hour is busy across days.");
    return lang(charts[type]);
  }
  // Choices illustrate the data layout, then one possible answer to each question.
  function picture(item, purpose){
    const [type, intent] = item.preview || (item.types ? [item.types[0], item.id] : [item, purpose]);
    return `<span class="guide-picture" aria-hidden="true">${chartGuideArt(type, intent)}</span>`;
  }
  const forward = uiIcon("forward");
  const check = uiIcon("check");
  const grid = uiIcon("grid");

  function guideSources(){
    const project = '<a href="https://datavizproject.com/" target="_blank" rel="noopener noreferrer">Data Viz Project</a>';
    const vocabulary = '<a href="https://ft-interactive.github.io/visual-vocabulary/" target="_blank" rel="noopener noreferrer">Visual Vocabulary</a>';
    return text(`В основе рекомендаций — ${project} и ${vocabulary} от Financial Times.`,
      `Recommendations draw on ${project} and the Financial Times’ ${vocabulary}.`);
  }

  function addMenuIcons(select, chartType = value => value){
    if (!CSS.supports("appearance", "base-select")) return;
    // Оставляем текстовые узлы для перевода и нативного поиска по названию.
    for (const option of select.options) {
      if (!option.value) continue;
      option.insertAdjacentHTML("afterbegin", chartGuideArt(chartType(option.value), "all", {compact:true}));
    }
    // Браузер копирует выбранный пункт вместе со знаком при создании selectedcontent.
    select.insertAdjacentHTML("afterbegin", '<button type="button"><selectedcontent></selectedcontent></button>');
  }

  function bind(){
    const open = document.getElementById("chartGuideBtn");
    const dialog = document.getElementById("chartGuideDialog");
    const select = document.getElementById("chartType");
    addMenuIcons(select);
    const title = document.getElementById("guideTitle");
    const hint = document.getElementById("guideHint");
    const cards = document.getElementById("guideCards");
    const steps = document.getElementById("guideSteps");
    const example = document.getElementById("guideExample");
    const footer = document.getElementById("guideFooter");
    const filterList = document.getElementById("guideFilters");
    let group, task, gallery, filter, names, fields;
    function renderNavigation(){
      steps.hidden = gallery;
      filterList.hidden = !gallery;
      const step = task ? 2 : group ? 1 : 0;
      example.hidden = gallery || step !== 1;
      if (!example.hidden) {
        const [headers, ...rows] = sampleTable(group);
        const align = i => group.sampleTypes[i] === "text" ? "" : ' class="guide-value-right"';
        example.innerHTML = `<table><caption><span>${text("Пример таблицы","Sample table")}</span>${lang(group.example)}</caption>
          <thead><tr>${headers.map((h, i) => `<th scope="col"${align(i)}>${h}</th>`).join("")}</tr></thead>
          <tbody>${rows.map(row => `<tr>${row.map((v, i) => `<td${align(i)}>${v}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
      }
      if (gallery) {
        filterList.innerHTML = filters.map(([label, types], i) =>
          `<button type="button" data-guide-filter="${i}" aria-pressed="${filter === i}">
            ${lang(label)}<span>${types.length}</span></button>`).join("");
        filterList.children[filter].scrollIntoView({block:"nearest", inline:"nearest"});
        return;
      }
      const labels = [text("Данные","Data"), text("Задача","Question"), text("Диаграмма","Chart")];
      steps.style.setProperty("--step", step);
      const details = [group && lang(group.title), task && lang(task.title)];
      steps.innerHTML = labels.map((label, i) => {
        const done = i < step;
        return `<li ${i === step ? 'aria-current="step"' : ""}>
          <button type="button" data-guide-step="${i}" aria-label="${done ? details[i] : label}" ${done ? "" : "disabled"}>
            <span class="guide-index">${done ? check : i + 1}</span>
            <span>${done ? details[i] : label}</span>
          </button></li>`;
      }).join("");
    }

    function fieldHint(type){
      if (type === select.value) return "";
      if (isSimpleBar(type) && (fields.count < 2 || fields.numeric < 1))
        return text("Нужны категория и числовой столбец","Needs a category and a numeric column");
      if ((type === "bar" || type === "barh") && fields.count < 3)
        return text("Для группировки добавьте столбец с названиями рядов","Add a series column to group values");
      if (type === "histogram" && fields.numeric < 1) return text("Нужен числовой столбец","Needs a numeric column");
      if (type === "bubble" && fields.numeric < 3) return text("Нужны три числовых столбца","Needs three numeric columns");
      if (type === "point" && fields.numeric < 2) return text("Нужны два числовых столбца","Needs two numeric columns");
      if (type === "heatmap" && fields.useSample) return text("Откроется пример тепловой карты","Opens a sample heatmap");
      if (type === "heatmap" && fields.count < 3) return text("Нужны две категории и значение","Needs two categories and a value");
      if (["dumbbell","dumbbellH","bullet","bulletH"].includes(type) && fields.count < 3)
        return text("Нужны два ряда и категория","Needs two series and a category");
      if ((type.includes("Stack") || type === "area") && fields.count < 3)
        return text("Добавьте столбец с названиями частей","Add a column naming each part");
      return "";
    }

    function renderCards(){
      const final = gallery || !!task;
      const purpose = gallery ? filters[filter][2] : task?.id;
      const options = gallery ? filters[filter][1] : task ? task.types : group ? group.goals : groups;
      cards.dataset.count = options.length;
      cards.classList.toggle("guide-results", final);
      cards.innerHTML = options.map((item, index) => {
        const name = final ? escHtml(names.get(item)) : lang(item.title);
        const description = final ? caption(item, purpose) : lang(item.pattern || item.example);
        const current = final && item === select.value;
        const note = final ? fieldHint(item) : "";
        const data = final ? `data-guide-type="${item}"` : `data-guide-choice="${item.id}"`;
        return `<button type="button" class="guide-card" ${data} style="--order:${Math.min(index,5)}" ${current ? 'aria-current="true"' : ""}>
          ${picture(item, purpose)}
          <span class="guide-copy">
            <strong>${name}</strong><span>${description}</span>
            ${note ? `<small>${note}</small>` : ""}
            ${current ? `<span class="guide-current">${check}${text("Выбрано","Selected")}</span>` : ""}
          </span>
          ${final ? "" : forward}
        </button>`;
      }).join("");
      if (gallery) cards.scrollTop = 0;
      else cards.parentElement.scrollTop = 0;
    }

    function renderHeading(){
      const heading = gallery ? lang(filters[filter][0])
        : task ? (task.types.length === 1 ? text("Подходящая диаграмма","Suggested chart") : text("Подходящие диаграммы","Suggested charts"))
        : group ? text("Что хотите показать?", "What do you want to show?")
        : text("Как устроена ваша таблица?", "How is your table organized?");
      const message = gallery ? lang(filters[filter][3])
        : task ? lang(task.advice)
        : group ? lang(group.hint)
        : text("Выберите похожий пример. На следующем шаге уточним, что вы хотите показать.", "Choose the example closest to your data. Next, decide what you want the chart to show.");
      title.textContent = heading;
      hint.textContent = message;
    }

    function render(){
      renderHeading();
      dialog.classList.toggle("guide-gallery", gallery);
      renderNavigation();
      renderCards();
      const back = `<button class="btn" type="button" data-guide-action="back">${uiIcon("back")}${text("Назад", "Back")}</button>`;
      const browse = `<button class="btn" type="button" data-guide-action="gallery">${grid}${lang(filters[0][0])}<span>${names.size}</span></button>`;
      const applyHint = text("Нажмите на карточку, чтобы применить диаграмму", "Select a card to apply that chart type");
      footer.innerHTML = (gallery || group ? back : `<div>${fields.summary}<small class="guide-sources">${guideSources()}</small></div>`)
        + (!gallery && task ? `<span class="guide-apply-hint">${applyHint}</span>` : "")
        + (gallery ? `<span>${applyHint}</span>` : browse);
      dialog.scrollTop = 0;
      if (dialog.open) title.focus({ preventScroll: true });
    }

    document.getElementById("dataLocale").addEventListener("change", () => {
      if (dialog.open) render();
    });
    open.addEventListener("click", () => {
      group = task = null;
      gallery = false;
      filter = 0;
      names = new Map(Array.from(select.options, o => [o.value, o.textContent]));
      const count = columns().length;
      fields = {
        count, numeric: numericColumns().length,
        useSample: state.dataset !== "__csv__" && !dataFitsHeatmap(),
        summary: L("Строки {rows} Столбцы {columns}", { rows: currentValues().length.toLocaleString(i18nLang()), columns: count })
      };
      render();
      dialog.showModal();
    });

    // Keep keyboard navigation inside the filter strip on narrow screens.
    filterList.addEventListener("keydown", event => {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      const current = Number(event.target.dataset.guideFilter);
      if (!Number.isInteger(current)) return;
      const next = {
        ArrowLeft: current - 1, ArrowUp: current - 1,
        ArrowRight: current + 1, ArrowDown: current + 1,
        Home: 0, End: filters.length - 1
      }[event.key];
      if (next === undefined) return;
      event.preventDefault();
      const option = filterList.children[(next + filters.length) % filters.length];
      option.focus({preventScroll:true});
      option.click();
    });

    dialog.addEventListener("click", event => {
      const button = event.target.closest("button");
      if (!button || button.disabled) return;
      const { guideType, guideChoice, guideStep, guideAction, guideFilter } = button.dataset;
      if (guideAction === "close") return dialog.close();
      if (guideType && names.has(guideType)) {
        dialog.close();
        // Keep field mapping, rendering and undo identical to the native menu.
        if (select.value !== guideType) {
          select.value = guideType;
          select.dispatchEvent(new Event("change", { bubbles: true }));
        }
        return;
      }
      if (guideFilter !== undefined) {
        button.scrollIntoView({block:"nearest", inline:"nearest"});
        if (filter === Number(guideFilter)) return;
        filter = Number(guideFilter);
        renderHeading();
        for (const option of filterList.children) option.setAttribute("aria-pressed", String(option === button));
        renderCards();
        return;
      }
      if (guideAction === "gallery") {
        gallery = true;
        filter = 0;
      } else if (guideAction === "back" && gallery) {
        gallery = false;
      } else if (guideStep !== undefined || guideAction === "back") {
        if (guideStep === "0" || !task) group = null;
        task = null;
      } else if (guideChoice) {
        if (!group) group = groups.find(item => item.id === guideChoice);
        else task = group.goals.find(item => item.id === guideChoice);
      } else return;
      render();
    });
  }
  return { bind, addMenuIcons, charts, groups, filters, sampleTable, picture, caption };
})();
document.addEventListener("DOMContentLoaded", ChartGuide.bind);
