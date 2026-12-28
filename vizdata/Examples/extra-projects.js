// Built-in chart projects, with shared observations and localized captions.
(() => {
  function example({ names, state, rows, englishTexts, terms = {}, englishPointLabel }) {
    const translate = value => typeof value === "string" && Object.hasOwn(terms, value) ? terms[value] : value;
    const style = JSON.parse(JSON.stringify(state.style));
    for (const axis of Object.values(style.axes)) {
      for (const line of axis.referenceLines.custom) line.label = translate(line.label);
    }
    const endFormat = style.endMarkers.value.numberFormat;
    endFormat.suffix = translate(endFormat.suffix);
    const englishRows = rows.map(row => Object.fromEntries(Object.entries(row)
      .map(([field, value]) => [translate(field), translate(value)])));
    const englishFields = Object.fromEntries(Object.entries(state.fields)
      .map(([key, value]) => [key, translate(value)]));
    if (englishPointLabel) englishFields.pointLabel = englishPointLabel;
    const englishFacets = state.facets && Object.fromEntries(Object.entries(state.facets)
      .map(([key, value]) => [key, translate(value)]));
    return {
      terms,
      ru: { name: names.ru, state: { ...state, csvValues: rows } },
      en: { name: names.en, state: {
        ...state, dataLocale: "en-US", facets: englishFacets, fields: englishFields, texts: englishTexts, style, csvValues: englishRows
      } }
    };
  }

  const starWars = globalThis.VizdataStarWarsProject.state;
  const starWarsTrilogyTerms = {
    "Преквелы": "Prequel",
    "Оригинальная трилогия": "Original Trilogy",
    "Сиквелы": "Sequel"
  };
  const starWarsTrilogiesRu = Object.fromEntries(Object.entries(starWarsTrilogyTerms).map(([ru, en]) => [en, ru]));
  const gameOfThronesRows = [
    {"season":1,"episode":1,"global":1,"title_ru":"Зима близко","title_en":"Winter Is Coming","air_date":"2011-04-17","rating":8.9,"votes":83940,"imdb_id":"tt1480055"},
    {"season":1,"episode":2,"global":2,"title_ru":"Королевский тракт","title_en":"The Kingsroad","air_date":"2011-04-24","rating":8.6,"votes":63677,"imdb_id":"tt1668746"},
    {"season":1,"episode":3,"global":3,"title_ru":"Лорд Сноу","title_en":"Lord Snow","air_date":"2011-05-01","rating":8.5,"votes":60365,"imdb_id":"tt1829962"},
    {"season":1,"episode":4,"global":4,"title_ru":"Калеки, бастарды и сломанные вещи","title_en":"Cripples, Bastards, and Broken Things","air_date":"2011-05-08","rating":8.6,"votes":57609,"imdb_id":"tt1829963"},
    {"season":1,"episode":5,"global":5,"title_ru":"Волк и Лев","title_en":"The Wolf and the Lion","air_date":"2011-05-15","rating":9,"votes":60594,"imdb_id":"tt1829964"},
    {"season":1,"episode":6,"global":6,"title_ru":"Золотая корона","title_en":"A Golden Crown","air_date":"2011-05-22","rating":9.1,"votes":59519,"imdb_id":"tt1837862"},
    {"season":1,"episode":7,"global":7,"title_ru":"Ты побеждаешь или умираешь","title_en":"You Win or You Die","air_date":"2011-05-29","rating":9.2,"votes":60318,"imdb_id":"tt1837863"},
    {"season":1,"episode":8,"global":8,"title_ru":"Острый конец","title_en":"The Pointy End","air_date":"2011-06-05","rating":8.9,"votes":56372,"imdb_id":"tt1837864"},
    {"season":1,"episode":9,"global":9,"title_ru":"Бейелор","title_en":"Baelor","air_date":"2011-06-12","rating":9.6,"votes":82413,"imdb_id":"tt1851398"},
    {"season":1,"episode":10,"global":10,"title_ru":"Пламя и кровь","title_en":"Fire and Blood","air_date":"2011-06-19","rating":9.4,"votes":69332,"imdb_id":"tt1851397"},
    {"season":2,"episode":1,"global":11,"title_ru":"Север помнит","title_en":"The North Remembers","air_date":"2012-04-01","rating":8.6,"votes":51965,"imdb_id":"tt1971833"},
    {"season":2,"episode":2,"global":12,"title_ru":"Ночные Земли","title_en":"The Night Lands","air_date":"2012-04-08","rating":8.3,"votes":49433,"imdb_id":"tt2069318"},
    {"season":2,"episode":3,"global":13,"title_ru":"То, что мертво, умереть не может","title_en":"What Is Dead May Never Die","air_date":"2012-04-15","rating":8.6,"votes":48828,"imdb_id":"tt2070135"},
    {"season":2,"episode":4,"global":14,"title_ru":"Костяной Сад","title_en":"Garden of Bones","air_date":"2012-04-22","rating":8.6,"votes":47764,"imdb_id":"tt2069319"},
    {"season":2,"episode":5,"global":15,"title_ru":"Призрак Харренхола","title_en":"The Ghost of Harrenhal","air_date":"2012-04-29","rating":8.6,"votes":47950,"imdb_id":"tt2074658"},
    {"season":2,"episode":6,"global":16,"title_ru":"Старые Боги и Новые","title_en":"The Old Gods and the New","air_date":"2012-05-06","rating":8.9,"votes":49901,"imdb_id":"tt2085238"},
    {"season":2,"episode":7,"global":17,"title_ru":"Человек без чести","title_en":"A Man Without Honor","air_date":"2012-05-13","rating":8.8,"votes":48329,"imdb_id":"tt2085239"},
    {"season":2,"episode":8,"global":18,"title_ru":"Принц Винтерфелла","title_en":"The Prince of Winterfell","air_date":"2012-05-20","rating":8.6,"votes":47531,"imdb_id":"tt2085240"},
    {"season":2,"episode":9,"global":19,"title_ru":"Черноводная","title_en":"Blackwater","air_date":"2012-05-27","rating":9.7,"votes":89635,"imdb_id":"tt2084342"},
    {"season":2,"episode":10,"global":20,"title_ru":"Валар Моргулис","title_en":"Valar Morghulis","air_date":"2012-06-03","rating":9.3,"votes":58364,"imdb_id":"tt2112510"},
    {"season":3,"episode":1,"global":21,"title_ru":"Валар Дохаэрис","title_en":"Valar Dohaeris","air_date":"2013-03-31","rating":8.6,"votes":49817,"imdb_id":"tt2178782"},
    {"season":3,"episode":2,"global":22,"title_ru":"Чёрные крылья, чёрные вести","title_en":"Dark Wings, Dark Words","air_date":"2013-04-07","rating":8.4,"votes":46634,"imdb_id":"tt2178772"},
    {"season":3,"episode":3,"global":23,"title_ru":"Стезя страданий","title_en":"Walk of Punishment","air_date":"2013-04-14","rating":8.7,"votes":47212,"imdb_id":"tt2178802"},
    {"season":3,"episode":4,"global":24,"title_ru":"Теперь его дозор окончен","title_en":"And Now His Watch Is Ended","air_date":"2013-04-21","rating":9.5,"votes":65055,"imdb_id":"tt2178798"},
    {"season":3,"episode":5,"global":25,"title_ru":"Поцелованная огнём","title_en":"Kissed by Fire","air_date":"2013-04-28","rating":8.9,"votes":49564,"imdb_id":"tt2178788"},
    {"season":3,"episode":6,"global":26,"title_ru":"Подъём","title_en":"The Climb","air_date":"2013-05-05","rating":8.7,"votes":48017,"imdb_id":"tt2178812"},
    {"season":3,"episode":7,"global":27,"title_ru":"Медведь и прекрасная дева","title_en":"The Bear and the Maiden Fair","air_date":"2013-05-12","rating":8.6,"votes":46519,"imdb_id":"tt2178814"},
    {"season":3,"episode":8,"global":28,"title_ru":"Младшие Сыны","title_en":"Second Sons","air_date":"2013-05-19","rating":8.9,"votes":47866,"imdb_id":"tt2178806"},
    {"season":3,"episode":9,"global":29,"title_ru":"Рейны из Кастамере","title_en":"The Rains of Castamere","air_date":"2013-06-02","rating":9.9,"votes":190133,"imdb_id":"tt2178784"},
    {"season":3,"episode":10,"global":30,"title_ru":"Мать","title_en":"Mhysa","air_date":"2013-06-09","rating":9.1,"votes":54432,"imdb_id":"tt2178796"},
    {"season":4,"episode":1,"global":31,"title_ru":"Два меча","title_en":"Two Swords","air_date":"2014-04-06","rating":9,"votes":56845,"imdb_id":"tt2816136"},
    {"season":4,"episode":2,"global":32,"title_ru":"Лев и Роза","title_en":"The Lion and the Rose","air_date":"2014-04-13","rating":9.7,"votes":92570,"imdb_id":"tt2832378"},
    {"season":4,"episode":3,"global":33,"title_ru":"Разрушительница оков","title_en":"Breaker of Chains","air_date":"2014-04-20","rating":8.8,"votes":50217,"imdb_id":"tt2972426"},
    {"season":4,"episode":4,"global":34,"title_ru":"Верный клятве","title_en":"Oathkeeper","air_date":"2014-04-27","rating":8.7,"votes":48450,"imdb_id":"tt2972428"},
    {"season":4,"episode":5,"global":35,"title_ru":"Именуемый первым","title_en":"First of His Name","air_date":"2014-05-04","rating":8.6,"votes":47804,"imdb_id":"tt3060856"},
    {"season":4,"episode":6,"global":36,"title_ru":"Законы богов и людей","title_en":"The Laws of Gods and Men","air_date":"2014-05-11","rating":9.7,"votes":95835,"imdb_id":"tt3060910"},
    {"season":4,"episode":7,"global":37,"title_ru":"Пересмешник","title_en":"Mockingbird","air_date":"2014-05-18","rating":9.1,"votes":52693,"imdb_id":"tt3060876"},
    {"season":4,"episode":8,"global":38,"title_ru":"Гора и Змей","title_en":"The Mountain and the Viper","air_date":"2014-06-01","rating":9.7,"votes":92920,"imdb_id":"tt3060782"},
    {"season":4,"episode":9,"global":39,"title_ru":"Дозорные на Стене","title_en":"The Watchers on the Wall","air_date":"2014-06-08","rating":9.6,"votes":85516,"imdb_id":"tt3060858"},
    {"season":4,"episode":10,"global":40,"title_ru":"Дети","title_en":"The Children","air_date":"2014-06-15","rating":9.7,"votes":84237,"imdb_id":"tt3060860"},
    {"season":5,"episode":1,"global":41,"title_ru":"Грядущие войны","title_en":"The Wars to Come","air_date":"2015-04-12","rating":8.3,"votes":49020,"imdb_id":"tt3658012"},
    {"season":5,"episode":2,"global":42,"title_ru":"Чёрно-Белый Дом","title_en":"The House of Black and White","air_date":"2015-04-19","rating":8.3,"votes":45610,"imdb_id":"tt3846626"},
    {"season":5,"episode":3,"global":43,"title_ru":"Его Воробейшество","title_en":"High Sparrow","air_date":"2015-04-26","rating":8.3,"votes":44510,"imdb_id":"tt3866836"},
    {"season":5,"episode":4,"global":44,"title_ru":"Сыны Гарпии","title_en":"Sons of the Harpy","air_date":"2015-05-03","rating":8.5,"votes":45468,"imdb_id":"tt3866838"},
    {"season":5,"episode":5,"global":45,"title_ru":"Убей мальчишку","title_en":"Kill the Boy","air_date":"2015-05-10","rating":8.5,"votes":45645,"imdb_id":"tt3866840"},
    {"season":5,"episode":6,"global":46,"title_ru":"Непокорные, несгибаемые, несломленные","title_en":"Unbowed, Unbent, Unbroken","air_date":"2015-05-17","rating":7.9,"votes":53152,"imdb_id":"tt3866842"},
    {"season":5,"episode":7,"global":47,"title_ru":"Дар","title_en":"The Gift","air_date":"2015-05-24","rating":8.8,"votes":48143,"imdb_id":"tt3866846"},
    {"season":5,"episode":8,"global":48,"title_ru":"Суровый Дом","title_en":"Hardhome","air_date":"2015-05-31","rating":9.8,"votes":147652,"imdb_id":"tt3866850"},
    {"season":5,"episode":9,"global":49,"title_ru":"Танец драконов","title_en":"The Dance of Dragons","air_date":"2015-06-07","rating":9.4,"votes":68933,"imdb_id":"tt3866826"},
    {"season":5,"episode":10,"global":50,"title_ru":"Милосердие Матери","title_en":"Mother's Mercy","air_date":"2015-06-14","rating":9.2,"votes":67807,"imdb_id":"tt3866862"},
    {"season":6,"episode":1,"global":51,"title_ru":"Красная женщина","title_en":"The Red Woman","air_date":"2016-04-24","rating":8.4,"votes":59565,"imdb_id":"tt3658014"},
    {"season":6,"episode":2,"global":52,"title_ru":"Дом","title_en":"Home","air_date":"2016-05-01","rating":9.2,"votes":68707,"imdb_id":"tt4077554"},
    {"season":6,"episode":3,"global":53,"title_ru":"Клятвопреступник","title_en":"Oathbreaker","air_date":"2016-05-08","rating":8.6,"votes":54002,"imdb_id":"tt4131606"},
    {"season":6,"episode":4,"global":54,"title_ru":"Книга Неведомого","title_en":"Book of the Stranger","air_date":"2016-05-15","rating":9,"votes":58975,"imdb_id":"tt4283016"},
    {"season":6,"episode":5,"global":55,"title_ru":"Дверь","title_en":"The Door","air_date":"2016-05-22","rating":9.7,"votes":112876,"imdb_id":"tt4283028"},
    {"season":6,"episode":6,"global":56,"title_ru":"Кровь моей крови","title_en":"Blood of My Blood","air_date":"2016-05-29","rating":8.3,"votes":52949,"imdb_id":"tt4283054"},
    {"season":6,"episode":7,"global":57,"title_ru":"Сломленный человек","title_en":"The Broken Man","air_date":"2016-06-05","rating":8.5,"votes":52172,"imdb_id":"tt4283060"},
    {"season":6,"episode":8,"global":58,"title_ru":"Никто","title_en":"No One","air_date":"2016-06-12","rating":8.3,"votes":56903,"imdb_id":"tt4283074"},
    {"season":6,"episode":9,"global":59,"title_ru":"Битва бастардов","title_en":"Battle of the Bastards","air_date":"2016-06-19","rating":9.9,"votes":317530,"imdb_id":"tt4283088"},
    {"season":6,"episode":10,"global":60,"title_ru":"Ветра зимы","title_en":"The Winds of Winter","air_date":"2016-06-26","rating":9.9,"votes":235280,"imdb_id":"tt4283094"},
    {"season":7,"episode":1,"global":61,"title_ru":"Драконий Камень","title_en":"Dragonstone","air_date":"2017-07-16","rating":8.5,"votes":71045,"imdb_id":"tt5654088"},
    {"season":7,"episode":2,"global":62,"title_ru":"Бурерождённая","title_en":"Stormborn","air_date":"2017-07-23","rating":8.7,"votes":64037,"imdb_id":"tt5655178"},
    {"season":7,"episode":3,"global":63,"title_ru":"Правосудие королевы","title_en":"The Queen's Justice","air_date":"2017-07-30","rating":9.1,"votes":68025,"imdb_id":"tt5775840"},
    {"season":7,"episode":4,"global":64,"title_ru":"Трофеи войны","title_en":"The Spoils of War","air_date":"2017-08-06","rating":9.7,"votes":128972,"imdb_id":"tt5775846"},
    {"season":7,"episode":5,"global":65,"title_ru":"Восточный Дозор","title_en":"Eastwatch","air_date":"2017-08-13","rating":8.6,"votes":63767,"imdb_id":"tt5775854"},
    {"season":7,"episode":6,"global":66,"title_ru":"За Стеной","title_en":"Beyond the Wall","air_date":"2017-08-20","rating":9,"votes":90763,"imdb_id":"tt5775864"},
    {"season":7,"episode":7,"global":67,"title_ru":"Дракон и Волк","title_en":"The Dragon and the Wolf","air_date":"2017-08-27","rating":9.4,"votes":92452,"imdb_id":"tt5775874"},
    {"season":8,"episode":1,"global":68,"title_ru":"Винтерфелл","title_en":"Winterfell","air_date":"2019-04-14","rating":7.6,"votes":163059,"imdb_id":"tt5924366"},
    {"season":8,"episode":2,"global":69,"title_ru":"Рыцарь Семи Королевств","title_en":"A Knight of the Seven Kingdoms","air_date":"2019-04-21","rating":7.9,"votes":163081,"imdb_id":"tt6027908"},
    {"season":8,"episode":3,"global":70,"title_ru":"Долгая Ночь","title_en":"The Long Night","air_date":"2019-04-28","rating":7.5,"votes":259609,"imdb_id":"tt6027912"},
    {"season":8,"episode":4,"global":71,"title_ru":"Последние из Старков","title_en":"The Last of the Starks","air_date":"2019-05-05","rating":5.5,"votes":198362,"imdb_id":"tt6027914"},
    {"season":8,"episode":5,"global":72,"title_ru":"Колокола","title_en":"The Bells","air_date":"2019-05-12","rating":5.9,"votes":230625,"imdb_id":"tt6027916"},
    {"season":8,"episode":6,"global":73,"title_ru":"Железный Трон","title_en":"The Iron Throne","air_date":"2019-05-19","rating":4,"votes":310662,"imdb_id":"tt6027920"}
  ];
  const gameOfThronesRating = {
    "chartType": "heatmap",
    "csvFileName": "got-episodes-data.csv",
    "dataLocale": "ru-RU",
    "lineMissingValues": "gap",
    "csv": {
      "delimiter": ",",
      "decimal": "."
    },
    "fields": {
      "x": "episode",
      "y": "rating",
      "series": "season",
      "pointLabel": "title_ru",
      "pointSwapAxes": false
    },
    "texts": {
      "title": "Рейтинг серий «Игры престолов»",
      "subtitle": "Средние оценки пользователей IMDb",
      "legendTitle": "",
      "comment": "",
      "footerCopyright": "© dataviz.ru, 2026",
      "footerSources": "Источник: IMDb",
      "axisTitleX": "Эпизоды",
      "axisTitleY": "Сезоны"
    },
    "size": {
      "width": 640,
      "height": 640
    },
    "workspaceBg": {
      "color": "#e8e8e6",
      "opacity": 1
    },
    "docGrid": {
      "show": false,
      "color": "#c8c8c3",
      "opacity": 0.45,
      "cellSize": 10
    },
    "style": {
      "axisNumberFormat": {
        "decimal": ",",
        "separator": "auto"
      },
      "markColor": "#ef4e23",
      "backgroundColor": "#ffffff",
      "scheme": "observable10",
      "markStroke": {
        "show": true,
        "width": 5,
        "color": "#ffffff"
      },
      "strokeWidth": 2,
      "pointDiameter": 10,
      "lollipopStemWidth": 2,
      "lollipopHeadDiameter": 10,
      "areaOpacity": 0.45,
      "innerRadius": 0,
      "showLegend": true,
      "showPoints": false,
      "legend": {
        "markerShape": "circle",
        "markerFontSize": 15
      },
      "text": {
        "title": {
          "font": "'PT Sans', sans-serif",
          "size": 30,
          "color": "#000000",
          "opacity": 1,
          "weight": 700,
          "bold": true,
          "italic": false,
          "align": "left",
          "lineHeight": {
            "unit": "percent",
            "value": 100
          }
        },
        "subtitle": {
          "font": "'PT Sans', sans-serif",
          "size": 18,
          "color": "#000000",
          "opacity": 1,
          "weight": 400,
          "bold": false,
          "italic": false,
          "align": "left",
          "lineHeight": {
            "unit": "px",
            "value": 20
          }
        },
        "axisTitleX": {
          "font": "'PT Sans', sans-serif",
          "size": 15,
          "color": "#000000",
          "opacity": 1,
          "weight": 400,
          "bold": false,
          "italic": false,
          "align": "left",
          "lineHeight": {
            "unit": "percent",
            "value": 120
          }
        },
        "axisTitleY": {
          "font": "'PT Sans', sans-serif",
          "size": 15,
          "color": "#000000",
          "opacity": 1,
          "weight": 400,
          "bold": false,
          "italic": false,
          "align": "left",
          "lineHeight": {
            "unit": "percent",
            "value": 120
          }
        },
        "axisLabelX": {
          "font": "'PT Sans', sans-serif",
          "size": 12,
          "color": "#000000",
          "opacity": 1,
          "weight": 400,
          "bold": false,
          "italic": false,
          "align": "left",
          "lineHeight": {
            "unit": "percent",
            "value": 120
          }
        },
        "axisLabelY": {
          "font": "'PT Sans', sans-serif",
          "size": 12,
          "color": "#000000",
          "opacity": 1,
          "weight": 400,
          "bold": false,
          "italic": false,
          "align": "left",
          "lineHeight": {
            "unit": "percent",
            "value": 120
          }
        },
        "referenceLabelX": {
          "font": "'PT Sans', sans-serif",
          "size": 12,
          "color": "#000000",
          "opacity": 1,
          "weight": 400,
          "bold": false,
          "italic": false,
          "align": "left",
          "lineHeight": {
            "unit": "percent",
            "value": 120
          }
        },
        "referenceLabelY": {
          "font": "'PT Sans', sans-serif",
          "size": 12,
          "color": "#000000",
          "opacity": 1,
          "weight": 400,
          "bold": false,
          "italic": false,
          "align": "left",
          "lineHeight": {
            "unit": "percent",
            "value": 120
          }
        },
        "legendTitle": {
          "font": "'PT Sans', sans-serif",
          "size": 12,
          "color": "#000000",
          "opacity": 1,
          "weight": 400,
          "bold": false,
          "italic": false,
          "align": "left",
          "lineHeight": {
            "unit": "percent",
            "value": 120
          }
        },
        "legendLabel": {
          "font": "'PT Sans', sans-serif",
          "size": 15,
          "color": "#000000",
          "opacity": 1,
          "weight": 400,
          "bold": false,
          "italic": false,
          "align": "left",
          "lineHeight": {
            "unit": "percent",
            "value": 120
          }
        },
        "comment": {
          "font": "'PT Sans', sans-serif",
          "size": 15,
          "color": "#000000",
          "opacity": 1,
          "weight": 400,
          "bold": false,
          "italic": true,
          "align": "left",
          "lineHeight": {
            "unit": "percent",
            "value": 120
          }
        },
        "footer": {
          "font": "'PT Sans', sans-serif",
          "size": 15,
          "color": "#000000",
          "opacity": 1,
          "weight": 400,
          "bold": false,
          "italic": false,
          "align": "left",
          "lineHeight": {
            "unit": "px",
            "value": 20
          }
        },
        "valueLabel": {
          "font": "'PT Sans', sans-serif",
          "size": 15,
          "color": "#000000",
          "opacity": 1,
          "weight": 400,
          "bold": false,
          "italic": false,
          "align": "left",
          "lineHeight": {
            "unit": "percent",
            "value": 120
          }
        },
        "pointLabelName": {
          "font": "'PT Sans', sans-serif",
          "size": 15,
          "color": "#000000",
          "opacity": 1,
          "weight": 700,
          "bold": true,
          "italic": false,
          "align": "left",
          "lineHeight": {
            "unit": "percent",
            "value": 120
          }
        },
        "pointLabelSeries": {
          "font": "'PT Sans', sans-serif",
          "size": 15,
          "color": "#000000",
          "opacity": 1,
          "weight": 400,
          "bold": false,
          "italic": false,
          "align": "left",
          "lineHeight": {
            "unit": "percent",
            "value": 120
          }
        },
        "pointLabelX": {
          "font": "'PT Sans', sans-serif",
          "size": 15,
          "color": "#000000",
          "opacity": 1,
          "weight": 400,
          "bold": false,
          "italic": false,
          "align": "left",
          "lineHeight": {
            "unit": "percent",
            "value": 120
          }
        },
        "pointLabelY": {
          "font": "'PT Sans', sans-serif",
          "size": 15,
          "color": "#000000",
          "opacity": 1,
          "weight": 400,
          "bold": false,
          "italic": false,
          "align": "left",
          "lineHeight": {
            "unit": "percent",
            "value": 120
          }
        },
        "endName": {
          "font": "'PT Sans', sans-serif",
          "size": 15,
          "color": "#000000",
          "opacity": 1,
          "weight": 700,
          "bold": true,
          "italic": false,
          "align": "left",
          "lineHeight": {
            "unit": "percent",
            "value": 120
          }
        },
        "endValue": {
          "font": "'PT Sans', sans-serif",
          "size": 15,
          "color": "#000000",
          "opacity": 1,
          "weight": 400,
          "bold": false,
          "italic": false,
          "align": "left",
          "lineHeight": {
            "unit": "percent",
            "value": 120
          }
        }
      },
      "markOpacity": 1,
      "bgOpacity": 1,
      "legendMarkerSize": 11,
      "barGap": {
        "mode": "gap",
        "unit": "percent",
        "value": 60,
        "fixedWidth": 24
      },
      "colorMode": "scheme",
      "seriesColors": {},
      "seriesOpacity": {},
      "heatmap": {
        "colorMode": "custom",
        "scheme": "redyellowgreen",
        "legendGradientLength": 200,
        "legendTitleShow": true,
        "stops": [
          {
            "value": 5,
            "color": "#000000"
          },
          {
            "value": 7.5,
            "color": "#0C6A9D"
          },
          {
            "value": 10,
            "color": "#A4D912"
          }
        ]
      },
      "valueLabels": {
        "show": false,
        "position": "top_out",
        "offsetX": 0,
        "offsetY": 0,
        "marker": false,
        "markerSize": 6,
        "markerStroke": false,
        "markerStrokeColor": "#ffffff",
        "markerStrokeWidth": 1,
        "markerStrokeOpacity": 1,
        "point": {
          "showName": true,
          "showSeries": true,
          "showX": true,
          "showY": true,
          "valuesOnly": false
        },
        "numberFormat": {
          "decimal": ",",
          "separator": "auto",
          "grouping": true,
          "preset": "auto",
          "custom": "",
          "prefix": "",
          "suffix": ""
        }
      },
      "pointProjections": {
        "x": {
          "show": false,
          "color": "#ef4e23",
          "width": 1,
          "opacity": 0.85
        },
        "y": {
          "show": false,
          "color": "#ef4e23",
          "width": 1,
          "opacity": 0.85
        }
      },
      "endMarkers": {
        "showName": true,
        "showValue": true,
        "name": {
          "dx": 6,
          "dy": -7
        },
        "value": {
          "dx": 6,
          "dy": 7,
          "numberFormat": {
            "preset": "auto",
            "custom": "",
            "prefix": "",
            "suffix": ""
          }
        },
        "left": {
          "label": false,
          "marker": false,
          "markerSize": 10,
          "markerStroke": false,
          "markerStrokeColor": "#ffffff",
          "markerStrokeWidth": 1,
          "markerStrokeOpacity": 1,
          "labelOverrides": []
        },
        "right": {
          "label": false,
          "marker": false,
          "markerSize": 10,
          "markerStroke": false,
          "markerStrokeColor": "#ffffff",
          "markerStrokeWidth": 1,
          "markerStrokeOpacity": 1,
          "labelOverrides": []
        }
      },
      "axes": {
        "x": {
          "position": "top",
          "title": {
            "show": true,
            "gap": 9,
            "align": "center"
          },
          "line": {
            "show": false,
            "color": "#000000",
            "width": 1,
            "opacity": 1
          },
          "ticks": {
            "show": false,
            "width": 1,
            "length": 5,
            "step": null
          },
          "labels": {
            "show": true,
            "padding": 5,
            "skip": 0,
            "divisions": 5,
            "anchor": "last",
            "numericStep": null,
            "numericTicks": "",
            "timeTicks": "",
            "angle": 0,
            "timeFormat": "auto",
            "customTimeFormat": "",
            "numberFormat": {
              "preset": "auto",
              "custom": "",
              "prefix": "",
              "suffix": ""
            }
          },
          "referenceLines": {
            "min": false,
            "max": false,
            "mean": false,
            "median": false,
            "zero": false,
            "opacity": 0.55,
            "showLabels": true,
            "labelPosition": "rightTop",
            "custom": []
          },
          "grid": {
            "show": true,
            "color": "#000000",
            "width": 1,
            "opacity": 0.1
          },
          "range": {
            "min": null,
            "max": null,
            "start": "",
            "end": ""
          }
        },
        "y": {
          "position": "left",
          "title": {
            "show": true,
            "gap": 9
          },
          "line": {
            "show": false,
            "color": "#000000",
            "width": 1,
            "opacity": 1
          },
          "ticks": {
            "show": false,
            "width": 1,
            "length": 5,
            "step": null
          },
          "labels": {
            "show": true,
            "padding": 5,
            "skip": 0,
            "divisions": 5,
            "anchor": "last",
            "numericStep": null,
            "numericTicks": "",
            "timeTicks": "",
            "angle": 0,
            "timeFormat": "auto",
            "customTimeFormat": "",
            "numberFormat": {
              "preset": "auto",
              "custom": "",
              "prefix": "",
              "suffix": ""
            }
          },
          "referenceLines": {
            "min": false,
            "max": false,
            "mean": false,
            "median": false,
            "zero": false,
            "opacity": 0.55,
            "showLabels": true,
            "labelPosition": "rightTop",
            "custom": []
          },
          "grid": {
            "show": true,
            "color": "#000000",
            "width": 1,
            "opacity": 0.1
          },
          "range": {
            "min": null,
            "max": null,
            "start": "",
            "end": ""
          }
        }
      },
      "plotArea": {
        "fillEnabled": false,
        "fillColor": "#f6f6f5",
        "fillOpacity": 1,
        "borderEnabled": false,
        "borderColor": "#000000",
        "borderOpacity": 0.1,
        "borderWidth": 1
      },
      "padding": {
        "chart": {
          "top": 24,
          "right": 30,
          "bottom": 19,
          "left": 30
        },
        "plot": {
          "top": 0,
          "right": 0,
          "bottom": 0,
          "left": 0
        },
        "title": {
          "top": 0,
          "between": 10,
          "bottom": 27
        },
        "legend": {
          "top": 5,
          "titleGap": 10,
          "bottom": 15
        },
        "comment": {
          "top": 15,
          "bottom": 0
        },
        "footer": {
          "top": 11,
          "bottom": 7
        }
      }
    }
  };
  const gameOfThronesHeatmapStyle = {
    ...gameOfThronesRating.style,
    markStroke: { ...gameOfThronesRating.style.markStroke, show: false, width: 0 },
    heatmap: { ...gameOfThronesRating.style.heatmap, cellGap: 5 }
  };
  const gameOfThronesEnglish = {
    "title": "Game of Thrones episode ratings",
    "subtitle": "Average IMDb user ratings",
    "legendTitle": "",
    "comment": "",
    "footerCopyright": "© dataviz.ru, 2026",
    "footerSources": "Source: IMDb",
    "axisTitleX": "Episodes",
    "axisTitleY": "Seasons"
  };
  function bubbleExample(){
    const terms = {
      "Магазин": "Store", "Посетители": "Visitors", "Заказы": "Orders",
      "Выручка, тыс. ₽": "Revenue, thousand ₽", "Регион": "Region", "Север": "North", "Юг": "South"
    };
    const rows = [
      ["A", "Север", 135, 14, 25], ["B", "Юг", 245, 42, 100],
      ["C", "Север", 280, 28, 60], ["D", "Юг", 335, 54, 160],
      ["E", "Север", 410, 62, 225], ["F", "Юг", 438, 46, 125],
      ["G", "Север", 510, 86, 400], ["H", "Юг", 565, 68, 280]
    ];
    function example(en){
      const [pointLabel, x, y, size, series] = en ? Object.values(terms) : Object.keys(terms);
      return {
        name: en ? "Store revenue" : "Выручка магазинов",
        state: {
          chartType: "bubble", dataLocale: en ? "en-US" : "ru-RU",
          fields: { x, y, size, series, pointLabel },
          csvValues: rows.map(([name, region, visitors, orders, revenue]) => ({
            [pointLabel]: name, [x]: visitors, [y]: orders, [size]: revenue,
            [series]: en ? terms[region] : region
          })),
          texts: {
            title: en ? "Orders and revenue by store" : "Заказы и выручка магазинов",
            subtitle: en ? "Each circle represents one store." : "Каждый круг обозначает один магазин.",
            axisTitleX: x, axisTitleY: y, legendTitle: series,
            footerSources: en ? "Source: sample data" : "Источник: тестовые данные"
          },
          style: { text: {}, axes: {}, markOpacity: 0.8, bubble: { maxDiameter: 52 } }
        }
      };
    }
    return { showInMenu: false, terms, ru: example(false), en: example(true) };
  }
  function comparisonExample(points){
    const terms = {
      "Отдел": "Department", "Серия": "Series", "Значение": "Value", "План": "Target", "Факт": "Actual",
      "Техника": "Electronics", "Одежда": "Clothing", "Спорт": "Sports",
      "Мебель": "Furniture", "Книги": "Books", "Игрушки": "Toys"
    };
    function example(en){
      const tr = name => en ? terms[name] : name;
      const x = tr("Отдел"), y = tr("Значение"), series = tr("Серия");
      const pairFirst = tr("План"), pairSecond = tr("Факт");
      const csvValues = [
        ["Техника", 86, 102], ["Одежда", 90, 75], ["Спорт", 64, 81],
        ["Мебель", 78, 60], ["Книги", 42, 42], ["Игрушки", 56, 38]
      ].flatMap(([category, target, actual]) => [
        { [x]: tr(category), [series]: pairFirst, [y]: target },
        { [x]: tr(category), [series]: pairSecond, [y]: actual }
      ]);
      const name = points ? (en ? "Sales (dumbbell chart)" : "Продажи (гантельная диаграмма)")
        : (en ? "Sales (bullet chart)" : "Продажи (брусковая диаграмма с наложением)");
      return { name, state: {
        csvValues, chartType: points ? "dumbbellH" : "bulletH", dataLocale: en ? "en-US" : "ru-RU",
        fields: { x, y, series, pairMode: "series", pairFirst, pairSecond },
        texts: {
          title: en ? "Sales by department" : "Продажи по отделам",
          subtitle: en ? "Monthly sales, thousands of rubles" : "За месяц, тыс. руб.",
          axisTitleX: "", axisTitleY: "", footerSources: en ? "Sample data" : "Условные данные"
        },
        style: {
          text: {}, axes: { x: { labels: { show: true } } }, colorMode: "custom",
          seriesColors: { [pairFirst]: "#287ba4", [pairSecond]: "#d85922" },
          dumbbell: { first: { diameter: 16 }, second: { diameter: 11 } }
        }
      } };
    }
    return { showInMenu: false, terms, ru: example(false), en: example(true) };
  }
  function histogramExample(){
    const terms = { "Заказ": "Order", "Время доставки, мин": "Delivery time, min", "Число наблюдений": "Observations" };
    const minutes = [21, 43, 26, 13, 30, 25, 32, 19, 51, 24, 36, 38, 29, 47, 42,
      22, 38, 10, 29, 32, 40, 35, 18, 30, 31, 26, 44, 37, 45, 28, 12, 21, 49, 55, 60, 33];
    function example(en){
      const [x, y, axisTitleY] = en ? Object.values(terms) : Object.keys(terms);
      return {
        name: en ? "Delivery time (histogram)" : "Время доставки (гистограмма)",
        state: {
          chartType: "histogram", dataLocale: en ? "en-US" : "ru-RU",
          fields: { x, y, histogram: y, series: "" },
          histogram: { mode: "count", count: 10, width: 5 },
          csvValues: minutes.map((value, i) => ({ [x]: "#" + (i + 1), [y]: value })),
          texts: {
            title: en ? "How long did delivery take?" : "Сколько времени заняла доставка?",
            subtitle: en ? "Delivery times for 36 orders, in minutes" : "Время доставки 36 заказов в минутах",
            axisTitleX: y, axisTitleY, footerSources: en ? "Source: sample data" : "Источник: тестовые данные"
          },
          style: { text: {}, axes: { x: { labels: { show: true } }, y: { labels: { show: true } } },
            valueLabels: { show: false } }
        }
      };
    }
    return { showInMenu: false, terms, ru: example(false), en: example(true) };
  }
  globalThis.VizdataExampleProjects = {
  starWars2: example({
    names: {"ru":"Звёздные войны 2","en":"Star Wars 2"},
    state: {
      "chartType": "barSimple",
      "csvFileName": "",
      "dataLocale": "ru-RU",
      "lineMissingValues": "gap",
      "csv": {
        "delimiter": ",",
        "decimal": "."
      },
      "fields": {
        "x": "Episode",
        "y": "Rating",
        "series": "",
        "pointLabel": "Episode",
        "pointSwapAxes": false
      },
      "texts": {
        "title": "Рейтинги фильмов «Звёздных войн»",
        "subtitle": "Средние оценки пользователей IMDb для эпизодов I–IX",
        "legendTitle": "",
        "comment": "Фильмы выходили в другом порядке.",
        "footerCopyright": "© dataviz.ru, 2026",
        "footerSources": "Источник: IMDb",
        "axisTitleX": "Номер эпизода",
        "axisTitleY": "Рейтинг IMDb"
      },
      "size": {
        "width": 640,
        "height": 640
      },
      "workspaceBg": {
        "color": "#e8e8e6",
        "opacity": 1
      },
      "docGrid": {
        "show": false,
        "color": "#c8c8c3",
        "opacity": 0.45,
        "cellSize": 10
      },
      "style": {
        "axisNumberFormat": {
          "decimal": ",",
          "separator": "auto"
        },
        "markColor": "#000000",
        "backgroundColor": "#ffffff",
        "scheme": "greys",
        "markStroke": {
          "show": false,
          "width": 1,
          "color": "#000000"
        },
        "strokeWidth": 2,
        "pointDiameter": 10,
        "lollipopStemWidth": 2,
        "lollipopHeadDiameter": 10,
        "areaOpacity": 0.45,
        "innerRadius": 0,
        "showLegend": true,
        "showPoints": false,
        "legend": {
          "markerShape": "circle",
          "markerFontSize": 15
        },
        "text": {
          "title": {
            "font": "'Golos Text', sans-serif",
            "size": 30,
            "color": "#000000",
            "opacity": 1,
            "weight": 700,
            "bold": true,
            "italic": false,
            "align": "left",
            "lineHeight": {
              "unit": "percent",
              "value": 100
            }
          },
          "subtitle": {
            "font": "'Golos Text', sans-serif",
            "size": 18,
            "color": "#000000",
            "opacity": 1,
            "weight": 400,
            "bold": false,
            "italic": false,
            "align": "left",
            "lineHeight": {
              "unit": "px",
              "value": 20
            }
          },
          "axisTitleX": {
            "font": "'Golos Text', sans-serif",
            "size": 15,
            "color": "#000000",
            "opacity": 1,
            "weight": 400,
            "bold": false,
            "italic": false,
            "align": "left",
            "lineHeight": {
              "unit": "percent",
              "value": 120
            }
          },
          "axisTitleY": {
            "font": "'Golos Text', sans-serif",
            "size": 15,
            "color": "#000000",
            "opacity": 1,
            "weight": 400,
            "bold": false,
            "italic": false,
            "align": "left",
            "lineHeight": {
              "unit": "percent",
              "value": 120
            }
          },
          "axisLabelX": {
            "font": "'Golos Text', sans-serif",
            "size": 12,
            "color": "#000000",
            "opacity": 1,
            "weight": 400,
            "bold": false,
            "italic": false,
            "align": "left",
            "lineHeight": {
              "unit": "percent",
              "value": 120
            }
          },
          "axisLabelY": {
            "font": "'Golos Text', sans-serif",
            "size": 12,
            "color": "#000000",
            "opacity": 1,
            "weight": 400,
            "bold": false,
            "italic": false,
            "align": "left",
            "lineHeight": {
              "unit": "percent",
              "value": 120
            }
          },
          "referenceLabelX": {
            "font": "'Golos Text', sans-serif",
            "size": 12,
            "color": "#000000",
            "opacity": 1,
            "weight": 400,
            "bold": false,
            "italic": false,
            "align": "left",
            "lineHeight": {
              "unit": "percent",
              "value": 120
            }
          },
          "referenceLabelY": {
            "font": "'Golos Text', sans-serif",
            "size": 12,
            "color": "#000000",
            "opacity": 1,
            "weight": 400,
            "bold": false,
            "italic": false,
            "align": "left",
            "lineHeight": {
              "unit": "percent",
              "value": 120
            }
          },
          "legendTitle": {
            "font": "'Golos Text', sans-serif",
            "size": 12,
            "color": "#000000",
            "opacity": 1,
            "weight": 400,
            "bold": false,
            "italic": false,
            "align": "left",
            "lineHeight": {
              "unit": "percent",
              "value": 120
            }
          },
          "legendLabel": {
            "font": "'Golos Text', sans-serif",
            "size": 15,
            "color": "#000000",
            "opacity": 1,
            "weight": 400,
            "bold": false,
            "italic": false,
            "align": "left",
            "lineHeight": {
              "unit": "percent",
              "value": 120
            }
          },
          "comment": {
            "font": "'Golos Text', sans-serif",
            "size": 15,
            "color": "#000000",
            "opacity": 1,
            "weight": 400,
            "bold": false,
            "italic": true,
            "align": "left",
            "lineHeight": {
              "unit": "percent",
              "value": 120
            }
          },
          "footer": {
            "font": "'Golos Text', sans-serif",
            "size": 15,
            "color": "#000000",
            "opacity": 1,
            "weight": 400,
            "bold": false,
            "italic": false,
            "align": "left",
            "lineHeight": {
              "unit": "px",
              "value": 20
            }
          },
          "valueLabel": {
            "font": "'Golos Text', sans-serif",
            "size": 15,
            "color": "#ffffff",
            "opacity": 1,
            "weight": 400,
            "bold": false,
            "italic": false,
            "align": "left",
            "lineHeight": {
              "unit": "percent",
              "value": 120
            }
          },
          "pointLabelName": {
            "font": "'Golos Text', sans-serif",
            "size": 15,
            "color": "#000000",
            "opacity": 1,
            "weight": 700,
            "bold": true,
            "italic": false,
            "align": "left",
            "lineHeight": {
              "unit": "percent",
              "value": 120
            }
          },
          "pointLabelSeries": {
            "font": "'Golos Text', sans-serif",
            "size": 15,
            "color": "#000000",
            "opacity": 1,
            "weight": 400,
            "bold": false,
            "italic": false,
            "align": "left",
            "lineHeight": {
              "unit": "percent",
              "value": 120
            }
          },
          "pointLabelX": {
            "font": "'Golos Text', sans-serif",
            "size": 15,
            "color": "#000000",
            "opacity": 1,
            "weight": 400,
            "bold": false,
            "italic": false,
            "align": "left",
            "lineHeight": {
              "unit": "percent",
              "value": 120
            }
          },
          "pointLabelY": {
            "font": "'Golos Text', sans-serif",
            "size": 15,
            "color": "#000000",
            "opacity": 1,
            "weight": 400,
            "bold": false,
            "italic": false,
            "align": "left",
            "lineHeight": {
              "unit": "percent",
              "value": 120
            }
          },
          "endName": {
            "font": "'Golos Text', sans-serif",
            "size": 15,
            "color": "#000000",
            "opacity": 1,
            "weight": 700,
            "bold": true,
            "italic": false,
            "align": "left",
            "lineHeight": {
              "unit": "percent",
              "value": 120
            }
          },
          "endValue": {
            "font": "'Golos Text', sans-serif",
            "size": 15,
            "color": "#000000",
            "opacity": 1,
            "weight": 400,
            "bold": false,
            "italic": false,
            "align": "left",
            "lineHeight": {
              "unit": "percent",
              "value": 120
            }
          }
        },
        "markOpacity": 1,
        "bgOpacity": 1,
        "legendMarkerSize": 11,
        "barGap": {
          "mode": "gap",
          "unit": "pixels",
          "value": 2,
          "fixedWidth": 24
        },
        "colorMode": "scheme",
        "seriesColors": {},
        "seriesOpacity": {},
        "heatmap": {
          "colorMode": "scheme",
          "scheme": "greys",
          "legendGradientLength": 200,
          "legendTitleShow": true,
          "stops": [
            {
              "value": 0,
              "color": "#440154"
            },
            {
              "value": 50,
              "color": "#21908c"
            },
            {
              "value": 100,
              "color": "#fde725"
            }
          ]
        },
        "valueLabels": {
          "show": true,
          "position": "base_in",
          "offsetX": 0,
          "offsetY": 0,
          "marker": false,
          "markerSize": 6,
          "markerStroke": false,
          "markerStrokeColor": "#ffffff",
          "markerStrokeWidth": 1,
          "markerStrokeOpacity": 1,
          "point": {
            "showName": true,
            "showSeries": true,
            "showX": true,
            "showY": true,
            "valuesOnly": false
          },
          "numberFormat": {
            "decimal": ",",
            "separator": "auto",
            "grouping": true,
            "preset": "auto",
            "custom": "",
            "prefix": "",
            "suffix": ""
          }
        },
        "pointProjections": {
          "x": {
            "show": false,
            "color": "#ef4e23",
            "width": 1,
            "opacity": 0.85
          },
          "y": {
            "show": false,
            "color": "#ef4e23",
            "width": 1,
            "opacity": 0.85
          }
        },
        "endMarkers": {
          "showName": true,
          "showValue": true,
          "name": {
            "dx": 6,
            "dy": -7
          },
          "value": {
            "dx": 6,
            "dy": 7,
            "numberFormat": {
              "preset": "auto",
              "custom": "",
              "prefix": "",
              "suffix": ""
            }
          },
          "left": {
            "label": false,
            "marker": false,
            "markerSize": 10,
            "markerStroke": false,
            "markerStrokeColor": "#ffffff",
            "markerStrokeWidth": 1,
            "markerStrokeOpacity": 1,
            "labelOverrides": []
          },
          "right": {
            "label": false,
            "marker": false,
            "markerSize": 10,
            "markerStroke": false,
            "markerStrokeColor": "#ffffff",
            "markerStrokeWidth": 1,
            "markerStrokeOpacity": 1,
            "labelOverrides": []
          }
        },
        "axes": {
          "x": {
            "position": "bottom",
            "title": {
              "show": false,
              "gap": 9,
              "align": "center"
            },
            "line": {
              "show": true,
              "color": "#000000",
              "width": 1,
              "opacity": 1
            },
            "ticks": {
              "show": false,
              "width": 1,
              "length": 5,
              "step": null
            },
            "labels": {
              "show": true,
              "padding": 5,
              "skip": 0,
              "divisions": 5,
              "anchor": "last",
              "numericStep": null,
              "numericTicks": "",
              "timeTicks": "",
              "angle": 0,
              "timeFormat": "auto",
              "customTimeFormat": "",
              "numberFormat": {
                "preset": "auto",
                "custom": "",
                "prefix": "",
                "suffix": ""
              }
            },
            "referenceLines": {
              "min": false,
              "max": false,
              "mean": false,
              "median": false,
              "zero": false,
              "opacity": 0.55,
              "showLabels": true,
              "labelPosition": "rightTop",
              "custom": []
            },
            "grid": {
              "show": false,
              "color": "#000000",
              "width": 1,
              "opacity": 0.1
            },
            "range": {
              "min": null,
              "max": null,
              "start": "",
              "end": ""
            }
          },
          "y": {
            "position": "left",
            "title": {
              "show": false,
              "gap": 9
            },
            "line": {
              "show": false,
              "color": "#000000",
              "width": 1,
              "opacity": 1
            },
            "ticks": {
              "show": false,
              "width": 1,
              "length": 5,
              "step": null
            },
            "labels": {
              "show": false,
              "padding": 5,
              "skip": 0,
              "divisions": 5,
              "anchor": "last",
              "numericStep": null,
              "numericTicks": "",
              "timeTicks": "",
              "angle": 0,
              "timeFormat": "auto",
              "customTimeFormat": "",
              "numberFormat": {
                "preset": "auto",
                "custom": "",
                "prefix": "",
                "suffix": ""
              }
            },
            "referenceLines": {
              "min": false,
              "max": false,
              "mean": false,
              "median": false,
              "zero": false,
              "opacity": 0.55,
              "showLabels": true,
              "labelPosition": "rightTop",
              "custom": []
            },
            "grid": {
              "show": false,
              "color": "#000000",
              "width": 1,
              "opacity": 0.1
            },
            "range": {
              "min": null,
              "max": null,
              "start": "",
              "end": ""
            }
          }
        },
        "plotArea": {
          "fillEnabled": false,
          "fillColor": "#f6f6f5",
          "fillOpacity": 1,
          "borderEnabled": false,
          "borderColor": "#000000",
          "borderOpacity": 0.1,
          "borderWidth": 1
        },
        "padding": {
          "chart": {
            "top": 24,
            "right": 30,
            "bottom": 19,
            "left": 30
          },
          "plot": {
            "top": 0,
            "right": 0,
            "bottom": 0,
            "left": 0
          },
          "title": {
            "top": 0,
            "between": 10,
            "bottom": 27
          },
          "legend": {
            "top": 5,
            "titleGap": 10,
            "bottom": 15
          },
          "comment": {
            "top": 15,
            "bottom": 0
          },
          "footer": {
            "top": 11,
            "bottom": 7
          }
        }
      }
    },
    rows: starWars.csvValues,
    englishTexts: {
      ...starWars.texts,
      subtitle: "Average IMDb user ratings for Episodes I–IX"
    },
    terms: {}
  }),
  starWars3: example({
    names: {"ru":"Звёздные войны 3","en":"Star Wars 3"},
    state: {
      "chartType": "line",
      "csvFileName": "",
      "dataLocale": "ru-RU",
      "lineMissingValues": "gap",
      "csv": {
        "delimiter": ",",
        "decimal": "."
      },
      "fields": {
        "x": "Release Date",
        "y": "Rating",
        "series": "Type",
        "pointLabel": "Episode",
        "pointSwapAxes": false
      },
      "texts": {
        "title": "Рейтинги фильмов «Звёздных войн»",
        "subtitle": "Средние оценки пользователей IMDb по году выхода",
        "legendTitle": "",
        "comment": "",
        "footerCopyright": "© dataviz.ru, 2026",
        "footerSources": "Источник: IMDb",
        "axisTitleX": "Дата выхода",
        "axisTitleY": "Рейтинг IMDb"
      },
      "size": {
        "width": 640,
        "height": 640
      },
      "workspaceBg": {
        "color": "#e8e8e6",
        "opacity": 1
      },
      "docGrid": {
        "show": false,
        "color": "#c8c8c3",
        "opacity": 0.45,
        "cellSize": 10
      },
      "style": {
        "axisNumberFormat": {
          "decimal": ",",
          "separator": "auto"
        },
        "markColor": "#ef4e23",
        "backgroundColor": "#ffffff",
        "scheme": "observable10",
        "markStroke": {
          "show": false,
          "width": 1,
          "color": "#000000"
        },
        "strokeWidth": 1.5,
        "pointDiameter": 10,
        "lollipopStemWidth": 2,
        "lollipopHeadDiameter": 10,
        "areaOpacity": 0.45,
        "innerRadius": 0,
        "showLegend": false,
        "showPoints": false,
        "legend": {
          "markerShape": "circle",
          "markerFontSize": 15
        },
        "text": {
          "title": {
            "font": "'PT Sans', sans-serif",
            "size": 30,
            "color": "#000000",
            "opacity": 1,
            "weight": 700,
            "bold": true,
            "italic": false,
            "align": "left",
            "lineHeight": {
              "unit": "percent",
              "value": 100
            }
          },
          "subtitle": {
            "font": "'PT Sans', sans-serif",
            "size": 18,
            "color": "#000000",
            "opacity": 1,
            "weight": 400,
            "bold": false,
            "italic": false,
            "align": "left",
            "lineHeight": {
              "unit": "px",
              "value": 20
            }
          },
          "axisTitleX": {
            "font": "'PT Sans', sans-serif",
            "size": 15,
            "color": "#000000",
            "opacity": 1,
            "weight": 400,
            "bold": false,
            "italic": false,
            "align": "left",
            "lineHeight": {
              "unit": "percent",
              "value": 120
            }
          },
          "axisTitleY": {
            "font": "'PT Sans', sans-serif",
            "size": 15,
            "color": "#000000",
            "opacity": 1,
            "weight": 400,
            "bold": false,
            "italic": false,
            "align": "left",
            "lineHeight": {
              "unit": "percent",
              "value": 120
            }
          },
          "axisLabelX": {
            "font": "'PT Sans', sans-serif",
            "size": 12,
            "color": "#000000",
            "opacity": 1,
            "weight": 400,
            "bold": false,
            "italic": false,
            "align": "left",
            "lineHeight": {
              "unit": "percent",
              "value": 120
            }
          },
          "axisLabelY": {
            "font": "'PT Sans', sans-serif",
            "size": 12,
            "color": "#000000",
            "opacity": 1,
            "weight": 400,
            "bold": false,
            "italic": false,
            "align": "left",
            "lineHeight": {
              "unit": "percent",
              "value": 120
            }
          },
          "referenceLabelX": {
            "font": "'PT Sans', sans-serif",
            "size": 12,
            "color": "#000000",
            "opacity": 1,
            "weight": 400,
            "bold": false,
            "italic": false,
            "align": "left",
            "lineHeight": {
              "unit": "percent",
              "value": 120
            }
          },
          "referenceLabelY": {
            "font": "'PT Sans', sans-serif",
            "size": 12,
            "color": "#000000",
            "opacity": 1,
            "weight": 400,
            "bold": false,
            "italic": false,
            "align": "left",
            "lineHeight": {
              "unit": "percent",
              "value": 120
            }
          },
          "legendTitle": {
            "font": "'PT Sans', sans-serif",
            "size": 12,
            "color": "#000000",
            "opacity": 1,
            "weight": 400,
            "bold": false,
            "italic": false,
            "align": "left",
            "lineHeight": {
              "unit": "percent",
              "value": 120
            }
          },
          "legendLabel": {
            "font": "'PT Sans', sans-serif",
            "size": 15,
            "color": "#000000",
            "opacity": 1,
            "weight": 400,
            "bold": false,
            "italic": false,
            "align": "left",
            "lineHeight": {
              "unit": "percent",
              "value": 120
            }
          },
          "comment": {
            "font": "'PT Sans', sans-serif",
            "size": 15,
            "color": "#000000",
            "opacity": 1,
            "weight": 400,
            "bold": false,
            "italic": true,
            "align": "left",
            "lineHeight": {
              "unit": "percent",
              "value": 120
            }
          },
          "footer": {
            "font": "'PT Sans', sans-serif",
            "size": 15,
            "color": "#000000",
            "opacity": 1,
            "weight": 400,
            "bold": false,
            "italic": false,
            "align": "left",
            "lineHeight": {
              "unit": "px",
              "value": 20
            }
          },
          "valueLabel": {
            "font": "'PT Sans', sans-serif",
            "size": 15,
            "color": "#000000",
            "opacity": 1,
            "weight": 400,
            "bold": false,
            "italic": false,
            "align": "left",
            "lineHeight": {
              "unit": "percent",
              "value": 120
            }
          },
          "pointLabelName": {
            "font": "'PT Sans', sans-serif",
            "size": 15,
            "color": "#000000",
            "opacity": 1,
            "weight": 700,
            "bold": true,
            "italic": false,
            "align": "left",
            "lineHeight": {
              "unit": "percent",
              "value": 120
            }
          },
          "pointLabelSeries": {
            "font": "'PT Sans', sans-serif",
            "size": 15,
            "color": "#000000",
            "opacity": 1,
            "weight": 400,
            "bold": false,
            "italic": false,
            "align": "left",
            "lineHeight": {
              "unit": "percent",
              "value": 120
            }
          },
          "pointLabelX": {
            "font": "'PT Sans', sans-serif",
            "size": 15,
            "color": "#000000",
            "opacity": 1,
            "weight": 400,
            "bold": false,
            "italic": false,
            "align": "left",
            "lineHeight": {
              "unit": "percent",
              "value": 120
            }
          },
          "pointLabelY": {
            "font": "'PT Sans', sans-serif",
            "size": 15,
            "color": "#000000",
            "opacity": 1,
            "weight": 400,
            "bold": false,
            "italic": false,
            "align": "left",
            "lineHeight": {
              "unit": "percent",
              "value": 120
            }
          },
          "endName": {
            "font": "'PT Sans', sans-serif",
            "size": 15,
            "color": "#000000",
            "opacity": 1,
            "weight": 700,
            "bold": true,
            "italic": false,
            "align": "left",
            "lineHeight": {
              "unit": "percent",
              "value": 120
            }
          },
          "endValue": {
            "font": "'PT Sans', sans-serif",
            "size": 15,
            "color": "#000000",
            "opacity": 1,
            "weight": 400,
            "bold": false,
            "italic": false,
            "align": "left",
            "lineHeight": {
              "unit": "percent",
              "value": 120
            }
          }
        },
        "markOpacity": 1,
        "bgOpacity": 1,
        "legendMarkerSize": 11,
        "barGap": {
          "mode": "gap",
          "unit": "percent",
          "value": 60,
          "fixedWidth": 24
        },
        "colorMode": "scheme",
        "seriesColors": {},
        "seriesOpacity": {},
        "heatmap": {
          "colorMode": "scheme",
          "scheme": "viridis",
          "legendGradientLength": 200,
          "legendTitleShow": true,
          "stops": [
            {
              "value": 0,
              "color": "#440154"
            },
            {
              "value": 50,
              "color": "#21908c"
            },
            {
              "value": 100,
              "color": "#fde725"
            }
          ]
        },
        "valueLabels": {
          "show": false,
          "position": "top_out",
          "offsetX": 0,
          "offsetY": 0,
          "marker": true,
          "markerSize": 10,
          "markerStroke": false,
          "markerStrokeColor": "#ffffff",
          "markerStrokeWidth": 1,
          "markerStrokeOpacity": 1,
          "point": {
            "showName": true,
            "showSeries": true,
            "showX": true,
            "showY": true,
            "valuesOnly": false
          },
          "numberFormat": {
            "decimal": ",",
            "separator": "auto",
            "grouping": true,
            "preset": "auto",
            "custom": "",
            "prefix": "",
            "suffix": ""
          }
        },
        "pointProjections": {
          "x": {
            "show": false,
            "color": "#ef4e23",
            "width": 1,
            "opacity": 0.85
          },
          "y": {
            "show": false,
            "color": "#ef4e23",
            "width": 1,
            "opacity": 0.85
          }
        },
        "endMarkers": {
          "showName": true,
          "showValue": true,
          "name": {
            "dx": 6,
            "dy": -7
          },
          "value": {
            "dx": 6,
            "dy": 7,
            "numberFormat": {
              "preset": "auto",
              "custom": "",
              "prefix": "",
              "suffix": ""
            }
          },
          "left": {
            "label": false,
            "marker": false,
            "markerSize": 10,
            "markerStroke": false,
            "markerStrokeColor": "#ffffff",
            "markerStrokeWidth": 1,
            "markerStrokeOpacity": 1,
            "labelOverrides": []
          },
          "right": {
            "label": false,
            "marker": false,
            "markerSize": 10,
            "markerStroke": false,
            "markerStrokeColor": "#ffffff",
            "markerStrokeWidth": 1,
            "markerStrokeOpacity": 1,
            "labelOverrides": []
          }
        },
        "axes": {
          "x": {
            "position": "bottom",
            "title": {
              "show": false,
              "gap": 9,
              "align": "center"
            },
            "line": {
              "show": false,
              "color": "#000000",
              "width": 1,
              "opacity": 1
            },
            "ticks": {
              "show": false,
              "width": 1,
              "length": 5,
              "step": null
            },
            "labels": {
              "show": true,
              "padding": 5,
              "skip": 0,
              "divisions": 10,
              "anchor": "last",
              "numericStep": null,
              "numericTicks": "",
              "timeTicks": "",
              "angle": 0,
              "timeFormat": "year",
              "customTimeFormat": "",
              "numberFormat": {
                "preset": "auto",
                "custom": "",
                "prefix": "",
                "suffix": ""
              }
            },
            "referenceLines": {
              "min": false,
              "max": false,
              "mean": false,
              "median": false,
              "zero": false,
              "opacity": 0.55,
              "showLabels": true,
              "labelPosition": "rightTop",
              "custom": []
            },
            "grid": {
              "show": true,
              "color": "#000000",
              "width": 1,
              "opacity": 0.1
            },
            "range": {
              "min": null,
              "max": null,
              "start": "1976-01-01",
              "end": "2026-01-01"
            }
          },
          "y": {
            "position": "left",
            "title": {
              "show": false,
              "gap": 9
            },
            "line": {
              "show": false,
              "color": "#000000",
              "width": 1,
              "opacity": 1
            },
            "ticks": {
              "show": false,
              "width": 1,
              "length": 5,
              "step": null
            },
            "labels": {
              "show": true,
              "padding": 5,
              "skip": 0,
              "divisions": 5,
              "anchor": "last",
              "numericStep": null,
              "numericTicks": "",
              "timeTicks": "",
              "angle": 0,
              "timeFormat": "auto",
              "customTimeFormat": "",
              "numberFormat": {
                "preset": "auto",
                "custom": "",
                "prefix": "",
                "suffix": ""
              }
            },
            "referenceLines": {
              "min": false,
              "max": false,
              "mean": false,
              "median": false,
              "zero": false,
              "opacity": 0.55,
              "showLabels": true,
              "labelPosition": "rightTop",
              "custom": []
            },
            "grid": {
              "show": true,
              "color": "#000000",
              "width": 1,
              "opacity": 0.1
            },
            "range": {
              "min": 6,
              "max": 9,
              "start": "",
              "end": ""
            }
          }
        },
        "plotArea": {
          "fillEnabled": false,
          "fillColor": "#f6f6f5",
          "fillOpacity": 1,
          "borderEnabled": true,
          "borderColor": "#000000",
          "borderOpacity": 0.1,
          "borderWidth": 1
        },
        "padding": {
          "chart": {
            "top": 24,
            "right": 30,
            "bottom": 19,
            "left": 30
          },
          "plot": {
            "top": 0,
            "right": 0,
            "bottom": 0,
            "left": 0
          },
          "title": {
            "top": 0,
            "between": 10,
            "bottom": 27
          },
          "legend": {
            "top": 5,
            "titleGap": 10,
            "bottom": 15
          },
          "comment": {
            "top": 15,
            "bottom": 0
          },
          "footer": {
            "top": 11,
            "bottom": 7
          }
        }
      }
    },
    rows: starWars.csvValues.map(row => ({ ...row, Type: starWarsTrilogiesRu[row.Type] ?? row.Type })),
    englishTexts: {
      ...starWars.texts,
      subtitle: "Average IMDb user ratings by release year",
      comment: "",
      axisTitleX: "Release date"
    },
    terms: starWarsTrilogyTerms
  }),
  gameOfThrones1: example({
    names: {"ru":"Игра престолов 1","en":"Game of Thrones 1"},
    state: { ...gameOfThronesRating, style: gameOfThronesHeatmapStyle },
    rows: gameOfThronesRows,
    englishTexts: gameOfThronesEnglish,
    englishPointLabel: "title_en"
  }),
  gameOfThrones2: example({
    names: {"ru":"Игра престолов 2","en":"Game of Thrones 2"},
    state: {
      ...gameOfThronesRating,
      "fields": {
        ...gameOfThronesRating.fields,
        "y": "votes",
      },
      "texts": {
        ...gameOfThronesRating.texts,
        "title": "Количество реакций на серии «Игры{nbsp}престолов»",
        "subtitle": "Количество пользователей IMDb, оставивших оценку",
      },
      "style": {
        ...gameOfThronesHeatmapStyle,
        "heatmap": {
          ...gameOfThronesHeatmapStyle.heatmap,
          "stops": [
            {
              "value": 50000,
              "color": "#A4D912"
            },
            {
              "value": 150000,
              "color": "#0C6A9D"
            },
            {
              "value": 300000,
              "color": "#000000"
            }
          ],
        },
      },
    },
    rows: gameOfThronesRows,
    englishTexts: {
      ...gameOfThronesEnglish,
      "title": "IMDb votes per Game of Thrones episode",
      "subtitle": "Number of IMDb users who rated each episode",
    },
    englishPointLabel: "title_en"
  }),
  gameOfThrones3: example({
    names: {"ru":"Игра престолов 3","en":"Game of Thrones 3"},
    state: {
      ...gameOfThronesRating,
      "chartType": "point",
      "fields": {
        ...gameOfThronesRating.fields,
        "x": "votes",
      },
      "texts": {
        ...gameOfThronesRating.texts,
        "title": "Негативные оценки 8 сезона «Игры престолов» были многочисленными",
        "subtitle": "Зависимость количества проголосовавших на IMDb и среднего рейтинга",
        "legendTitle": "Сезоны",
        "axisTitleX": "Количество проголосовавших",
        "axisTitleY": "Средний рейтинг IMDb",
      },
      "style": {
        ...gameOfThronesRating.style,
        "markStroke": {
          "show": false,
          "width": 1,
          "color": "#000000"
        },
        "pointDiameter": 10,
        "legend": {
          ...gameOfThronesRating.style.legend,
          "markerFontSize": 20,
        },
        "markOpacity": 0.7,
        "heatmap": {
          ...gameOfThronesRating.style.heatmap,
          "stops": [
            {
              "value": 50000,
              "color": "#FFFFFF"
            },
            {
              "value": 150000,
              "color": "#1F9A1D"
            },
            {
              "value": 300000,
              "color": "#D91212"
            }
          ],
        },
        "axes": {
          "x": {
            "position": "bottom",
            "title": {
              "show": true,
              "gap": 9,
              "align": "center"
            },
            "line": {
              "show": false,
              "color": "#000000",
              "width": 1,
              "opacity": 1
            },
            "ticks": {
              "show": false,
              "width": 1,
              "length": 5,
              "step": null
            },
            "labels": {
              "show": true,
              "padding": 5,
              "skip": 0,
              "divisions": 5,
              "anchor": "last",
              "numericStep": 50000,
              "numericTicks": "",
              "timeTicks": "",
              "angle": 0,
              "timeFormat": "auto",
              "customTimeFormat": "",
              "numberFormat": {
                "preset": "auto",
                "custom": "",
                "prefix": "",
                "suffix": ""
              }
            },
            "referenceLines": {
              "min": false,
              "max": false,
              "mean": false,
              "median": false,
              "zero": false,
              "opacity": 0.55,
              "showLabels": true,
              "labelPosition": "rightTop",
              "custom": []
            },
            "grid": {
              "show": true,
              "color": "#000000",
              "width": 1,
              "opacity": 0.1
            },
            "range": {
              "min": null,
              "max": null,
              "start": "",
              "end": ""
            }
          },
          "y": {
            "position": "left",
            "title": {
              "show": true,
              "gap": 9
            },
            "line": {
              "show": false,
              "color": "#000000",
              "width": 1,
              "opacity": 1
            },
            "ticks": {
              "show": false,
              "width": 1,
              "length": 5,
              "step": null
            },
            "labels": {
              "show": true,
              "padding": 5,
              "skip": 0,
              "divisions": 5,
              "anchor": "last",
              "numericStep": 1,
              "numericTicks": "",
              "timeTicks": "",
              "angle": 0,
              "timeFormat": "auto",
              "customTimeFormat": "",
              "numberFormat": {
                "preset": "auto",
                "custom": "",
                "prefix": "",
                "suffix": ""
              }
            },
            "referenceLines": {
              "min": false,
              "max": false,
              "mean": false,
              "median": false,
              "zero": false,
              "opacity": 0.55,
              "showLabels": true,
              "labelPosition": "rightTop",
              "custom": []
            },
            "grid": {
              "show": true,
              "color": "#000000",
              "width": 1,
              "opacity": 0.1
            },
            "range": {
              "min": 3,
              "max": null,
              "start": "",
              "end": ""
            }
          }
        },
        "plotArea": {
          ...gameOfThronesRating.style.plotArea,
          "fillOpacity": 0,
          "borderEnabled": true,
          "borderOpacity": 0.3,
        },
      },
    },
    rows: gameOfThronesRows,
    englishTexts: {
      ...gameOfThronesEnglish,
      "title": "Game of Thrones season 8 drew many low ratings",
      "subtitle": "Number of IMDb votes and average rating by episode",
      "legendTitle": "Seasons",
      "axisTitleX": "IMDb votes",
      "axisTitleY": "Average IMDb rating",
    },
    englishPointLabel: "title_en"
  }),
  gameOfThrones4: example({
    names: {"ru":"Игра престолов 4","en":"Game of Thrones 4"},
    state: {
      ...gameOfThronesRating,
      "chartType": "line",
      "csvFileName": "",
      "fields": {
        ...gameOfThronesRating.fields,
        "x": "air_date",
      },
      "texts": {
        ...gameOfThronesRating.texts,
        "title": "Как выходили серии и сезоны «Игры{nbsp}престолов»",
        "subtitle": "Последний сезон ждали дольше всего и его рейтинг на IMDb оказался хуже предыдущих",
        "legendTitle": "Сезоны",
        "axisTitleX": "Дата выхода",
        "axisTitleY": "Рейтинг IMDb",
      },
      "style": {
        ...gameOfThronesRating.style,
        "markStroke": {
          "show": false,
          "width": 1,
          "color": "#000000"
        },
        "showLegend": false,
        "colorMode": "custom",
        "heatmap": {
          ...gameOfThronesRating.style.heatmap,
          "colorMode": "scheme",
          "scheme": "viridis",
          "stops": [
            {
              "value": 0,
              "color": "#440154"
            },
            {
              "value": 50,
              "color": "#21908c"
            },
            {
              "value": 100,
              "color": "#fde725"
            }
          ],
        },
        "axes": {
          "x": {
            "position": "bottom",
            "title": {
              "show": false,
              "gap": 9,
              "align": "center"
            },
            "line": {
              "show": false,
              "color": "#000000",
              "width": 1,
              "opacity": 1
            },
            "ticks": {
              "show": true,
              "width": 1,
              "length": 5,
              "step": null
            },
            "labels": {
              "show": true,
              "padding": 5,
              "skip": 0,
              "divisions": 9,
              "anchor": "last",
              "numericStep": null,
              "numericTicks": "",
              "timeTicks": "2011-01-01; 2012-01-01; 2013-01-01; 2014-01-01; 2015-01-01; 2016-01-01; 2017-01-01; 2018-01-01; 2019-01-01; 2020-01-01",
              "angle": 0,
              "timeFormat": "year",
              "customTimeFormat": "",
              "numberFormat": {
                "preset": "auto",
                "custom": "",
                "prefix": "",
                "suffix": ""
              }
            },
            "referenceLines": {
              "min": false,
              "max": false,
              "mean": false,
              "median": false,
              "zero": false,
              "opacity": 0.55,
              "showLabels": true,
              "labelPosition": "rightTop",
              "custom": []
            },
            "grid": {
              "show": false,
              "color": "#000000",
              "width": 1,
              "opacity": 0.1
            },
            "range": {
              "min": null,
              "max": null,
              "start": "2011-01-01",
              "end": "2020-01-01"
            }
          },
          "y": {
            "position": "left",
            "title": {
              "show": false,
              "gap": 9
            },
            "line": {
              "show": false,
              "color": "#000000",
              "width": 1,
              "opacity": 1
            },
            "ticks": {
              "show": false,
              "width": 1,
              "length": 5,
              "step": null
            },
            "labels": {
              "show": true,
              "padding": 5,
              "skip": 0,
              "divisions": 5,
              "anchor": "last",
              "numericStep": null,
              "numericTicks": "",
              "timeTicks": "",
              "angle": 0,
              "timeFormat": "auto",
              "customTimeFormat": "",
              "numberFormat": {
                "preset": "auto",
                "custom": "",
                "prefix": "",
                "suffix": ""
              }
            },
            "referenceLines": {
              "min": false,
              "max": false,
              "mean": false,
              "median": false,
              "zero": false,
              "opacity": 0.55,
              "showLabels": true,
              "labelPosition": "rightTop",
              "custom": []
            },
            "grid": {
              "show": true,
              "color": "#000000",
              "width": 1,
              "opacity": 0.1
            },
            "range": {
              "min": null,
              "max": null,
              "start": "",
              "end": ""
            }
          }
        },
      },
    },
    rows: gameOfThronesRows,
    englishTexts: {
      ...gameOfThronesEnglish,
      "title": "When Game of Thrones episodes and seasons aired",
      "subtitle": "The final season had the longest wait and scored lower on IMDb than any other season",
      "legendTitle": "Seasons",
      "axisTitleX": "Air date",
      "axisTitleY": "IMDb rating",
    },
    englishPointLabel: "title_en"
  }),
  gameOfThrones5: example({
    names: { ru: "Игра престолов 5", en: "Game of Thrones 5" },
    state: {
      ...gameOfThronesRating,
      chartType: "line",
      fields: { ...gameOfThronesRating.fields, series: "" },
      facets: { mode: "wrap", column: "season", columnFormat: "Сезон {value}" },
      texts: {
        ...gameOfThronesRating.texts,
        axisTitleX: "Номер серии",
        axisTitleY: "Рейтинг IMDb"
      },
      style: {
        ...gameOfThronesRating.style,
        facets: {
          columns: 3, align: "left", columnGap: 20, rowGap: 24,
          showTitles: true, position: "top", titleTop: 0, titleBottom: 8,
          xScale: "shared", yScale: "shared",
          xTitle: "shared", yTitle: "shared", xLabels: "edge", yLabels: "edge"
        },
        endMarkers: {
          ...gameOfThronesRating.style.endMarkers,
          right: { ...gameOfThronesRating.style.endMarkers.right, marker: true }
        }
      }
    },
    rows: gameOfThronesRows,
    terms: { "Сезон {value}": "Season {value}" },
    englishTexts: {
      ...gameOfThronesEnglish,
      axisTitleX: "Episode number",
      axisTitleY: "IMDb rating"
    },
    englishPointLabel: "title_en"
  }),
  russiaInflation: example({
    names: {"ru":"Инфляция в России","en":"Russia Inflation"},
    state: {
      "chartType": "line",
      "csvFileName": "inflyaciya-rf-2020-2026-месячная - 2.csv",
      "dataLocale": "ru-RU",
      "lineMissingValues": "gap",
      "fields": {
        "x": "Дата",
        "y": "Инфляция за год",
        "series": "",
        "pointLabel": "Дата",
        "pointSwapAxes": false
      },
      "texts": {
        "title": "От 2,3% до 17,8%: как инфляция РФ брала новые вершины",
        "subtitle": "Сколько процентов добавили цены за год. Январь 2020 — декабрь 2026, последняя точка — оценка на 7 декабря",
        "legendTitle": "",
        "comment": "«Инфляция за год» — рост цен за 12 месяцев; цель ЦБ — 4%. Пик 17,83% в апреле 2022, минимум 2,3% весной 2023, к марту 2025 — 10,3%, в октябре 2026 — 6,87%, к 7 декабря — 7,52% (оценка, месячный индекс за ноябрь — 16 декабря).",
        "footerCopyright": "© dataviz.ru, 2026",
        "footerSources": "Источник: Росстат, индексы потребительских цен; ноябрь–декабрь 2026 — оперативная оценка Минэкономразвития (на 7 декабря)",
        "axisTitleX": "Дата",
        "axisTitleY": "Инфляция, % за год"
      },
      "size": {
        "width": 640,
        "height": 640
      },
      "workspaceBg": {
        "color": "#e8e8e6",
        "opacity": 1
      },
      "docGrid": {
        "show": false,
        "color": "#c8c8c3",
        "opacity": 0.45,
        "cellSize": 10
      },
      "style": {
        "axisNumberFormat": {
          "decimal": ",",
          "separator": "auto"
        },
        "markColor": "#ef4e23",
        "backgroundColor": "#ffffff",
        "scheme": "observable10",
        "markStroke": {
          "show": false,
          "width": 1,
          "color": "#000000"
        },
        "strokeWidth": 2,
        "pointDiameter": 10,
        "lollipopStemWidth": 2,
        "lollipopHeadDiameter": 10,
        "areaOpacity": 0.45,
        "innerRadius": 0,
        "showLegend": true,
        "showPoints": false,
        "legend": {
          "markerShape": "circle",
          "markerFontSize": 15
        },
        "text": {
          "title": {
            "font": "'PT Sans', sans-serif",
            "size": 30,
            "color": "#000000",
            "opacity": 1,
            "weight": 700,
            "bold": true,
            "italic": false,
            "align": "left",
            "lineHeight": {
              "unit": "percent",
              "value": 100
            }
          },
          "subtitle": {
            "font": "'PT Sans', sans-serif",
            "size": 18,
            "color": "#000000",
            "opacity": 1,
            "weight": 400,
            "bold": false,
            "italic": false,
            "align": "left",
            "lineHeight": {
              "unit": "px",
              "value": 20
            }
          },
          "axisTitleX": {
            "font": "'PT Sans', sans-serif",
            "size": 15,
            "color": "#000000",
            "opacity": 1,
            "weight": 400,
            "bold": false,
            "italic": false,
            "align": "left",
            "lineHeight": {
              "unit": "percent",
              "value": 120
            }
          },
          "axisTitleY": {
            "font": "'PT Sans', sans-serif",
            "size": 15,
            "color": "#000000",
            "opacity": 1,
            "weight": 400,
            "bold": false,
            "italic": false,
            "align": "left",
            "lineHeight": {
              "unit": "percent",
              "value": 120
            }
          },
          "axisLabelX": {
            "font": "'PT Sans', sans-serif",
            "size": 12,
            "color": "#000000",
            "opacity": 1,
            "weight": 400,
            "bold": false,
            "italic": false,
            "align": "left",
            "lineHeight": {
              "unit": "percent",
              "value": 120
            }
          },
          "axisLabelY": {
            "font": "'PT Sans', sans-serif",
            "size": 12,
            "color": "#000000",
            "opacity": 1,
            "weight": 400,
            "bold": false,
            "italic": false,
            "align": "left",
            "lineHeight": {
              "unit": "percent",
              "value": 120
            }
          },
          "referenceLabelX": {
            "font": "'PT Sans', sans-serif",
            "size": 12,
            "color": "#000000",
            "opacity": 1,
            "weight": 400,
            "bold": false,
            "italic": false,
            "align": "left",
            "lineHeight": {
              "unit": "percent",
              "value": 120
            }
          },
          "referenceLabelY": {
            "font": "'PT Sans', sans-serif",
            "size": 12,
            "color": "#000000",
            "opacity": 1,
            "weight": 400,
            "bold": false,
            "italic": false,
            "align": "left",
            "lineHeight": {
              "unit": "percent",
              "value": 120
            }
          },
          "legendTitle": {
            "font": "'PT Sans', sans-serif",
            "size": 12,
            "color": "#000000",
            "opacity": 1,
            "weight": 400,
            "bold": false,
            "italic": false,
            "align": "left",
            "lineHeight": {
              "unit": "percent",
              "value": 120
            }
          },
          "legendLabel": {
            "font": "'PT Sans', sans-serif",
            "size": 15,
            "color": "#000000",
            "opacity": 1,
            "weight": 400,
            "bold": false,
            "italic": false,
            "align": "left",
            "lineHeight": {
              "unit": "percent",
              "value": 120
            }
          },
          "comment": {
            "font": "'PT Sans', sans-serif",
            "size": 12,
            "color": "#000000",
            "opacity": 1,
            "weight": 400,
            "bold": false,
            "italic": false,
            "align": "left",
            "lineHeight": {
              "unit": "percent",
              "value": 120
            }
          },
          "footer": {
            "font": "'PT Sans', sans-serif",
            "size": 15,
            "color": "#000000",
            "opacity": 1,
            "weight": 400,
            "bold": false,
            "italic": false,
            "align": "left",
            "lineHeight": {
              "unit": "px",
              "value": 20
            }
          },
          "valueLabel": {
            "font": "'PT Sans', sans-serif",
            "size": 15,
            "color": "#000000",
            "opacity": 1,
            "weight": 400,
            "bold": false,
            "italic": false,
            "align": "left",
            "lineHeight": {
              "unit": "percent",
              "value": 120
            }
          },
          "pointLabelName": {
            "font": "'PT Sans', sans-serif",
            "size": 15,
            "color": "#000000",
            "opacity": 1,
            "weight": 700,
            "bold": true,
            "italic": false,
            "align": "left",
            "lineHeight": {
              "unit": "percent",
              "value": 120
            }
          },
          "pointLabelSeries": {
            "font": "'PT Sans', sans-serif",
            "size": 15,
            "color": "#000000",
            "opacity": 1,
            "weight": 400,
            "bold": false,
            "italic": false,
            "align": "left",
            "lineHeight": {
              "unit": "percent",
              "value": 120
            }
          },
          "pointLabelX": {
            "font": "'PT Sans', sans-serif",
            "size": 15,
            "color": "#000000",
            "opacity": 1,
            "weight": 400,
            "bold": false,
            "italic": false,
            "align": "left",
            "lineHeight": {
              "unit": "percent",
              "value": 120
            }
          },
          "pointLabelY": {
            "font": "'PT Sans', sans-serif",
            "size": 15,
            "color": "#000000",
            "opacity": 1,
            "weight": 400,
            "bold": false,
            "italic": false,
            "align": "left",
            "lineHeight": {
              "unit": "percent",
              "value": 120
            }
          },
          "endName": {
            "font": "'PT Sans', sans-serif",
            "size": 15,
            "color": "#000000",
            "opacity": 1,
            "weight": 700,
            "bold": true,
            "italic": false,
            "align": "left",
            "lineHeight": {
              "unit": "percent",
              "value": 120
            }
          },
          "endValue": {
            "font": "'PT Sans', sans-serif",
            "size": 15,
            "color": "#000000",
            "opacity": 1,
            "weight": 400,
            "bold": false,
            "italic": false,
            "align": "left",
            "lineHeight": {
              "unit": "percent",
              "value": 120
            }
          }
        },
        "markOpacity": 1,
        "bgOpacity": 1,
        "legendMarkerSize": 11,
        "barGap": {
          "mode": "gap",
          "unit": "percent",
          "value": 60,
          "fixedWidth": 24
        },
        "colorMode": "scheme",
        "seriesColors": {},
        "seriesOpacity": {},
        "heatmap": {
          "colorMode": "scheme",
          "scheme": "viridis",
          "legendGradientLength": 200,
          "legendTitleShow": true,
          "stops": [
            {
              "value": 0,
              "color": "#440154"
            },
            {
              "value": 50,
              "color": "#21908c"
            },
            {
              "value": 100,
              "color": "#fde725"
            }
          ]
        },
        "valueLabels": {
          "show": false,
          "position": "top_out",
          "offsetX": 0,
          "offsetY": 0,
          "marker": false,
          "markerSize": 6,
          "markerStroke": false,
          "markerStrokeColor": "#ffffff",
          "markerStrokeWidth": 1,
          "markerStrokeOpacity": 1,
          "point": {
            "showName": true,
            "showSeries": true,
            "showX": true,
            "showY": true,
            "valuesOnly": false
          },
          "numberFormat": {
            "decimal": ",",
            "separator": "auto",
            "grouping": true,
            "preset": "auto",
            "custom": "",
            "prefix": "",
            "suffix": ""
          }
        },
        "pointProjections": {
          "x": {
            "show": false,
            "color": "#ef4e23",
            "width": 1,
            "opacity": 0.85
          },
          "y": {
            "show": false,
            "color": "#ef4e23",
            "width": 1,
            "opacity": 0.85
          }
        },
        "endMarkers": {
          "showName": false,
          "showValue": true,
          "name": {
            "dx": 6,
            "dy": -7
          },
          "value": {
            "dx": 6,
            "dy": 0,
            "numberFormat": {
              "preset": "auto",
              "custom": "",
              "prefix": "",
              "suffix": "%"
            }
          },
          "left": {
            "label": false,
            "marker": false,
            "markerSize": 10,
            "markerStroke": false,
            "markerStrokeColor": "#ffffff",
            "markerStrokeWidth": 1,
            "markerStrokeOpacity": 1,
            "labelOverrides": []
          },
          "right": {
            "label": true,
            "marker": true,
            "markerSize": 10,
            "markerStroke": false,
            "markerStrokeColor": "#ffffff",
            "markerStrokeWidth": 1,
            "markerStrokeOpacity": 1,
            "labelOverrides": []
          }
        },
        "axes": {
          "x": {
            "position": "bottom",
            "title": {
              "show": false,
              "gap": 9,
              "align": "center"
            },
            "line": {
              "show": true,
              "color": "#000000",
              "width": 1,
              "opacity": 1
            },
            "ticks": {
              "show": true,
              "width": 1,
              "length": 5,
              "step": null
            },
            "labels": {
              "show": true,
              "padding": 5,
              "skip": 0,
              "divisions": 5,
              "anchor": "last",
              "numericStep": null,
              "numericTicks": "",
              "timeTicks": "2020-01-01; 2021-01-01; 2022-01-01; 2023-01-01; 2024-01-01; 2025-01-01; 2026-01-01",
              "angle": 0,
              "timeFormat": "year",
              "customTimeFormat": "",
              "numberFormat": {
                "preset": "auto",
                "custom": "",
                "prefix": "",
                "suffix": ""
              }
            },
            "referenceLines": {
              "min": false,
              "max": false,
              "mean": false,
              "median": false,
              "zero": false,
              "opacity": 0.55,
              "showLabels": true,
              "labelPosition": "rightTop",
              "custom": []
            },
            "grid": {
              "show": false,
              "color": "#000000",
              "width": 1,
              "opacity": 0.1
            },
            "range": {
              "min": null,
              "max": null,
              "start": "",
              "end": ""
            }
          },
          "y": {
            "position": "left",
            "title": {
              "show": false,
              "gap": 9
            },
            "line": {
              "show": false,
              "color": "#000000",
              "width": 1,
              "opacity": 1
            },
            "ticks": {
              "show": false,
              "width": 1,
              "length": 5,
              "step": null
            },
            "labels": {
              "show": true,
              "padding": 5,
              "skip": 0,
              "divisions": 5,
              "anchor": "last",
              "numericStep": null,
              "numericTicks": "",
              "timeTicks": "",
              "angle": 0,
              "timeFormat": "auto",
              "customTimeFormat": "",
              "numberFormat": {
                "preset": "auto",
                "custom": "",
                "prefix": "",
                "suffix": "%"
              }
            },
            "referenceLines": {
              "min": true,
              "max": true,
              "mean": false,
              "median": false,
              "zero": false,
              "opacity": 0.55,
              "showLabels": true,
              "labelPosition": "rightTop",
              "custom": [
                {
                  "value": 4,
                  "label": "Цель 4%"
                }
              ]
            },
            "grid": {
              "show": true,
              "color": "#000000",
              "width": 1,
              "opacity": 0.1
            },
            "range": {
              "min": null,
              "max": null,
              "start": "",
              "end": ""
            }
          }
        },
        "plotArea": {
          "fillEnabled": false,
          "fillColor": "#f6f6f5",
          "fillOpacity": 1,
          "borderEnabled": false,
          "borderColor": "#000000",
          "borderOpacity": 0.1,
          "borderWidth": 1
        },
        "padding": {
          "chart": {
            "top": 24,
            "right": 30,
            "bottom": 19,
            "left": 30
          },
          "plot": {
            "top": 0,
            "right": 0,
            "bottom": 0,
            "left": 0
          },
          "title": {
            "top": 0,
            "between": 10,
            "bottom": 27
          },
          "legend": {
            "top": 5,
            "titleGap": 10,
            "bottom": 15
          },
          "comment": {
            "top": 15,
            "bottom": 0
          },
          "footer": {
            "top": 11,
            "bottom": 7
          }
        }
      },
      "csv": {
        "delimiter": ";",
        "decimal": "."
      }
    },
    rows: [
      {"Дата":"2020-01-31","Год":2020,"Месяц":"январь","ИПЦ за месяц":0.4,"ИПЦ с начала года":0.4,"Инфляция за год":2.42,"Примечание":""},
      {"Дата":"2020-02-29","Год":2020,"Месяц":"февраль","ИПЦ за месяц":0.33,"ИПЦ с начала года":0.73,"Инфляция за год":2.31,"Примечание":""},
      {"Дата":"2020-03-31","Год":2020,"Месяц":"март","ИПЦ за месяц":0.55,"ИПЦ с начала года":1.29,"Инфляция за год":2.55,"Примечание":""},
      {"Дата":"2020-04-30","Год":2020,"Месяц":"апрель","ИПЦ за месяц":0.83,"ИПЦ с начала года":2.13,"Инфляция за год":3.1,"Примечание":""},
      {"Дата":"2020-05-31","Год":2020,"Месяц":"май","ИПЦ за месяц":0.27,"ИПЦ с начала года":2.4,"Инфляция за год":3.03,"Примечание":""},
      {"Дата":"2020-06-30","Год":2020,"Месяц":"июнь","ИПЦ за месяц":0.22,"ИПЦ с начала года":2.63,"Инфляция за год":3.21,"Примечание":""},
      {"Дата":"2020-07-31","Год":2020,"Месяц":"июль","ИПЦ за месяц":0.35,"ИПЦ с начала года":2.99,"Инфляция за год":3.37,"Примечание":""},
      {"Дата":"2020-08-31","Год":2020,"Месяц":"август","ИПЦ за месяц":-0.04,"ИПЦ с начала года":2.95,"Инфляция за год":3.57,"Примечание":""},
      {"Дата":"2020-09-30","Год":2020,"Месяц":"сентябрь","ИПЦ за месяц":-0.07,"ИПЦ с начала года":2.87,"Инфляция за год":3.67,"Примечание":""},
      {"Дата":"2020-10-31","Год":2020,"Месяц":"октябрь","ИПЦ за месяц":0.43,"ИПЦ с начала года":3.32,"Инфляция за год":3.98,"Примечание":""},
      {"Дата":"2020-11-30","Год":2020,"Месяц":"ноябрь","ИПЦ за месяц":0.71,"ИПЦ с начала года":4.05,"Инфляция за год":4.42,"Примечание":""},
      {"Дата":"2020-12-31","Год":2020,"Месяц":"декабрь","ИПЦ за месяц":0.83,"ИПЦ с начала года":4.91,"Инфляция за год":4.91,"Примечание":"годовой итог 4.91% (декабрь к декабрю)"},
      {"Дата":"2021-01-31","Год":2021,"Месяц":"январь","ИПЦ за месяц":0.67,"ИПЦ с начала года":0.67,"Инфляция за год":5.19,"Примечание":""},
      {"Дата":"2021-02-28","Год":2021,"Месяц":"февраль","ИПЦ за месяц":0.78,"ИПЦ с начала года":1.46,"Инфляция за год":5.67,"Примечание":""},
      {"Дата":"2021-03-31","Год":2021,"Месяц":"март","ИПЦ за месяц":0.66,"ИПЦ с начала года":2.12,"Инфляция за год":5.78,"Примечание":""},
      {"Дата":"2021-04-30","Год":2021,"Месяц":"апрель","ИПЦ за месяц":0.58,"ИПЦ с начала года":2.72,"Инфляция за год":5.52,"Примечание":""},
      {"Дата":"2021-05-31","Год":2021,"Месяц":"май","ИПЦ за месяц":0.74,"ИПЦ с начала года":3.48,"Инфляция за год":6.01,"Примечание":""},
      {"Дата":"2021-06-30","Год":2021,"Месяц":"июнь","ИПЦ за месяц":0.69,"ИПЦ с начала года":4.19,"Инфляция за год":6.51,"Примечание":""},
      {"Дата":"2021-07-31","Год":2021,"Месяц":"июль","ИПЦ за месяц":0.31,"ИПЦ с начала года":4.51,"Инфляция за год":6.47,"Примечание":""},
      {"Дата":"2021-08-31","Год":2021,"Месяц":"август","ИПЦ за месяц":0.17,"ИПЦ с начала года":4.69,"Инфляция за год":6.69,"Примечание":""},
      {"Дата":"2021-09-30","Год":2021,"Месяц":"сентябрь","ИПЦ за месяц":0.6,"ИПЦ с начала года":5.32,"Инфляция за год":7.41,"Примечание":""},
      {"Дата":"2021-10-31","Год":2021,"Месяц":"октябрь","ИПЦ за месяц":1.11,"ИПЦ с начала года":6.49,"Инфляция за год":8.14,"Примечание":""},
      {"Дата":"2021-11-30","Год":2021,"Месяц":"ноябрь","ИПЦ за месяц":0.96,"ИПЦ с начала года":7.51,"Инфляция за год":8.4,"Примечание":""},
      {"Дата":"2021-12-31","Год":2021,"Месяц":"декабрь","ИПЦ за месяц":0.82,"ИПЦ с начала года":8.39,"Инфляция за год":8.39,"Примечание":"годовой итог 8.39%"},
      {"Дата":"2022-01-31","Год":2022,"Месяц":"январь","ИПЦ за месяц":0.99,"ИПЦ с начала года":0.99,"Инфляция за год":8.74,"Примечание":""},
      {"Дата":"2022-02-28","Год":2022,"Месяц":"февраль","ИПЦ за месяц":1.17,"ИПЦ с начала года":2.17,"Инфляция за год":9.16,"Примечание":""},
      {"Дата":"2022-03-31","Год":2022,"Месяц":"март","ИПЦ за месяц":7.61,"ИПЦ с начала года":9.95,"Инфляция за год":16.7,"Примечание":"максимум месяца за ряд"},
      {"Дата":"2022-04-30","Год":2022,"Месяц":"апрель","ИПЦ за месяц":1.56,"ИПЦ с начала года":11.66,"Инфляция за год":17.83,"Примечание":"пик годовой инфляции"},
      {"Дата":"2022-05-31","Год":2022,"Месяц":"май","ИПЦ за месяц":0.12,"ИПЦ с начала года":11.8,"Инфляция за год":17.11,"Примечание":""},
      {"Дата":"2022-06-30","Год":2022,"Месяц":"июнь","ИПЦ за месяц":-0.35,"ИПЦ с начала года":11.4,"Инфляция за год":15.9,"Примечание":""},
      {"Дата":"2022-07-31","Год":2022,"Месяц":"июль","ИПЦ за месяц":-0.39,"ИПЦ с начала года":10.97,"Инфляция за год":15.09,"Примечание":""},
      {"Дата":"2022-08-31","Год":2022,"Месяц":"август","ИПЦ за месяц":-0.52,"ИПЦ с начала года":10.39,"Инфляция за год":14.3,"Примечание":"дефляция"},
      {"Дата":"2022-09-30","Год":2022,"Месяц":"сентябрь","ИПЦ за месяц":0.05,"ИПЦ с начала года":10.45,"Инфляция за год":13.67,"Примечание":""},
      {"Дата":"2022-10-31","Год":2022,"Месяц":"октябрь","ИПЦ за месяц":0.18,"ИПЦ с начала года":10.65,"Инфляция за год":12.63,"Примечание":""},
      {"Дата":"2022-11-30","Год":2022,"Месяц":"ноябрь","ИПЦ за месяц":0.37,"ИПЦ с начала года":11.06,"Инфляция за год":11.97,"Примечание":""},
      {"Дата":"2022-12-31","Год":2022,"Месяц":"декабрь","ИПЦ за месяц":0.78,"ИПЦ с начала года":11.92,"Инфляция за год":11.92,"Примечание":"годовой итог 11.94% (декабрь к декабрю 2021)"},
      {"Дата":"2023-01-31","Год":2023,"Месяц":"январь","ИПЦ за месяц":0.84,"ИПЦ с начала года":0.84,"Инфляция за год":11.76,"Примечание":""},
      {"Дата":"2023-02-28","Год":2023,"Месяц":"февраль","ИПЦ за месяц":0.46,"ИПЦ с начала года":1.3,"Инфляция за год":10.97,"Примечание":""},
      {"Дата":"2023-03-31","Год":2023,"Месяц":"март","ИПЦ за месяц":0.37,"ИПЦ с начала года":1.68,"Инфляция за год":3.51,"Примечание":""},
      {"Дата":"2023-04-30","Год":2023,"Месяц":"апрель","ИПЦ за месяц":0.38,"ИПЦ с начала года":2.07,"Инфляция за год":2.3,"Примечание":""},
      {"Дата":"2023-05-31","Год":2023,"Месяц":"май","ИПЦ за месяц":0.31,"ИПЦ с начала года":2.38,"Инфляция за год":2.5,"Примечание":""},
      {"Дата":"2023-06-30","Год":2023,"Месяц":"июнь","ИПЦ за месяц":0.37,"ИПЦ с начала года":2.76,"Инфляция за год":3.24,"Примечание":""},
      {"Дата":"2023-07-31","Год":2023,"Месяц":"июль","ИПЦ за месяц":0.63,"ИПЦ с начала года":3.41,"Инфляция за год":4.3,"Примечание":""},
      {"Дата":"2023-08-31","Год":2023,"Месяц":"август","ИПЦ за месяц":0.28,"ИПЦ с начала года":3.7,"Инфляция за год":5.13,"Примечание":""},
      {"Дата":"2023-09-30","Год":2023,"Месяц":"сентябрь","ИПЦ за месяц":0.87,"ИПЦ с начала года":4.6,"Инфляция за год":6,"Примечание":""},
      {"Дата":"2023-10-31","Год":2023,"Месяц":"октябрь","ИПЦ за месяц":0.83,"ИПЦ с начала года":5.47,"Инфляция за год":6.68,"Примечание":""},
      {"Дата":"2023-11-30","Год":2023,"Месяц":"ноябрь","ИПЦ за месяц":1.11,"ИПЦ с начала года":6.64,"Инфляция за год":7.47,"Примечание":""},
      {"Дата":"2023-12-31","Год":2023,"Месяц":"декабрь","ИПЦ за месяц":0.73,"ИПЦ с начала года":7.42,"Инфляция за год":7.42,"Примечание":"годовой итог 7.42%"},
      {"Дата":"2024-01-31","Год":2024,"Месяц":"январь","ИПЦ за месяц":0.86,"ИПЦ с начала года":0.86,"Инфляция за год":7.44,"Примечание":""},
      {"Дата":"2024-02-29","Год":2024,"Месяц":"февраль","ИПЦ за месяц":0.68,"ИПЦ с начала года":1.55,"Инфляция за год":7.67,"Примечание":""},
      {"Дата":"2024-03-31","Год":2024,"Месяц":"март","ИПЦ за месяц":0.39,"ИПЦ с начала года":1.94,"Инфляция за год":7.69,"Примечание":""},
      {"Дата":"2024-04-30","Год":2024,"Месяц":"апрель","ИПЦ за месяц":0.5,"ИПЦ с начала года":2.45,"Инфляция за год":7.82,"Примечание":""},
      {"Дата":"2024-05-31","Год":2024,"Месяц":"май","ИПЦ за месяц":0.74,"ИПЦ с начала года":3.21,"Инфляция за год":8.29,"Примечание":""},
      {"Дата":"2024-06-30","Год":2024,"Месяц":"июнь","ИПЦ за месяц":0.64,"ИПЦ с начала года":3.87,"Инфляция за год":8.58,"Примечание":""},
      {"Дата":"2024-07-31","Год":2024,"Месяц":"июль","ИПЦ за месяц":1.14,"ИПЦ с начала года":5.05,"Инфляция за год":9.13,"Примечание":""},
      {"Дата":"2024-08-31","Год":2024,"Месяц":"август","ИПЦ за месяц":0.2,"ИПЦ с начала года":5.26,"Инфляция за год":9.04,"Примечание":""},
      {"Дата":"2024-09-30","Год":2024,"Месяц":"сентябрь","ИПЦ за месяц":0.48,"ИПЦ с начала года":5.77,"Инфляция за год":8.62,"Примечание":""},
      {"Дата":"2024-10-31","Год":2024,"Месяц":"октябрь","ИПЦ за месяц":0.75,"ИПЦ с начала года":6.56,"Инфляция за год":8.53,"Примечание":""},
      {"Дата":"2024-11-30","Год":2024,"Месяц":"ноябрь","ИПЦ за месяц":1.43,"ИПЦ с начала года":8.09,"Инфляция за год":8.88,"Примечание":""},
      {"Дата":"2024-12-31","Год":2024,"Месяц":"декабрь","ИПЦ за месяц":1.32,"ИПЦ с начала года":9.51,"Инфляция за год":9.51,"Примечание":"годовой итог 9.52%"},
      {"Дата":"2025-01-31","Год":2025,"Месяц":"январь","ИПЦ за месяц":1.23,"ИПЦ с начала года":1.23,"Инфляция за год":9.92,"Примечание":""},
      {"Дата":"2025-02-28","Год":2025,"Месяц":"февраль","ИПЦ за месяц":0.81,"ИПЦ с начала года":2.05,"Инфляция за год":10.06,"Примечание":""},
      {"Дата":"2025-03-31","Год":2025,"Месяц":"март","ИПЦ за месяц":0.65,"ИПЦ с начала года":2.71,"Инфляция за год":10.34,"Примечание":""},
      {"Дата":"2025-04-30","Год":2025,"Месяц":"апрель","ИПЦ за месяц":0.4,"ИПЦ с начала года":3.12,"Инфляция за год":10.23,"Примечание":""},
      {"Дата":"2025-05-31","Год":2025,"Месяц":"май","ИПЦ за месяц":0.43,"ИПЦ с начала года":3.57,"Инфляция за год":9.89,"Примечание":""},
      {"Дата":"2025-06-30","Год":2025,"Месяц":"июнь","ИПЦ за месяц":0.2,"ИПЦ с начала года":3.77,"Инфляция за год":9.41,"Примечание":""},
      {"Дата":"2025-07-31","Год":2025,"Месяц":"июль","ИПЦ за месяц":0.57,"ИПЦ с начала года":4.37,"Инфляция за год":8.8,"Примечание":""},
      {"Дата":"2025-08-31","Год":2025,"Месяц":"август","ИПЦ за месяц":-0.4,"ИПЦ с начала года":3.95,"Инфляция за год":8.14,"Примечание":"дефляция"},
      {"Дата":"2025-09-30","Год":2025,"Месяц":"сентябрь","ИПЦ за месяц":0.34,"ИПЦ с начала года":4.3,"Инфляция за год":7.99,"Примечание":""},
      {"Дата":"2025-10-31","Год":2025,"Месяц":"октябрь","ИПЦ за месяц":0.5,"ИПЦ с начала года":4.82,"Инфляция за год":7.73,"Примечание":""},
      {"Дата":"2025-11-30","Год":2025,"Месяц":"ноябрь","ИПЦ за месяц":0.42,"ИПЦ с начала года":5.26,"Инфляция за год":6.65,"Примечание":""},
      {"Дата":"2025-12-31","Год":2025,"Месяц":"декабрь","ИПЦ за месяц":0.32,"ИПЦ с начала года":5.6,"Инфляция за год":5.6,"Примечание":"годовой итог 5.59%"},
      {"Дата":"2026-01-31","Год":2026,"Месяц":"январь","ИПЦ за месяц":1.62,"ИПЦ с начала года":1.62,"Инфляция за год":6.01,"Примечание":""},
      {"Дата":"2026-02-28","Год":2026,"Месяц":"февраль","ИПЦ за месяц":0.73,"ИПЦ с начала года":2.36,"Инфляция за год":5.92,"Примечание":""},
      {"Дата":"2026-03-31","Год":2026,"Месяц":"март","ИПЦ за месяц":0.6,"ИПЦ с начала года":2.98,"Инфляция за год":5.87,"Примечание":""},
      {"Дата":"2026-04-30","Год":2026,"Месяц":"апрель","ИПЦ за месяц":0.14,"ИПЦ с начала года":3.12,"Инфляция за год":5.6,"Примечание":""},
      {"Дата":"2026-05-31","Год":2026,"Месяц":"май","ИПЦ за месяц":0.17,"ИПЦ с начала года":3.3,"Инфляция за год":5.32,"Примечание":""},
      {"Дата":"2026-06-30","Год":2026,"Месяц":"июнь","ИПЦ за месяц":0.87,"ИПЦ с начала года":4.19,"Инфляция за год":6.03,"Примечание":""},
      {"Дата":"2026-07-31","Год":2026,"Месяц":"июль","ИПЦ за месяц":0.54,"ИПЦ с начала года":4.76,"Инфляция за год":6,"Примечание":""},
      {"Дата":"2026-08-31","Год":2026,"Месяц":"август","ИПЦ за месяц":-0.08,"ИПЦ с начала года":4.67,"Инфляция за год":6.34,"Примечание":"дефляция"},
      {"Дата":"2026-09-30","Год":2026,"Месяц":"сентябрь","ИПЦ за месяц":0.35,"ИПЦ с начала года":5.04,"Инфляция за год":6.35,"Примечание":""},
      {"Дата":"2026-10-31","Год":2026,"Месяц":"октябрь","ИПЦ за месяц":0.99,"ИПЦ с начала года":6.08,"Инфляция за год":6.87,"Примечание":""},
      {"Дата":"2026-11-30","Год":2026,"Месяц":"ноябрь","ИПЦ за месяц":"","ИПЦ с начала года":"","Инфляция за год":7.26,"Примечание":""},
      {"Дата":"2026-12-07","Год":2026,"Месяц":"декабрь","ИПЦ за месяц":"","ИПЦ с начала года":"","Инфляция за год":7.52,"Примечание":"нет месячного ИПЦ, публикация 16.12.2026"}
    ],
    englishTexts: {
      "title": "Russia’s inflation rose from 2.3% to 17.8%",
      "subtitle": "Year-over-year price growth, January 2020–December 2026. The last point is the estimate as of December 7.",
      "legendTitle": "",
      "comment": "Annual inflation measures price growth over 12 months. The Bank of Russia targets 4%. Inflation peaked at 17.83% in April 2022 and hit a low of 2.3% in spring 2023. It reached 10.3% in March 2025, 6.87% in October 2026 and an estimated 7.52% by December 7. The November monthly CPI is due December 16.",
      "footerCopyright": "© dataviz.ru, 2026",
      "footerSources": "Source: Rosstat consumer price indices. November–December 2026: Ministry of Economic Development flash estimates as of December 7.",
      "axisTitleX": "Date",
      "axisTitleY": "Year-over-year inflation, %"
    },
    terms: {
      "Дата": "Date",
      "Год": "Year",
      "Месяц": "Month",
      "ИПЦ за месяц": "Monthly CPI change",
      "ИПЦ с начала года": "CPI change since January",
      "Инфляция за год": "Year-over-year inflation",
      "Примечание": "Note",
      "январь": "January",
      "февраль": "February",
      "март": "March",
      "апрель": "April",
      "май": "May",
      "июнь": "June",
      "июль": "July",
      "август": "August",
      "сентябрь": "September",
      "октябрь": "October",
      "ноябрь": "November",
      "декабрь": "December",
      "годовой итог 11.94% (декабрь к декабрю 2021)": "Year-end rate 11.94% (December vs. December 2021)",
      "годовой итог 4.91% (декабрь к декабрю)": "Year-end rate 4.91% (December vs. a year earlier)",
      "годовой итог 5.59%": "Year-end rate 5.59%",
      "годовой итог 7.42%": "Year-end rate 7.42%",
      "годовой итог 8.39%": "Year-end rate 8.39%",
      "годовой итог 9.52%": "Year-end rate 9.52%",
      "дефляция": "Deflation",
      "максимум месяца за ряд": "Highest monthly rate in the series",
      "нет месячного ИПЦ, публикация 16.12.2026": "Monthly CPI due December 16, 2026",
      "пик годовой инфляции": "Peak annual inflation",
      "Цель 4%": "4% target"
    }
  }),
  usTradeDeficit: example({
    names: {"ru":"Торговый дефицит США","en":"U.S. Trade Deficit"},
    state: {
      "chartType": "line",
      "csvFileName": "BOPGSTB_v001.csv",
      "dataLocale": "ru-RU",
      "lineMissingValues": "gap",
      "fields": {
        "x": "observation_date",
        "y": "BOPGSTB",
        "series": "",
        "pointLabel": "",
        "pointSwapAxes": false
      },
      "texts": {
        "title": "Торговый дефицит США подскочил до $120,3 млрд",
        "subtitle": "В октябре 2026 года дефицит вырос на 15% к сентябрю.{br}Линия — месячные итоги. Суммы в млрд долларов США.",
        "legendTitle": "",
        "comment": "",
        "footerCopyright": "© dataviz.ru, 08.12.2026",
        "footerSources": "Источник: https://fred.stlouisfed.org/data/BOPGSTB, 2026-12-08 7:53 AM CST",
        "axisTitleX": "observation_date",
        "axisTitleY": "BOPGSTB"
      },
      "size": {
        "width": 640,
        "height": 640
      },
      "workspaceBg": {
        "color": "#e8e8e6",
        "opacity": 1
      },
      "docGrid": {
        "show": false,
        "color": "#c8c8c3",
        "opacity": 0.45,
        "cellSize": 10
      },
      "style": {
        "axisNumberFormat": {
          "decimal": ",",
          "separator": "auto"
        },
        "markColor": "#ef4e23",
        "backgroundColor": "#ffffff",
        "scheme": "viridis",
        "markStroke": {
          "show": false,
          "width": 1,
          "color": "#000000"
        },
        "strokeWidth": 2,
        "pointDiameter": 10,
        "lollipopStemWidth": 2,
        "lollipopHeadDiameter": 10,
        "areaOpacity": 0.45,
        "innerRadius": 0,
        "showLegend": true,
        "showPoints": false,
        "legend": {
          "markerShape": "circle",
          "markerFontSize": 15
        },
        "text": {
          "title": {
            "font": "'PT Sans', sans-serif",
            "size": 30,
            "color": "#000000",
            "opacity": 1,
            "weight": 700,
            "bold": true,
            "italic": false,
            "align": "left",
            "lineHeight": {
              "unit": "percent",
              "value": 100
            }
          },
          "subtitle": {
            "font": "'PT Sans', sans-serif",
            "size": 18,
            "color": "#000000",
            "opacity": 1,
            "weight": 400,
            "bold": false,
            "italic": false,
            "align": "left",
            "lineHeight": {
              "unit": "px",
              "value": 20
            }
          },
          "axisTitleX": {
            "font": "'PT Sans', sans-serif",
            "size": 15,
            "color": "#000000",
            "opacity": 1,
            "weight": 400,
            "bold": false,
            "italic": false,
            "align": "left",
            "lineHeight": {
              "unit": "percent",
              "value": 120
            }
          },
          "axisTitleY": {
            "font": "'PT Sans', sans-serif",
            "size": 15,
            "color": "#000000",
            "opacity": 1,
            "weight": 400,
            "bold": false,
            "italic": false,
            "align": "left",
            "lineHeight": {
              "unit": "percent",
              "value": 120
            }
          },
          "axisLabelX": {
            "font": "'PT Sans', sans-serif",
            "size": 12,
            "color": "#000000",
            "opacity": 1,
            "weight": 400,
            "bold": false,
            "italic": false,
            "align": "left",
            "lineHeight": {
              "unit": "percent",
              "value": 120
            }
          },
          "axisLabelY": {
            "font": "'PT Sans', sans-serif",
            "size": 12,
            "color": "#000000",
            "opacity": 1,
            "weight": 400,
            "bold": false,
            "italic": false,
            "align": "left",
            "lineHeight": {
              "unit": "percent",
              "value": 120
            }
          },
          "referenceLabelX": {
            "font": "'PT Sans', sans-serif",
            "size": 12,
            "color": "#000000",
            "opacity": 1,
            "weight": 400,
            "bold": false,
            "italic": false,
            "align": "left",
            "lineHeight": {
              "unit": "percent",
              "value": 120
            }
          },
          "referenceLabelY": {
            "font": "'PT Sans', sans-serif",
            "size": 12,
            "color": "#000000",
            "opacity": 1,
            "weight": 400,
            "bold": false,
            "italic": false,
            "align": "left",
            "lineHeight": {
              "unit": "percent",
              "value": 120
            }
          },
          "legendTitle": {
            "font": "'PT Sans', sans-serif",
            "size": 12,
            "color": "#000000",
            "opacity": 1,
            "weight": 400,
            "bold": false,
            "italic": false,
            "align": "left",
            "lineHeight": {
              "unit": "percent",
              "value": 120
            }
          },
          "legendLabel": {
            "font": "'PT Sans', sans-serif",
            "size": 15,
            "color": "#000000",
            "opacity": 1,
            "weight": 400,
            "bold": false,
            "italic": false,
            "align": "left",
            "lineHeight": {
              "unit": "percent",
              "value": 120
            }
          },
          "comment": {
            "font": "'PT Sans', sans-serif",
            "size": 15,
            "color": "#000000",
            "opacity": 1,
            "weight": 400,
            "bold": false,
            "italic": true,
            "align": "left",
            "lineHeight": {
              "unit": "percent",
              "value": 120
            }
          },
          "footer": {
            "font": "'PT Sans', sans-serif",
            "size": 15,
            "color": "#000000",
            "opacity": 1,
            "weight": 400,
            "bold": false,
            "italic": false,
            "align": "left",
            "lineHeight": {
              "unit": "px",
              "value": 20
            }
          },
          "valueLabel": {
            "font": "'PT Sans', sans-serif",
            "size": 15,
            "color": "#000000",
            "opacity": 1,
            "weight": 400,
            "bold": false,
            "italic": false,
            "align": "left",
            "lineHeight": {
              "unit": "percent",
              "value": 120
            }
          },
          "pointLabelName": {
            "font": "'PT Sans', sans-serif",
            "size": 15,
            "color": "#000000",
            "opacity": 1,
            "weight": 700,
            "bold": true,
            "italic": false,
            "align": "left",
            "lineHeight": {
              "unit": "percent",
              "value": 120
            }
          },
          "pointLabelSeries": {
            "font": "'PT Sans', sans-serif",
            "size": 15,
            "color": "#000000",
            "opacity": 1,
            "weight": 400,
            "bold": false,
            "italic": false,
            "align": "left",
            "lineHeight": {
              "unit": "percent",
              "value": 120
            }
          },
          "pointLabelX": {
            "font": "'PT Sans', sans-serif",
            "size": 15,
            "color": "#000000",
            "opacity": 1,
            "weight": 400,
            "bold": false,
            "italic": false,
            "align": "left",
            "lineHeight": {
              "unit": "percent",
              "value": 120
            }
          },
          "pointLabelY": {
            "font": "'PT Sans', sans-serif",
            "size": 15,
            "color": "#000000",
            "opacity": 1,
            "weight": 400,
            "bold": false,
            "italic": false,
            "align": "left",
            "lineHeight": {
              "unit": "percent",
              "value": 120
            }
          },
          "endName": {
            "font": "'PT Sans', sans-serif",
            "size": 20,
            "color": "#000000",
            "opacity": 1,
            "weight": 700,
            "bold": true,
            "italic": false,
            "align": "left",
            "lineHeight": {
              "unit": "percent",
              "value": 120
            }
          },
          "endValue": {
            "font": "'PT Sans', sans-serif",
            "size": 20,
            "color": "#ef4e23",
            "opacity": 1,
            "weight": 400,
            "bold": false,
            "italic": false,
            "align": "left",
            "lineHeight": {
              "unit": "percent",
              "value": 120
            }
          }
        },
        "markOpacity": 1,
        "bgOpacity": 1,
        "legendMarkerSize": 11,
        "barGap": {
          "mode": "gap",
          "unit": "percent",
          "value": 60,
          "fixedWidth": 24
        },
        "colorMode": "scheme",
        "seriesColors": {},
        "seriesOpacity": {},
        "heatmap": {
          "colorMode": "scheme",
          "scheme": "viridis",
          "legendGradientLength": 200,
          "legendTitleShow": true,
          "stops": [
            {
              "value": 0,
              "color": "#440154"
            },
            {
              "value": 50,
              "color": "#21908c"
            },
            {
              "value": 100,
              "color": "#fde725"
            }
          ]
        },
        "valueLabels": {
          "show": false,
          "position": "top_out",
          "offsetX": 0,
          "offsetY": 0,
          "marker": false,
          "markerSize": 6,
          "markerStroke": false,
          "markerStrokeColor": "#ffffff",
          "markerStrokeWidth": 1,
          "markerStrokeOpacity": 1,
          "point": {
            "showName": true,
            "showSeries": true,
            "showX": true,
            "showY": true,
            "valuesOnly": false
          },
          "numberFormat": {
            "decimal": ",",
            "separator": "auto",
            "grouping": true,
            "preset": "auto",
            "custom": "",
            "prefix": "",
            "suffix": ""
          }
        },
        "pointProjections": {
          "x": {
            "show": false,
            "color": "#ef4e23",
            "width": 1,
            "opacity": 0.85
          },
          "y": {
            "show": false,
            "color": "#ef4e23",
            "width": 1,
            "opacity": 0.85
          }
        },
        "endMarkers": {
          "showName": false,
          "showValue": true,
          "name": {
            "dx": 6,
            "dy": -7
          },
          "value": {
            "dx": 6,
            "dy": 0,
            "numberFormat": {
              "preset": "auto",
              "custom": "",
              "prefix": "",
              "suffix": ""
            }
          },
          "left": {
            "label": false,
            "marker": false,
            "markerSize": 10,
            "markerStroke": false,
            "markerStrokeColor": "#ffffff",
            "markerStrokeWidth": 1,
            "markerStrokeOpacity": 1,
            "labelOverrides": []
          },
          "right": {
            "label": true,
            "marker": true,
            "markerSize": 10,
            "markerStroke": false,
            "markerStrokeColor": "#ffffff",
            "markerStrokeWidth": 1,
            "markerStrokeOpacity": 1,
            "labelOverrides": []
          }
        },
        "axes": {
          "x": {
            "position": "top",
            "title": {
              "show": false,
              "gap": 9,
              "align": "center"
            },
            "line": {
              "show": true,
              "color": "#000000",
              "width": 1,
              "opacity": 1
            },
            "ticks": {
              "show": true,
              "width": 1,
              "length": 5,
              "step": null
            },
            "labels": {
              "show": true,
              "padding": 5,
              "skip": 0,
              "divisions": 5,
              "anchor": "last",
              "numericStep": null,
              "numericTicks": "",
              "timeTicks": "2000-01-01;2005-01-01;2010-01-01;2015-01-01;2020-01-01;2025-01-01;",
              "angle": 0,
              "timeFormat": "year",
              "customTimeFormat": "",
              "numberFormat": {
                "preset": "auto",
                "custom": "",
                "prefix": "",
                "suffix": ""
              }
            },
            "referenceLines": {
              "min": false,
              "max": false,
              "mean": false,
              "median": false,
              "zero": false,
              "opacity": 0.55,
              "showLabels": true,
              "labelPosition": "rightTop",
              "custom": []
            },
            "grid": {
              "show": false,
              "color": "#000000",
              "width": 1,
              "opacity": 0.1
            },
            "range": {
              "min": null,
              "max": null,
              "start": "2000-01-01",
              "end": "2027-02-01"
            }
          },
          "y": {
            "position": "left",
            "title": {
              "show": false,
              "gap": 9
            },
            "line": {
              "show": false,
              "color": "#000000",
              "width": 1,
              "opacity": 1
            },
            "ticks": {
              "show": false,
              "width": 1,
              "length": 5,
              "step": null
            },
            "labels": {
              "show": true,
              "padding": 5,
              "skip": 0,
              "divisions": 5,
              "anchor": "last",
              "numericStep": null,
              "numericTicks": "",
              "timeTicks": "",
              "angle": 0,
              "timeFormat": "auto",
              "customTimeFormat": "",
              "numberFormat": {
                "preset": "auto",
                "custom": "",
                "prefix": "",
                "suffix": ""
              }
            },
            "referenceLines": {
              "min": false,
              "max": false,
              "mean": false,
              "median": false,
              "zero": false,
              "opacity": 0.55,
              "showLabels": true,
              "labelPosition": "rightTop",
              "custom": []
            },
            "grid": {
              "show": true,
              "color": "#000000",
              "width": 1,
              "opacity": 0.1
            },
            "range": {
              "min": null,
              "max": null,
              "start": "",
              "end": ""
            }
          }
        },
        "plotArea": {
          "fillEnabled": false,
          "fillColor": "#f6f6f5",
          "fillOpacity": 1,
          "borderEnabled": false,
          "borderColor": "#000000",
          "borderOpacity": 0.1,
          "borderWidth": 1
        },
        "padding": {
          "chart": {
            "top": 24,
            "right": 30,
            "bottom": 19,
            "left": 30
          },
          "plot": {
            "top": 16,
            "right": 0,
            "bottom": 37,
            "left": 0
          },
          "title": {
            "top": 0,
            "between": 10,
            "bottom": 27
          },
          "legend": {
            "top": 5,
            "titleGap": 10,
            "bottom": 15
          },
          "comment": {
            "top": 15,
            "bottom": 0
          },
          "footer": {
            "top": 11,
            "bottom": 7
          }
        }
      },
      "csv": {
        "delimiter": ",",
        "decimal": ""
      }
    },
    rows: [
      {"observation_date":"1992-01-01","BOPGSTB":-2026},
      {"observation_date":"1992-02-01","BOPGSTB":-831},
      {"observation_date":"1992-03-01","BOPGSTB":-2641},
      {"observation_date":"1992-04-01","BOPGSTB":-3109},
      {"observation_date":"1992-05-01","BOPGSTB":-3919},
      {"observation_date":"1992-06-01","BOPGSTB":-2824},
      {"observation_date":"1992-07-01","BOPGSTB":-2781},
      {"observation_date":"1992-08-01","BOPGSTB":-4455},
      {"observation_date":"1992-09-01","BOPGSTB":-3530},
      {"observation_date":"1992-10-01","BOPGSTB":-3520},
      {"observation_date":"1992-11-01","BOPGSTB":-3968},
      {"observation_date":"1992-12-01","BOPGSTB":-5603},
      {"observation_date":"1993-01-01","BOPGSTB":-3871},
      {"observation_date":"1993-02-01","BOPGSTB":-3596},
      {"observation_date":"1993-03-01","BOPGSTB":-6777},
      {"observation_date":"1993-04-01","BOPGSTB":-6445},
      {"observation_date":"1993-05-01","BOPGSTB":-4369},
      {"observation_date":"1993-06-01","BOPGSTB":-6929},
      {"observation_date":"1993-07-01","BOPGSTB":-6382},
      {"observation_date":"1993-08-01","BOPGSTB":-5581},
      {"observation_date":"1993-09-01","BOPGSTB":-7031},
      {"observation_date":"1993-10-01","BOPGSTB":-6594},
      {"observation_date":"1993-11-01","BOPGSTB":-7016},
      {"observation_date":"1993-12-01","BOPGSTB":-5719},
      {"observation_date":"1994-01-01","BOPGSTB":-6207},
      {"observation_date":"1994-02-01","BOPGSTB":-9245},
      {"observation_date":"1994-03-01","BOPGSTB":-6466},
      {"observation_date":"1994-04-01","BOPGSTB":-7887},
      {"observation_date":"1994-05-01","BOPGSTB":-7728},
      {"observation_date":"1994-06-01","BOPGSTB":-8380},
      {"observation_date":"1994-07-01","BOPGSTB":-8739},
      {"observation_date":"1994-08-01","BOPGSTB":-8303},
      {"observation_date":"1994-09-01","BOPGSTB":-8310},
      {"observation_date":"1994-10-01","BOPGSTB":-9158},
      {"observation_date":"1994-11-01","BOPGSTB":-9615},
      {"observation_date":"1994-12-01","BOPGSTB":-8456},
      {"observation_date":"1995-01-01","BOPGSTB":-9324},
      {"observation_date":"1995-02-01","BOPGSTB":-8817},
      {"observation_date":"1995-03-01","BOPGSTB":-9708},
      {"observation_date":"1995-04-01","BOPGSTB":-9609},
      {"observation_date":"1995-05-01","BOPGSTB":-9090},
      {"observation_date":"1995-06-01","BOPGSTB":-10623},
      {"observation_date":"1995-07-01","BOPGSTB":-7688},
      {"observation_date":"1995-08-01","BOPGSTB":-6704},
      {"observation_date":"1995-09-01","BOPGSTB":-5924},
      {"observation_date":"1995-10-01","BOPGSTB":-6114},
      {"observation_date":"1995-11-01","BOPGSTB":-6514},
      {"observation_date":"1995-12-01","BOPGSTB":-6271},
      {"observation_date":"1996-01-01","BOPGSTB":-8465},
      {"observation_date":"1996-02-01","BOPGSTB":-7319},
      {"observation_date":"1996-03-01","BOPGSTB":-7756},
      {"observation_date":"1996-04-01","BOPGSTB":-8744},
      {"observation_date":"1996-05-01","BOPGSTB":-9259},
      {"observation_date":"1996-06-01","BOPGSTB":-7460},
      {"observation_date":"1996-07-01","BOPGSTB":-10132},
      {"observation_date":"1996-08-01","BOPGSTB":-10357},
      {"observation_date":"1996-09-01","BOPGSTB":-10195},
      {"observation_date":"1996-10-01","BOPGSTB":-6635},
      {"observation_date":"1996-11-01","BOPGSTB":-7268},
      {"observation_date":"1996-12-01","BOPGSTB":-10475},
      {"observation_date":"1997-01-01","BOPGSTB":-11269},
      {"observation_date":"1997-02-01","BOPGSTB":-9776},
      {"observation_date":"1997-03-01","BOPGSTB":-8383},
      {"observation_date":"1997-04-01","BOPGSTB":-8086},
      {"observation_date":"1997-05-01","BOPGSTB":-8394},
      {"observation_date":"1997-06-01","BOPGSTB":-7154},
      {"observation_date":"1997-07-01","BOPGSTB":-7033},
      {"observation_date":"1997-08-01","BOPGSTB":-8743},
      {"observation_date":"1997-09-01","BOPGSTB":-9269},
      {"observation_date":"1997-10-01","BOPGSTB":-9089},
      {"observation_date":"1997-11-01","BOPGSTB":-9786},
      {"observation_date":"1997-12-01","BOPGSTB":-11289},
      {"observation_date":"1998-01-01","BOPGSTB":-10776},
      {"observation_date":"1998-02-01","BOPGSTB":-11564},
      {"observation_date":"1998-03-01","BOPGSTB":-12880},
      {"observation_date":"1998-04-01","BOPGSTB":-13940},
      {"observation_date":"1998-05-01","BOPGSTB":-14202},
      {"observation_date":"1998-06-01","BOPGSTB":-13247},
      {"observation_date":"1998-07-01","BOPGSTB":-13949},
      {"observation_date":"1998-08-01","BOPGSTB":-16028},
      {"observation_date":"1998-09-01","BOPGSTB":-14820},
      {"observation_date":"1998-10-01","BOPGSTB":-14815},
      {"observation_date":"1998-11-01","BOPGSTB":-15173},
      {"observation_date":"1998-12-01","BOPGSTB":-14745},
      {"observation_date":"1999-01-01","BOPGSTB":-14855},
      {"observation_date":"1999-02-01","BOPGSTB":-17453},
      {"observation_date":"1999-03-01","BOPGSTB":-16722},
      {"observation_date":"1999-04-01","BOPGSTB":-16903},
      {"observation_date":"1999-05-01","BOPGSTB":-19027},
      {"observation_date":"1999-06-01","BOPGSTB":-21908},
      {"observation_date":"1999-07-01","BOPGSTB":-22102},
      {"observation_date":"1999-08-01","BOPGSTB":-21607},
      {"observation_date":"1999-09-01","BOPGSTB":-21663},
      {"observation_date":"1999-10-01","BOPGSTB":-22315},
      {"observation_date":"1999-11-01","BOPGSTB":-24035},
      {"observation_date":"1999-12-01","BOPGSTB":-24937},
      {"observation_date":"2000-01-01","BOPGSTB":-26006},
      {"observation_date":"2000-02-01","BOPGSTB":-28555},
      {"observation_date":"2000-03-01","BOPGSTB":-29322},
      {"observation_date":"2000-04-01","BOPGSTB":-27433},
      {"observation_date":"2000-05-01","BOPGSTB":-27927},
      {"observation_date":"2000-06-01","BOPGSTB":-29215},
      {"observation_date":"2000-07-01","BOPGSTB":-30022},
      {"observation_date":"2000-08-01","BOPGSTB":-28711},
      {"observation_date":"2000-09-01","BOPGSTB":-32069},
      {"observation_date":"2000-10-01","BOPGSTB":-32120},
      {"observation_date":"2000-11-01","BOPGSTB":-31468},
      {"observation_date":"2000-12-01","BOPGSTB":-32165},
      {"observation_date":"2001-01-01","BOPGSTB":-33865},
      {"observation_date":"2001-02-01","BOPGSTB":-27939},
      {"observation_date":"2001-03-01","BOPGSTB":-31399},
      {"observation_date":"2001-04-01","BOPGSTB":-29173},
      {"observation_date":"2001-05-01","BOPGSTB":-25732},
      {"observation_date":"2001-06-01","BOPGSTB":-27769},
      {"observation_date":"2001-07-01","BOPGSTB":-28515},
      {"observation_date":"2001-08-01","BOPGSTB":-26666},
      {"observation_date":"2001-09-01","BOPGSTB":-29162},
      {"observation_date":"2001-10-01","BOPGSTB":-29566},
      {"observation_date":"2001-11-01","BOPGSTB":-28952},
      {"observation_date":"2001-12-01","BOPGSTB":-26369},
      {"observation_date":"2002-01-01","BOPGSTB":-28773},
      {"observation_date":"2002-02-01","BOPGSTB":-31560},
      {"observation_date":"2002-03-01","BOPGSTB":-30226},
      {"observation_date":"2002-04-01","BOPGSTB":-33027},
      {"observation_date":"2002-05-01","BOPGSTB":-33125},
      {"observation_date":"2002-06-01","BOPGSTB":-33797},
      {"observation_date":"2002-07-01","BOPGSTB":-33054},
      {"observation_date":"2002-08-01","BOPGSTB":-35535},
      {"observation_date":"2002-09-01","BOPGSTB":-35156},
      {"observation_date":"2002-10-01","BOPGSTB":-34126},
      {"observation_date":"2002-11-01","BOPGSTB":-38522},
      {"observation_date":"2002-12-01","BOPGSTB":-42550},
      {"observation_date":"2003-01-01","BOPGSTB":-40233},
      {"observation_date":"2003-02-01","BOPGSTB":-39068},
      {"observation_date":"2003-03-01","BOPGSTB":-42787},
      {"observation_date":"2003-04-01","BOPGSTB":-41109},
      {"observation_date":"2003-05-01","BOPGSTB":-40141},
      {"observation_date":"2003-06-01","BOPGSTB":-38803},
      {"observation_date":"2003-07-01","BOPGSTB":-40338},
      {"observation_date":"2003-08-01","BOPGSTB":-38833},
      {"observation_date":"2003-09-01","BOPGSTB":-40843},
      {"observation_date":"2003-10-01","BOPGSTB":-40370},
      {"observation_date":"2003-11-01","BOPGSTB":-38857},
      {"observation_date":"2003-12-01","BOPGSTB":-42968},
      {"observation_date":"2004-01-01","BOPGSTB":-43564},
      {"observation_date":"2004-02-01","BOPGSTB":-43454},
      {"observation_date":"2004-03-01","BOPGSTB":-45699},
      {"observation_date":"2004-04-01","BOPGSTB":-46209},
      {"observation_date":"2004-05-01","BOPGSTB":-46507},
      {"observation_date":"2004-06-01","BOPGSTB":-53103},
      {"observation_date":"2004-07-01","BOPGSTB":-50543},
      {"observation_date":"2004-08-01","BOPGSTB":-52526},
      {"observation_date":"2004-09-01","BOPGSTB":-50583},
      {"observation_date":"2004-10-01","BOPGSTB":-53931},
      {"observation_date":"2004-11-01","BOPGSTB":-57823},
      {"observation_date":"2004-12-01","BOPGSTB":-53753},
      {"observation_date":"2005-01-01","BOPGSTB":-55001},
      {"observation_date":"2005-02-01","BOPGSTB":-56915},
      {"observation_date":"2005-03-01","BOPGSTB":-51963},
      {"observation_date":"2005-04-01","BOPGSTB":-56080},
      {"observation_date":"2005-05-01","BOPGSTB":-54901},
      {"observation_date":"2005-06-01","BOPGSTB":-57016},
      {"observation_date":"2005-07-01","BOPGSTB":-57188},
      {"observation_date":"2005-08-01","BOPGSTB":-57661},
      {"observation_date":"2005-09-01","BOPGSTB":-63737},
      {"observation_date":"2005-10-01","BOPGSTB":-66100},
      {"observation_date":"2005-11-01","BOPGSTB":-62684},
      {"observation_date":"2005-12-01","BOPGSTB":-63372},
      {"observation_date":"2006-01-01","BOPGSTB":-65861},
      {"observation_date":"2006-02-01","BOPGSTB":-61219},
      {"observation_date":"2006-03-01","BOPGSTB":-61223},
      {"observation_date":"2006-04-01","BOPGSTB":-61465},
      {"observation_date":"2006-05-01","BOPGSTB":-63654},
      {"observation_date":"2006-06-01","BOPGSTB":-62611},
      {"observation_date":"2006-07-01","BOPGSTB":-65727},
      {"observation_date":"2006-08-01","BOPGSTB":-67126},
      {"observation_date":"2006-09-01","BOPGSTB":-63934},
      {"observation_date":"2006-10-01","BOPGSTB":-58351},
      {"observation_date":"2006-11-01","BOPGSTB":-57728},
      {"observation_date":"2006-12-01","BOPGSTB":-60638},
      {"observation_date":"2007-01-01","BOPGSTB":-56803},
      {"observation_date":"2007-02-01","BOPGSTB":-57233},
      {"observation_date":"2007-03-01","BOPGSTB":-60865},
      {"observation_date":"2007-04-01","BOPGSTB":-59183},
      {"observation_date":"2007-05-01","BOPGSTB":-58350},
      {"observation_date":"2007-06-01","BOPGSTB":-58749},
      {"observation_date":"2007-07-01","BOPGSTB":-58917},
      {"observation_date":"2007-08-01","BOPGSTB":-55802},
      {"observation_date":"2007-09-01","BOPGSTB":-56744},
      {"observation_date":"2007-10-01","BOPGSTB":-56284},
      {"observation_date":"2007-11-01","BOPGSTB":-59305},
      {"observation_date":"2007-12-01","BOPGSTB":-56848},
      {"observation_date":"2008-01-01","BOPGSTB":-59578},
      {"observation_date":"2008-02-01","BOPGSTB":-62453},
      {"observation_date":"2008-03-01","BOPGSTB":-58626},
      {"observation_date":"2008-04-01","BOPGSTB":-61951},
      {"observation_date":"2008-05-01","BOPGSTB":-60720},
      {"observation_date":"2008-06-01","BOPGSTB":-59235},
      {"observation_date":"2008-07-01","BOPGSTB":-65290},
      {"observation_date":"2008-08-01","BOPGSTB":-60677},
      {"observation_date":"2008-09-01","BOPGSTB":-58706},
      {"observation_date":"2008-10-01","BOPGSTB":-59078},
      {"observation_date":"2008-11-01","BOPGSTB":-43255},
      {"observation_date":"2008-12-01","BOPGSTB":-42034},
      {"observation_date":"2009-01-01","BOPGSTB":-37699},
      {"observation_date":"2009-02-01","BOPGSTB":-27195},
      {"observation_date":"2009-03-01","BOPGSTB":-28787},
      {"observation_date":"2009-04-01","BOPGSTB":-29023},
      {"observation_date":"2009-05-01","BOPGSTB":-24648},
      {"observation_date":"2009-06-01","BOPGSTB":-25923},
      {"observation_date":"2009-07-01","BOPGSTB":-32056},
      {"observation_date":"2009-08-01","BOPGSTB":-30357},
      {"observation_date":"2009-09-01","BOPGSTB":-33901},
      {"observation_date":"2009-10-01","BOPGSTB":-33486},
      {"observation_date":"2009-11-01","BOPGSTB":-36878},
      {"observation_date":"2009-12-01","BOPGSTB":-37770},
      {"observation_date":"2010-01-01","BOPGSTB":-36189},
      {"observation_date":"2010-02-01","BOPGSTB":-40015},
      {"observation_date":"2010-03-01","BOPGSTB":-38763},
      {"observation_date":"2010-04-01","BOPGSTB":-39865},
      {"observation_date":"2010-05-01","BOPGSTB":-40482},
      {"observation_date":"2010-06-01","BOPGSTB":-45705},
      {"observation_date":"2010-07-01","BOPGSTB":-39896},
      {"observation_date":"2010-08-01","BOPGSTB":-43962},
      {"observation_date":"2010-09-01","BOPGSTB":-42687},
      {"observation_date":"2010-10-01","BOPGSTB":-38883},
      {"observation_date":"2010-11-01","BOPGSTB":-36974},
      {"observation_date":"2010-12-01","BOPGSTB":-39984},
      {"observation_date":"2011-01-01","BOPGSTB":-46290},
      {"observation_date":"2011-02-01","BOPGSTB":-43148},
      {"observation_date":"2011-03-01","BOPGSTB":-42403},
      {"observation_date":"2011-04-01","BOPGSTB":-40925},
      {"observation_date":"2011-05-01","BOPGSTB":-45913},
      {"observation_date":"2011-06-01","BOPGSTB":-48083},
      {"observation_date":"2011-07-01","BOPGSTB":-44112},
      {"observation_date":"2011-08-01","BOPGSTB":-43099},
      {"observation_date":"2011-09-01","BOPGSTB":-41587},
      {"observation_date":"2011-10-01","BOPGSTB":-43596},
      {"observation_date":"2011-11-01","BOPGSTB":-45503},
      {"observation_date":"2011-12-01","BOPGSTB":-47466},
      {"observation_date":"2012-01-01","BOPGSTB":-48080},
      {"observation_date":"2012-02-01","BOPGSTB":-40603},
      {"observation_date":"2012-03-01","BOPGSTB":-47570},
      {"observation_date":"2012-04-01","BOPGSTB":-44597},
      {"observation_date":"2012-05-01","BOPGSTB":-43047},
      {"observation_date":"2012-06-01","BOPGSTB":-40811},
      {"observation_date":"2012-07-01","BOPGSTB":-40305},
      {"observation_date":"2012-08-01","BOPGSTB":-42094},
      {"observation_date":"2012-09-01","BOPGSTB":-36806},
      {"observation_date":"2012-10-01","BOPGSTB":-39498},
      {"observation_date":"2012-11-01","BOPGSTB":-43570},
      {"observation_date":"2012-12-01","BOPGSTB":-34743},
      {"observation_date":"2013-01-01","BOPGSTB":-38623},
      {"observation_date":"2013-02-01","BOPGSTB":-39383},
      {"observation_date":"2013-03-01","BOPGSTB":-32867},
      {"observation_date":"2013-04-01","BOPGSTB":-36687},
      {"observation_date":"2013-05-01","BOPGSTB":-40272},
      {"observation_date":"2013-06-01","BOPGSTB":-33019},
      {"observation_date":"2013-07-01","BOPGSTB":-34949},
      {"observation_date":"2013-08-01","BOPGSTB":-35141},
      {"observation_date":"2013-09-01","BOPGSTB":-38259},
      {"observation_date":"2013-10-01","BOPGSTB":-34544},
      {"observation_date":"2013-11-01","BOPGSTB":-32257},
      {"observation_date":"2013-12-01","BOPGSTB":-31952},
      {"observation_date":"2014-01-01","BOPGSTB":-35804},
      {"observation_date":"2014-02-01","BOPGSTB":-38455},
      {"observation_date":"2014-03-01","BOPGSTB":-39876},
      {"observation_date":"2014-04-01","BOPGSTB":-42370},
      {"observation_date":"2014-05-01","BOPGSTB":-38099},
      {"observation_date":"2014-06-01","BOPGSTB":-37413},
      {"observation_date":"2014-07-01","BOPGSTB":-37650},
      {"observation_date":"2014-08-01","BOPGSTB":-35432},
      {"observation_date":"2014-09-01","BOPGSTB":-40052},
      {"observation_date":"2014-10-01","BOPGSTB":-38980},
      {"observation_date":"2014-11-01","BOPGSTB":-38123},
      {"observation_date":"2014-12-01","BOPGSTB":-41369},
      {"observation_date":"2015-01-01","BOPGSTB":-37225},
      {"observation_date":"2015-02-01","BOPGSTB":-32548},
      {"observation_date":"2015-03-01","BOPGSTB":-47342},
      {"observation_date":"2015-04-01","BOPGSTB":-38486},
      {"observation_date":"2015-05-01","BOPGSTB":-36971},
      {"observation_date":"2015-06-01","BOPGSTB":-40990},
      {"observation_date":"2015-07-01","BOPGSTB":-38954},
      {"observation_date":"2015-08-01","BOPGSTB":-42908},
      {"observation_date":"2015-09-01","BOPGSTB":-40097},
      {"observation_date":"2015-10-01","BOPGSTB":-38808},
      {"observation_date":"2015-11-01","BOPGSTB":-38611},
      {"observation_date":"2015-12-01","BOPGSTB":-39323},
      {"observation_date":"2016-01-01","BOPGSTB":-38710},
      {"observation_date":"2016-02-01","BOPGSTB":-42010},
      {"observation_date":"2016-03-01","BOPGSTB":-35478},
      {"observation_date":"2016-04-01","BOPGSTB":-36346},
      {"observation_date":"2016-05-01","BOPGSTB":-37451},
      {"observation_date":"2016-06-01","BOPGSTB":-40160},
      {"observation_date":"2016-07-01","BOPGSTB":-38280},
      {"observation_date":"2016-08-01","BOPGSTB":-38623},
      {"observation_date":"2016-09-01","BOPGSTB":-35508},
      {"observation_date":"2016-10-01","BOPGSTB":-37438},
      {"observation_date":"2016-11-01","BOPGSTB":-42849},
      {"observation_date":"2016-12-01","BOPGSTB":-39741},
      {"observation_date":"2017-01-01","BOPGSTB":-41956},
      {"observation_date":"2017-02-01","BOPGSTB":-38385},
      {"observation_date":"2017-03-01","BOPGSTB":-39838},
      {"observation_date":"2017-04-01","BOPGSTB":-42831},
      {"observation_date":"2017-05-01","BOPGSTB":-42426},
      {"observation_date":"2017-06-01","BOPGSTB":-41057},
      {"observation_date":"2017-07-01","BOPGSTB":-41672},
      {"observation_date":"2017-08-01","BOPGSTB":-39763},
      {"observation_date":"2017-09-01","BOPGSTB":-39962},
      {"observation_date":"2017-10-01","BOPGSTB":-41268},
      {"observation_date":"2017-11-01","BOPGSTB":-43876},
      {"observation_date":"2017-12-01","BOPGSTB":-44808},
      {"observation_date":"2018-01-01","BOPGSTB":-45553},
      {"observation_date":"2018-02-01","BOPGSTB":-47062},
      {"observation_date":"2018-03-01","BOPGSTB":-41941},
      {"observation_date":"2018-04-01","BOPGSTB":-44681},
      {"observation_date":"2018-05-01","BOPGSTB":-39891},
      {"observation_date":"2018-06-01","BOPGSTB":-43010},
      {"observation_date":"2018-07-01","BOPGSTB":-47972},
      {"observation_date":"2018-08-01","BOPGSTB":-47815},
      {"observation_date":"2018-09-01","BOPGSTB":-48529},
      {"observation_date":"2018-10-01","BOPGSTB":-50381},
      {"observation_date":"2018-11-01","BOPGSTB":-47249},
      {"observation_date":"2018-12-01","BOPGSTB":-53134},
      {"observation_date":"2019-01-01","BOPGSTB":-46532},
      {"observation_date":"2019-02-01","BOPGSTB":-45455},
      {"observation_date":"2019-03-01","BOPGSTB":-46137},
      {"observation_date":"2019-04-01","BOPGSTB":-47873},
      {"observation_date":"2019-05-01","BOPGSTB":-49280},
      {"observation_date":"2019-06-01","BOPGSTB":-46816},
      {"observation_date":"2019-07-01","BOPGSTB":-46397},
      {"observation_date":"2019-08-01","BOPGSTB":-46610},
      {"observation_date":"2019-09-01","BOPGSTB":-42306},
      {"observation_date":"2019-10-01","BOPGSTB":-39424},
      {"observation_date":"2019-11-01","BOPGSTB":-36895},
      {"observation_date":"2019-12-01","BOPGSTB":-41681},
      {"observation_date":"2020-01-01","BOPGSTB":-41443},
      {"observation_date":"2020-02-01","BOPGSTB":-37485},
      {"observation_date":"2020-03-01","BOPGSTB":-41407},
      {"observation_date":"2020-04-01","BOPGSTB":-51703},
      {"observation_date":"2020-05-01","BOPGSTB":-53786},
      {"observation_date":"2020-06-01","BOPGSTB":-48906},
      {"observation_date":"2020-07-01","BOPGSTB":-58601},
      {"observation_date":"2020-08-01","BOPGSTB":-61457},
      {"observation_date":"2020-09-01","BOPGSTB":-56525},
      {"observation_date":"2020-10-01","BOPGSTB":-60580},
      {"observation_date":"2020-11-01","BOPGSTB":-63771},
      {"observation_date":"2020-12-01","BOPGSTB":-61388},
      {"observation_date":"2021-01-01","BOPGSTB":-61417},
      {"observation_date":"2021-02-01","BOPGSTB":-64065},
      {"observation_date":"2021-03-01","BOPGSTB":-64295},
      {"observation_date":"2021-04-01","BOPGSTB":-63753},
      {"observation_date":"2021-05-01","BOPGSTB":-64836},
      {"observation_date":"2021-06-01","BOPGSTB":-70080},
      {"observation_date":"2021-07-01","BOPGSTB":-67436},
      {"observation_date":"2021-08-01","BOPGSTB":-72423},
      {"observation_date":"2021-09-01","BOPGSTB":-74421},
      {"observation_date":"2021-10-01","BOPGSTB":-66049},
      {"observation_date":"2021-11-01","BOPGSTB":-80441},
      {"observation_date":"2021-12-01","BOPGSTB":-77887},
      {"observation_date":"2022-01-01","BOPGSTB":-82255},
      {"observation_date":"2022-02-01","BOPGSTB":-82123},
      {"observation_date":"2022-03-01","BOPGSTB":-95536},
      {"observation_date":"2022-04-01","BOPGSTB":-80405},
      {"observation_date":"2022-05-01","BOPGSTB":-79828},
      {"observation_date":"2022-06-01","BOPGSTB":-77509},
      {"observation_date":"2022-07-01","BOPGSTB":-65835},
      {"observation_date":"2022-08-01","BOPGSTB":-66507},
      {"observation_date":"2022-09-01","BOPGSTB":-66908},
      {"observation_date":"2022-10-01","BOPGSTB":-74997},
      {"observation_date":"2022-11-01","BOPGSTB":-62608},
      {"observation_date":"2022-12-01","BOPGSTB":-68374},
      {"observation_date":"2023-01-01","BOPGSTB":-66207},
      {"observation_date":"2023-02-01","BOPGSTB":-65938},
      {"observation_date":"2023-03-01","BOPGSTB":-54120},
      {"observation_date":"2023-04-01","BOPGSTB":-69008},
      {"observation_date":"2023-05-01","BOPGSTB":-62987},
      {"observation_date":"2023-06-01","BOPGSTB":-62398},
      {"observation_date":"2023-07-01","BOPGSTB":-62054},
      {"observation_date":"2023-08-01","BOPGSTB":-58080},
      {"observation_date":"2023-09-01","BOPGSTB":-59097},
      {"observation_date":"2023-10-01","BOPGSTB":-64158},
      {"observation_date":"2023-11-01","BOPGSTB":-64263},
      {"observation_date":"2023-12-01","BOPGSTB":-61283},
      {"observation_date":"2024-01-01","BOPGSTB":-63925},
      {"observation_date":"2024-02-01","BOPGSTB":-63253},
      {"observation_date":"2024-03-01","BOPGSTB":-61925},
      {"observation_date":"2024-04-01","BOPGSTB":-70870},
      {"observation_date":"2024-05-01","BOPGSTB":-70299},
      {"observation_date":"2024-06-01","BOPGSTB":-71344},
      {"observation_date":"2024-07-01","BOPGSTB":-77000},
      {"observation_date":"2024-08-01","BOPGSTB":-71161},
      {"observation_date":"2024-09-01","BOPGSTB":-83301},
      {"observation_date":"2024-10-01","BOPGSTB":-75788},
      {"observation_date":"2024-11-01","BOPGSTB":-79756},
      {"observation_date":"2024-12-01","BOPGSTB":-96849},
      {"observation_date":"2025-01-01","BOPGSTB":-124704},
      {"observation_date":"2025-02-01","BOPGSTB":-117069},
      {"observation_date":"2025-03-01","BOPGSTB":-132983},
      {"observation_date":"2025-04-01","BOPGSTB":-60341},
      {"observation_date":"2025-05-01","BOPGSTB":-66748},
      {"observation_date":"2025-06-01","BOPGSTB":-58697},
      {"observation_date":"2025-07-01","BOPGSTB":-75062},
      {"observation_date":"2025-08-01","BOPGSTB":-59642},
      {"observation_date":"2025-09-01","BOPGSTB":-59392},
      {"observation_date":"2025-10-01","BOPGSTB":-37376},
      {"observation_date":"2025-11-01","BOPGSTB":-63868},
      {"observation_date":"2025-12-01","BOPGSTB":-76078},
      {"observation_date":"2026-01-01","BOPGSTB":-52670},
      {"observation_date":"2026-02-01","BOPGSTB":-52500},
      {"observation_date":"2026-03-01","BOPGSTB":-53657},
      {"observation_date":"2026-04-01","BOPGSTB":-56224},
      {"observation_date":"2026-05-01","BOPGSTB":-75817},
      {"observation_date":"2026-06-01","BOPGSTB":-71905},
      {"observation_date":"2026-07-01","BOPGSTB":-88827},
      {"observation_date":"2026-08-01","BOPGSTB":-105341},
      {"observation_date":"2026-09-01","BOPGSTB":-104535},
      {"observation_date":"2026-10-01","BOPGSTB":-120267}
    ],
    englishTexts: {
      "title": "U.S. trade deficit jumps to $120.3 billion",
      "subtitle": "In October 2026, the deficit grew 15% from September.{br}The line shows monthly totals in billions of U.S. dollars.",
      "legendTitle": "",
      "comment": "",
      "footerCopyright": "© dataviz.ru, December 8, 2026",
      "footerSources": "Source: https://fred.stlouisfed.org/data/BOPGSTB, December 8, 2026, 7:53 a.m. CST",
      "axisTitleX": "Date",
      "axisTitleY": "Trade balance"
    },
    terms: {}
  }),
  larryEllison: example({
    names: {"ru":"Ларри Эллисон","en":"Larry Ellison"},
    state: {
      "chartType": "line",
      "csvFileName": "larry_ellison_bloomberg_chart_digitized.csv",
      "dataLocale": "ru-RU",
      "lineMissingValues": "gap",
      "fields": {
        "x": "date",
        "y": "net_worth_usd_billions",
        "series": "",
        "pointLabel": "",
        "pointSwapAxes": false
      },
      "texts": {
        "title": "Взлёты и падения Ларри Эллисона*",
        "subtitle": "Его состояние за 2026 год снизилось на 50,9%, а с исторического максимума в 2025 году на 65% ",
        "legendTitle": "",
        "comment": "* Ларри Эллисон — основатель и крупнейший акционер Oracle, компании, которая разрабатывает программное обеспечение для баз данных.",
        "footerCopyright": "© dataviz.ru, 2026",
        "footerSources": "Источник: bloomberg.com, 29.11.2026",
        "axisTitleX": "",
        "axisTitleY": "Млрд $ США"
      },
      "size": {
        "width": 640,
        "height": 640
      },
      "workspaceBg": {
        "color": "#e8e8e6",
        "opacity": 1
      },
      "docGrid": {
        "show": false,
        "color": "#c8c8c3",
        "opacity": 0.45,
        "cellSize": 10
      },
      "style": {
        "axisNumberFormat": {
          "decimal": ",",
          "separator": "auto"
        },
        "markColor": "#ef4e23",
        "backgroundColor": "#ffffff",
        "scheme": "observable10",
        "markStroke": {
          "show": false,
          "width": 1,
          "color": "#000000"
        },
        "strokeWidth": 2,
        "pointDiameter": 10,
        "lollipopStemWidth": 2,
        "lollipopHeadDiameter": 10,
        "areaOpacity": 0.45,
        "innerRadius": 0,
        "showLegend": true,
        "showPoints": false,
        "legend": {
          "markerShape": "circle",
          "markerFontSize": 15
        },
        "text": {
          "title": {
            "font": "'PT Sans', sans-serif",
            "size": 30,
            "color": "#000000",
            "opacity": 1,
            "weight": 700,
            "bold": true,
            "italic": false,
            "align": "left",
            "lineHeight": {
              "unit": "percent",
              "value": 100
            }
          },
          "subtitle": {
            "font": "'PT Sans', sans-serif",
            "size": 18,
            "color": "#000000",
            "opacity": 1,
            "weight": 400,
            "bold": false,
            "italic": false,
            "align": "left",
            "lineHeight": {
              "unit": "px",
              "value": 20
            }
          },
          "axisTitleX": {
            "font": "'PT Sans', sans-serif",
            "size": 15,
            "color": "#000000",
            "opacity": 1,
            "weight": 400,
            "bold": false,
            "italic": false,
            "align": "left",
            "lineHeight": {
              "unit": "percent",
              "value": 120
            }
          },
          "axisTitleY": {
            "font": "'PT Sans', sans-serif",
            "size": 15,
            "color": "#000000",
            "opacity": 1,
            "weight": 400,
            "bold": false,
            "italic": false,
            "align": "left",
            "lineHeight": {
              "unit": "percent",
              "value": 120
            }
          },
          "axisLabelX": {
            "font": "'PT Sans', sans-serif",
            "size": 12,
            "color": "#000000",
            "opacity": 1,
            "weight": 400,
            "bold": false,
            "italic": false,
            "align": "left",
            "lineHeight": {
              "unit": "percent",
              "value": 120
            }
          },
          "axisLabelY": {
            "font": "'PT Sans', sans-serif",
            "size": 12,
            "color": "#000000",
            "opacity": 1,
            "weight": 400,
            "bold": false,
            "italic": false,
            "align": "left",
            "lineHeight": {
              "unit": "percent",
              "value": 120
            }
          },
          "referenceLabelX": {
            "font": "'PT Sans', sans-serif",
            "size": 12,
            "color": "#000000",
            "opacity": 1,
            "weight": 400,
            "bold": false,
            "italic": false,
            "align": "left",
            "lineHeight": {
              "unit": "percent",
              "value": 120
            }
          },
          "referenceLabelY": {
            "font": "'PT Sans', sans-serif",
            "size": 12,
            "color": "#000000",
            "opacity": 1,
            "weight": 400,
            "bold": false,
            "italic": false,
            "align": "left",
            "lineHeight": {
              "unit": "percent",
              "value": 120
            }
          },
          "legendTitle": {
            "font": "'PT Sans', sans-serif",
            "size": 12,
            "color": "#000000",
            "opacity": 1,
            "weight": 400,
            "bold": false,
            "italic": false,
            "align": "left",
            "lineHeight": {
              "unit": "percent",
              "value": 120
            }
          },
          "legendLabel": {
            "font": "'PT Sans', sans-serif",
            "size": 15,
            "color": "#000000",
            "opacity": 1,
            "weight": 400,
            "bold": false,
            "italic": false,
            "align": "left",
            "lineHeight": {
              "unit": "percent",
              "value": 120
            }
          },
          "comment": {
            "font": "'PT Sans', sans-serif",
            "size": 15,
            "color": "#000000",
            "opacity": 1,
            "weight": 400,
            "bold": false,
            "italic": true,
            "align": "left",
            "lineHeight": {
              "unit": "percent",
              "value": 120
            }
          },
          "footer": {
            "font": "'PT Sans', sans-serif",
            "size": 15,
            "color": "#000000",
            "opacity": 1,
            "weight": 400,
            "bold": false,
            "italic": false,
            "align": "left",
            "lineHeight": {
              "unit": "px",
              "value": 20
            }
          },
          "valueLabel": {
            "font": "'PT Sans', sans-serif",
            "size": 15,
            "color": "#000000",
            "opacity": 1,
            "weight": 400,
            "bold": false,
            "italic": false,
            "align": "left",
            "lineHeight": {
              "unit": "percent",
              "value": 120
            }
          },
          "pointLabelName": {
            "font": "'PT Sans', sans-serif",
            "size": 15,
            "color": "#000000",
            "opacity": 1,
            "weight": 700,
            "bold": true,
            "italic": false,
            "align": "left",
            "lineHeight": {
              "unit": "percent",
              "value": 120
            }
          },
          "pointLabelSeries": {
            "font": "'PT Sans', sans-serif",
            "size": 15,
            "color": "#000000",
            "opacity": 1,
            "weight": 400,
            "bold": false,
            "italic": false,
            "align": "left",
            "lineHeight": {
              "unit": "percent",
              "value": 120
            }
          },
          "pointLabelX": {
            "font": "'PT Sans', sans-serif",
            "size": 15,
            "color": "#000000",
            "opacity": 1,
            "weight": 400,
            "bold": false,
            "italic": false,
            "align": "left",
            "lineHeight": {
              "unit": "percent",
              "value": 120
            }
          },
          "pointLabelY": {
            "font": "'PT Sans', sans-serif",
            "size": 15,
            "color": "#000000",
            "opacity": 1,
            "weight": 400,
            "bold": false,
            "italic": false,
            "align": "left",
            "lineHeight": {
              "unit": "percent",
              "value": 120
            }
          },
          "endName": {
            "font": "'PT Sans', sans-serif",
            "size": 15,
            "color": "#000000",
            "opacity": 1,
            "weight": 700,
            "bold": true,
            "italic": false,
            "align": "left",
            "lineHeight": {
              "unit": "percent",
              "value": 120
            }
          },
          "endValue": {
            "font": "'PT Sans', sans-serif",
            "size": 15,
            "color": "#000000",
            "opacity": 1,
            "weight": 400,
            "bold": false,
            "italic": false,
            "align": "left",
            "lineHeight": {
              "unit": "percent",
              "value": 120
            }
          }
        },
        "markOpacity": 1,
        "bgOpacity": 1,
        "legendMarkerSize": 11,
        "barGap": {
          "mode": "gap",
          "unit": "percent",
          "value": 60,
          "fixedWidth": 24
        },
        "colorMode": "scheme",
        "seriesColors": {},
        "seriesOpacity": {},
        "heatmap": {
          "colorMode": "scheme",
          "scheme": "viridis",
          "legendGradientLength": 200,
          "legendTitleShow": true,
          "stops": [
            {
              "value": 0,
              "color": "#440154"
            },
            {
              "value": 50,
              "color": "#21908c"
            },
            {
              "value": 100,
              "color": "#fde725"
            }
          ]
        },
        "valueLabels": {
          "show": false,
          "position": "top_out",
          "offsetX": 0,
          "offsetY": 0,
          "marker": false,
          "markerSize": 6,
          "markerStroke": false,
          "markerStrokeColor": "#ffffff",
          "markerStrokeWidth": 1,
          "markerStrokeOpacity": 1,
          "point": {
            "showName": true,
            "showSeries": true,
            "showX": true,
            "showY": true,
            "valuesOnly": false
          },
          "numberFormat": {
            "decimal": ",",
            "separator": "auto",
            "grouping": true,
            "preset": "auto",
            "custom": "",
            "prefix": "",
            "suffix": ""
          }
        },
        "pointProjections": {
          "x": {
            "show": false,
            "color": "#ef4e23",
            "width": 1,
            "opacity": 0.85
          },
          "y": {
            "show": false,
            "color": "#ef4e23",
            "width": 1,
            "opacity": 0.85
          }
        },
        "endMarkers": {
          "showName": false,
          "showValue": true,
          "name": {
            "dx": 6,
            "dy": 0
          },
          "value": {
            "dx": 6,
            "dy": 0,
            "numberFormat": {
              "preset": "auto",
              "custom": "",
              "prefix": "$",
              "suffix": "млрд"
            }
          },
          "left": {
            "label": false,
            "marker": false,
            "markerSize": 10,
            "markerStroke": false,
            "markerStrokeColor": "#ffffff",
            "markerStrokeWidth": 1,
            "markerStrokeOpacity": 1,
            "labelOverrides": []
          },
          "right": {
            "label": true,
            "marker": true,
            "markerSize": 10,
            "markerStroke": false,
            "markerStrokeColor": "#ffffff",
            "markerStrokeWidth": 1,
            "markerStrokeOpacity": 1,
            "labelOverrides": []
          }
        },
        "axes": {
          "x": {
            "position": "bottom",
            "title": {
              "show": true,
              "gap": 9,
              "align": "center"
            },
            "line": {
              "show": true,
              "color": "#000000",
              "width": 1,
              "opacity": 1
            },
            "ticks": {
              "show": false,
              "width": 1,
              "length": 5,
              "step": null
            },
            "labels": {
              "show": true,
              "padding": 5,
              "skip": 0,
              "divisions": 5,
              "anchor": "last",
              "numericStep": null,
              "numericTicks": "",
              "timeTicks": "2014-01-01;2017-01-01;2020-01-01;2023-01-01;2026-01-01;",
              "angle": 0,
              "timeFormat": "year",
              "customTimeFormat": "",
              "numberFormat": {
                "preset": "auto",
                "custom": "",
                "prefix": "",
                "suffix": ""
              }
            },
            "referenceLines": {
              "min": false,
              "max": false,
              "mean": false,
              "median": false,
              "zero": false,
              "opacity": 0.55,
              "showLabels": true,
              "labelPosition": "rightTop",
              "custom": []
            },
            "grid": {
              "show": true,
              "color": "#000000",
              "width": 1,
              "opacity": 0.1
            },
            "range": {
              "min": null,
              "max": null,
              "start": "",
              "end": ""
            }
          },
          "y": {
            "position": "left",
            "title": {
              "show": true,
              "gap": 9
            },
            "line": {
              "show": false,
              "color": "#000000",
              "width": 1,
              "opacity": 1
            },
            "ticks": {
              "show": false,
              "width": 1,
              "length": 5,
              "step": null
            },
            "labels": {
              "show": true,
              "padding": 5,
              "skip": 0,
              "divisions": 5,
              "anchor": "last",
              "numericStep": null,
              "numericTicks": "",
              "timeTicks": "",
              "angle": 0,
              "timeFormat": "auto",
              "customTimeFormat": "",
              "numberFormat": {
                "preset": "auto",
                "custom": "",
                "prefix": "",
                "suffix": ""
              }
            },
            "referenceLines": {
              "min": false,
              "max": true,
              "mean": false,
              "median": false,
              "zero": false,
              "opacity": 0.55,
              "showLabels": true,
              "labelPosition": "leftBottom",
              "custom": []
            },
            "grid": {
              "show": true,
              "color": "#000000",
              "width": 1,
              "opacity": 0.1
            },
            "range": {
              "min": null,
              "max": null,
              "start": "",
              "end": ""
            }
          }
        },
        "plotArea": {
          "fillEnabled": false,
          "fillColor": "#f6f6f5",
          "fillOpacity": 1,
          "borderEnabled": false,
          "borderColor": "#000000",
          "borderOpacity": 0.1,
          "borderWidth": 1
        },
        "padding": {
          "chart": {
            "top": 24,
            "right": 30,
            "bottom": 19,
            "left": 30
          },
          "plot": {
            "top": 0,
            "right": 0,
            "bottom": 0,
            "left": 0
          },
          "title": {
            "top": 0,
            "between": 10,
            "bottom": 27
          },
          "legend": {
            "top": 5,
            "titleGap": 10,
            "bottom": 15
          },
          "comment": {
            "top": 15,
            "bottom": 0
          },
          "footer": {
            "top": 11,
            "bottom": 7
          }
        }
      },
      "csv": {
        "delimiter": ",",
        "decimal": ""
      }
    },
    rows: [
      {"date":"2012-03-09","net_worth_usd_billions":38,"method":"digitized_screenshot"},
      {"date":"2012-05-23","net_worth_usd_billions":33,"method":"digitized_screenshot"},
      {"date":"2012-08-06","net_worth_usd_billions":41,"method":"digitized_screenshot"},
      {"date":"2012-10-07","net_worth_usd_billions":35,"method":"digitized_screenshot"},
      {"date":"2012-11-26","net_worth_usd_billions":38,"method":"digitized_screenshot"},
      {"date":"2013-03-06","net_worth_usd_billions":42,"method":"digitized_screenshot"},
      {"date":"2013-06-01","net_worth_usd_billions":37,"method":"digitized_screenshot"},
      {"date":"2013-08-15","net_worth_usd_billions":41,"method":"digitized_screenshot"},
      {"date":"2013-10-29","net_worth_usd_billions":38,"method":"digitized_screenshot"},
      {"date":"2014-01-24","net_worth_usd_billions":43,"method":"digitized_screenshot"},
      {"date":"2014-05-04","net_worth_usd_billions":45,"method":"digitized_screenshot"},
      {"date":"2014-07-18","net_worth_usd_billions":43,"method":"digitized_screenshot"},
      {"date":"2014-09-06","net_worth_usd_billions":48,"method":"digitized_screenshot"},
      {"date":"2014-11-07","net_worth_usd_billions":43,"method":"digitized_screenshot"},
      {"date":"2015-01-09","net_worth_usd_billions":49,"method":"digitized_screenshot"},
      {"date":"2015-03-12","net_worth_usd_billions":47,"method":"digitized_screenshot"},
      {"date":"2015-05-14","net_worth_usd_billions":48,"method":"digitized_screenshot"},
      {"date":"2015-07-15","net_worth_usd_billions":43,"method":"digitized_screenshot"},
      {"date":"2015-10-10","net_worth_usd_billions":38,"method":"digitized_screenshot"},
      {"date":"2015-11-29","net_worth_usd_billions":42,"method":"digitized_screenshot"},
      {"date":"2016-02-12","net_worth_usd_billions":38,"method":"digitized_screenshot"},
      {"date":"2016-04-14","net_worth_usd_billions":43,"method":"digitized_screenshot"},
      {"date":"2016-06-03","net_worth_usd_billions":41,"method":"digitized_screenshot"},
      {"date":"2016-08-17","net_worth_usd_billions":45,"method":"digitized_screenshot"},
      {"date":"2016-10-31","net_worth_usd_billions":41,"method":"digitized_screenshot"},
      {"date":"2017-01-14","net_worth_usd_billions":43,"method":"digitized_screenshot"},
      {"date":"2017-03-30","net_worth_usd_billions":48,"method":"digitized_screenshot"},
      {"date":"2017-06-13","net_worth_usd_billions":48,"method":"digitized_screenshot"},
      {"date":"2017-08-14","net_worth_usd_billions":53,"method":"digitized_screenshot"},
      {"date":"2017-11-09","net_worth_usd_billions":53,"method":"digitized_screenshot"},
      {"date":"2017-12-29","net_worth_usd_billions":56,"method":"digitized_screenshot"},
      {"date":"2018-02-05","net_worth_usd_billions":51,"method":"digitized_screenshot"},
      {"date":"2018-04-08","net_worth_usd_billions":55,"method":"digitized_screenshot"},
      {"date":"2018-05-16","net_worth_usd_billions":50,"method":"digitized_screenshot"},
      {"date":"2018-07-17","net_worth_usd_billions":54,"method":"digitized_screenshot"},
      {"date":"2018-10-12","net_worth_usd_billions":54,"method":"digitized_screenshot"},
      {"date":"2018-12-14","net_worth_usd_billions":48,"method":"digitized_screenshot"},
      {"date":"2019-02-02","net_worth_usd_billions":54,"method":"digitized_screenshot"},
      {"date":"2019-04-05","net_worth_usd_billions":56,"method":"digitized_screenshot"},
      {"date":"2019-05-25","net_worth_usd_billions":54,"method":"digitized_screenshot"},
      {"date":"2019-07-14","net_worth_usd_billions":61,"method":"digitized_screenshot"},
      {"date":"2019-09-14","net_worth_usd_billions":57,"method":"digitized_screenshot"},
      {"date":"2019-11-28","net_worth_usd_billions":60,"method":"digitized_screenshot"},
      {"date":"2020-01-17","net_worth_usd_billions":60,"method":"digitized_screenshot"},
      {"date":"2020-02-23","net_worth_usd_billions":48,"method":"digitized_screenshot"},
      {"date":"2020-04-01","net_worth_usd_billions":60,"method":"digitized_screenshot"},
      {"date":"2020-06-02","net_worth_usd_billions":62,"method":"digitized_screenshot"},
      {"date":"2020-07-10","net_worth_usd_billions":66,"method":"digitized_screenshot"},
      {"date":"2020-08-29","net_worth_usd_billions":67,"method":"digitized_screenshot"},
      {"date":"2020-10-05","net_worth_usd_billions":72,"method":"digitized_screenshot"},
      {"date":"2020-11-12","net_worth_usd_billions":68,"method":"digitized_screenshot"},
      {"date":"2020-12-31","net_worth_usd_billions":78,"method":"digitized_screenshot"},
      {"date":"2021-03-04","net_worth_usd_billions":83,"method":"digitized_screenshot"},
      {"date":"2021-04-10","net_worth_usd_billions":92,"method":"digitized_screenshot"},
      {"date":"2021-05-30","net_worth_usd_billions":93,"method":"digitized_screenshot"},
      {"date":"2021-07-19","net_worth_usd_billions":101,"method":"digitized_screenshot"},
      {"date":"2021-09-07","net_worth_usd_billions":99,"method":"digitized_screenshot"},
      {"date":"2021-10-14","net_worth_usd_billions":109,"method":"digitized_screenshot"},
      {"date":"2021-11-21","net_worth_usd_billions":118,"method":"digitized_screenshot"},
      {"date":"2021-12-28","net_worth_usd_billions":109,"method":"digitized_screenshot"},
      {"date":"2022-02-04","net_worth_usd_billions":91,"method":"digitized_screenshot"},
      {"date":"2022-03-26","net_worth_usd_billions":101,"method":"digitized_screenshot"},
      {"date":"2022-05-15","net_worth_usd_billions":85,"method":"digitized_screenshot"},
      {"date":"2022-06-09","net_worth_usd_billions":80,"method":"digitized_screenshot"},
      {"date":"2022-07-28","net_worth_usd_billions":98,"method":"digitized_screenshot"},
      {"date":"2022-09-04","net_worth_usd_billions":92,"method":"digitized_screenshot"},
      {"date":"2022-10-24","net_worth_usd_billions":80,"method":"digitized_screenshot"},
      {"date":"2022-11-30","net_worth_usd_billions":95,"method":"digitized_screenshot"},
      {"date":"2023-01-07","net_worth_usd_billions":91,"method":"digitized_screenshot"},
      {"date":"2023-03-10","net_worth_usd_billions":106,"method":"digitized_screenshot"},
      {"date":"2023-04-17","net_worth_usd_billions":109,"method":"digitized_screenshot"},
      {"date":"2023-05-24","net_worth_usd_billions":121,"method":"digitized_screenshot"},
      {"date":"2023-06-18","net_worth_usd_billions":137,"method":"digitized_screenshot"},
      {"date":"2023-07-25","net_worth_usd_billions":131,"method":"digitized_screenshot"},
      {"date":"2023-09-01","net_worth_usd_billions":136,"method":"digitized_screenshot"},
      {"date":"2023-09-26","net_worth_usd_billions":120,"method":"digitized_screenshot"},
      {"date":"2023-11-02","net_worth_usd_billions":114,"method":"digitized_screenshot"},
      {"date":"2023-12-10","net_worth_usd_billions":128,"method":"digitized_screenshot"},
      {"date":"2024-01-16","net_worth_usd_billions":120,"method":"digitized_screenshot"},
      {"date":"2024-03-06","net_worth_usd_billions":131,"method":"digitized_screenshot"},
      {"date":"2024-04-12","net_worth_usd_billions":130,"method":"digitized_screenshot"},
      {"date":"2024-05-07","net_worth_usd_billions":138,"method":"digitized_screenshot"},
      {"date":"2024-06-14","net_worth_usd_billions":157,"method":"digitized_screenshot"},
      {"date":"2024-07-09","net_worth_usd_billions":148,"method":"digitized_screenshot"},
      {"date":"2024-08-03","net_worth_usd_billions":139,"method":"digitized_screenshot"},
      {"date":"2024-09-09","net_worth_usd_billions":178,"method":"digitized_screenshot"},
      {"date":"2024-10-17","net_worth_usd_billions":184,"method":"digitized_screenshot"},
      {"date":"2024-10-29","net_worth_usd_billions":202,"method":"digitized_screenshot"},
      {"date":"2024-11-23","net_worth_usd_billions":207,"method":"digitized_screenshot"},
      {"date":"2024-12-18","net_worth_usd_billions":185,"method":"digitized_screenshot"},
      {"date":"2025-01-12","net_worth_usd_billions":210,"method":"digitized_screenshot"},
      {"date":"2025-02-06","net_worth_usd_billions":203,"method":"digitized_screenshot"},
      {"date":"2025-02-18","net_worth_usd_billions":176,"method":"digitized_screenshot"},
      {"date":"2025-03-15","net_worth_usd_billions":145,"method":"digitized_screenshot"},
      {"date":"2025-04-09","net_worth_usd_billions":149,"method":"digitized_screenshot"},
      {"date":"2025-05-04","net_worth_usd_billions":186,"method":"digitized_screenshot"},
      {"date":"2025-05-29","net_worth_usd_billions":228,"method":"digitized_screenshot"},
      {"date":"2025-06-23","net_worth_usd_billions":252,"method":"digitized_screenshot"},
      {"date":"2025-07-06","net_worth_usd_billions":291,"method":"digitized_screenshot"},
      {"date":"2025-07-18","net_worth_usd_billions":306,"method":"digitized_screenshot"},
      {"date":"2025-07-31","net_worth_usd_billions":286,"method":"digitized_screenshot"},
      {"date":"2025-08-12","net_worth_usd_billions":304,"method":"digitized_screenshot"},
      {"date":"2025-08-30","net_worth_usd_billions":386,"method":"digitized_screenshot"},
      {"date":"2025-09-09","net_worth_usd_billions":377,"method":"digitized_screenshot"},
      {"date":"2025-09-25","net_worth_usd_billions":363,"method":"digitized_screenshot"},
      {"date":"2025-10-13","net_worth_usd_billions":285,"method":"digitized_screenshot"},
      {"date":"2025-11-07","net_worth_usd_billions":251,"method":"digitized_screenshot"},
      {"date":"2025-11-20","net_worth_usd_billions":279,"method":"digitized_screenshot"},
      {"date":"2025-12-15","net_worth_usd_billions":237,"method":"digitized_screenshot"},
      {"date":"2025-12-27","net_worth_usd_billions":249,"method":"digitized_screenshot"},
      {"date":"2026-01-09","net_worth_usd_billions":210,"method":"digitized_screenshot"},
      {"date":"2026-02-03","net_worth_usd_billions":190,"method":"digitized_screenshot"},
      {"date":"2026-02-15","net_worth_usd_billions":214,"method":"digitized_screenshot"},
      {"date":"2026-03-12","net_worth_usd_billions":188,"method":"digitized_screenshot"},
      {"date":"2026-03-25","net_worth_usd_billions":221,"method":"digitized_screenshot"},
      {"date":"2026-04-19","net_worth_usd_billions":247,"method":"digitized_screenshot"},
      {"date":"2026-05-14","net_worth_usd_billions":300,"method":"digitized_screenshot"},
      {"date":"2026-05-26","net_worth_usd_billions":257,"method":"digitized_screenshot"},
      {"date":"2026-06-08","net_worth_usd_billions":199,"method":"digitized_screenshot"},
      {"date":"2026-07-02","net_worth_usd_billions":179,"method":"digitized_screenshot"},
      {"date":"2026-07-15","net_worth_usd_billions":168,"method":"digitized_screenshot"},
      {"date":"2026-07-27","net_worth_usd_billions":203,"method":"digitized_screenshot"},
      {"date":"2026-08-21","net_worth_usd_billions":216,"method":"digitized_screenshot"},
      {"date":"2026-09-03","net_worth_usd_billions":193,"method":"digitized_screenshot"},
      {"date":"2026-09-15","net_worth_usd_billions":175,"method":"digitized_screenshot"},
      {"date":"2026-10-10","net_worth_usd_billions":156,"method":"digitized_screenshot"},
      {"date":"2026-10-23","net_worth_usd_billions":166,"method":"digitized_screenshot"},
      {"date":"2026-11-04","net_worth_usd_billions":146,"method":"digitized_screenshot"},
      {"date":"2026-11-23","net_worth_usd_billions":137,"method":"digitized_screenshot"}
    ],
    englishTexts: {
      "title": "The rise and fall of Larry Ellison’s fortune*",
      "subtitle": "His net worth fell 50.9% in 2026 and was down 65% from its 2025 record.",
      "legendTitle": "",
      "comment": "* Larry Ellison is the founder and largest shareholder of Oracle, a company that develops database software.",
      "footerCopyright": "© dataviz.ru, 2026",
      "footerSources": "Source: bloomberg.com, November 29, 2026",
      "axisTitleX": "",
      "axisTitleY": "Billions of U.S. dollars"
    },
    terms: {
      "млрд": " bn"
    }
  }),
    comparison: comparisonExample(false),
    comparisonPoints: comparisonExample(true),
    bubble: bubbleExample(),
    histogram: histogramExample()
  };
})();
