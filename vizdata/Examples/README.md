# Vizdata — CSV examples / Примеры CSV

[English](#english) · [Русский](#русский)

## English

[Local editor](../index.html) · [Editor guide](../README.md#english) · [Practice assignments](../Tasks/readme.md#english) · [Practice with answers](../help/index.html#en/practice)

These 22 numbered folders contain 50 sample datasets, with two to six examples per chart type. The sections follow the order of the **Chart type** menu. Each heading gives the folder number and the code to use in `chartType` for a generator job.

[Columns](#en-columns) · [Bars](#en-bars) · [Dumbbells](#en-dumbbells) · [Lollipops](#en-lollipops) · [Line and step charts](#en-lines) · [Area charts](#en-areas) · [Scatter plots](#en-points) · [Bubble charts](#en-bubbles) · [Heatmaps](#en-heatmaps) · [Histograms](#en-histograms)

Choose **Information designer** to access all the settings in these exercises. If you have closed the welcome dialog, change your role above **Charts**. The CSV files are in Russian. The field names and values below match the text you will see in the editor.

1. Choose **ENG** for the English interface. To read the numbers and dates in the files, open **Data → Data locale** and select **Russian (Russia)**.
2. Under **Charts → Chart type**, choose the chart named in the section heading.
3. Choose **Data → Load CSV** and open the file. All files in the numbered folders use UTF-8 with a byte order mark (BOM). Under **Source format**, check that **Field delimiter** is a semicolon and **Decimal separator** is a comma. Click **Apply**.
4. Under **Data → Field mapping**, match the columns to the **Fields** in your example. Categories go on X for columns and vertical lollipops, and on Y for bars and horizontal lollipops. When switching examples, turn off **Faceting** if you no longer need it.

**Check number recognition.** Under **Data → Data locale**, select **English (US)** and load “Air temperature” from [folder 13](#en-lines). The first reading, `-3,6`, stays left-aligned. Under **Source format**, set **Decimal separator** to a comma. The value becomes `-3.6` and moves to the right of the cell. Click **Apply** and switch the data locale back to Russian. The table and the downloaded CSV show `-3,6` again. The point stays in the same position on the chart.

**Check the [legends](../README.md#legend).** Open “Coffee shop revenue” from [folder 18](#en-bubbles) and map the fields as shown. Under **Legend** on the right, turn on both legends and both titles. Enter your own titles, then hide one. The other title and the labels should stay visible. Show the title again and click **↺ Reset to column name** next to each title in turn. The color legend should return to “Район” and the size legend to “Выручка, тысячи рублей”.

Change the color under **Text styles → Legend title**. Both titles should change color. Next, choose a different color under **Text styles → Legend text** and check the district names and the numbers by the circles. Use **Legend → Scale endpoint labels** to move the numbers. Heatmaps have a separate control under **Legend → Scale legend**.

<a id="en-columns"></a>

### 21 Column · `barSimple`

Assign one Y value to each X category. This chart has no **Series (color)** field. The **Default** template uses teal for positive columns and coral red for negative ones.

| Dataset | Rows | Fields | What to check |
|---|---:|---|---|
| [Change in subscriber count](21%20Столбчатая/01%20Изменение%20числа%20подписчиков.csv) | 6 | X — Месяц<br>Y — Прирост подписчиков | February (Фев) and May (Май) fall below zero. April (Апр) is exactly zero. Under **Fill and palette**, turn off **Highlight negative values**. All columns should now have the same color. |
| [Library visits](21%20Столбчатая/02%20Посещения%20библиотеки.csv) | 7 | X — День недели<br>Y — Число посещений | The days run from Monday (Пн) to Sunday (Вс). Saturday (Сб) has the tallest column. Enabling highlighting leaves positive values unchanged. |

### 01 Grouped column · `bar`

| Dataset | Rows | Fields | What to check |
|---|---:|---|---|
| [Orders by channel](01%20Столбчатая%20с%20группировкой/01%20Заказы%20по%20каналам.csv) | 18 | Category — Месяц<br>Value — Число заказов<br>Series — Канал | Compare the three channels within each month. Under **Legend**, change the title and click **↺**. The title should revert to “Канал”. |
| [Budget balance](01%20Столбчатая%20с%20группировкой/02%20Баланс%20бюджета.csv) | 12 | Category — Месяц<br>Value — Сальдо бюджета, млн ₽ | Check that positive and negative columns extend in opposite directions from the zero line. |

### 02 Stacked column · `barStack`

| Dataset | Rows | Fields | What to check |
|---|---:|---|---|
| [Electricity generation](02%20Столбчатая%20с%20накоплением/01%20Выработка%20электроэнергии.csv) | 16 | Category — Квартал<br>Value — Выработка, млн кВт·ч<br>Series — Тип электростанции | Compare quarterly totals and the contributions of the four types of power plants. |
| [Application processing](02%20Столбчатая%20с%20накоплением/02%20Рассмотрение%20заявок.csv) | 21 | Category — День недели<br>Value — Число заявок<br>Series — Статус | There are no rejected applications (Отклонены) on Sunday (Вс). Compare the heights of the stacks across the week. |

### 03 100% stacked column · `barStackNorm`

| Dataset | Rows | Fields | What to check |
|---|---:|---|---|
| [Audience age groups](03%20Столбчатая%20нормированная/01%20Возраст%20зрителей.csv) | 24 | Category — Сеанс<br>Value — Число зрителей<br>Series — Возраст | Check that all screenings have columns of equal height even though the audience sizes differ. |
| [Payment methods](03%20Столбчатая%20нормированная/02%20Способы%20оплаты.csv) | 12 | Category — Квартал<br>Value — Число покупок<br>Series — Способ оплаты | Compare the shares of the three payment methods across quarters. |

### 08 Vertical bullet · `bullet`

| Dataset | Rows | Fields | What to check |
|---|---:|---|---|
| [Raw material processing](08%20Столбчатая%20с%20наложением%20%28Bullet%29/01%20Переработка%20сырья.csv) | 6 | Category — Месяц<br>In separate columns<br>**План (т)** and **Переработано (т)** | Choose two of the three numeric columns. Switch the target column **План (т)** to the forecast **Прогноз (т)**. Keep **Переработано (т)** for the actual volume. |
| [Change in output](08%20Столбчатая%20с%20наложением%20%28Bullet%29/02%20Изменение%20выпуска.csv) | 21 | Category — Линия<br>Value — Изменение выпуска, %<br>Series — Сценарий<br>In one column<br>**План** and **Факт** | Select two of the three scenarios. Check the columns on either side of zero. |

<a id="en-bars"></a>

### 22 Bar · `barhSimple`

Place long category names on Y and numbers on X. Each bar starts at zero. In a generator job, put the category column in `fields.x` and the numeric column in `fields.y`.

| Dataset | Rows | Fields | What to check |
|---|---:|---|---|
| [Variance from target](22%20Брусковая/01%20Отклонение%20от%20плана.csv) | 7 | X — Отклонение от плана, тысяч рублей<br>Y — Отдел | Enable **Highlight negative values** and change **Negative value color**. Only the three bars to the left of zero should change color. The board games department (Настольные игры) met its target exactly. |
| [Book loans by branch](22%20Брусковая/02%20Выдача%20книг%20по%20филиалам.csv) | 8 | X — Число выдач<br>Y — Раздел<br>Small multiples — Филиал | Set **Faceting** to **One-dimensional** and group by branch (Филиал). Compare the four sections in each branch on a shared scale. The bars have the same color in both panels. |

### 04 Grouped bar · `barh`

| Dataset | Rows | Fields | What to check |
|---|---:|---|---|
| [Museum attendance](04%20Брусковая%20с%20группировкой/01%20Посещаемость%20музеев.csv) | 8 | Category — Музей<br>Value — Число посетителей за год | Check how the long museum names fit on the vertical axis. |
| [Household expenses](04%20Брусковая%20с%20группировкой/02%20Расходы%20семей.csv) | 14 | Category — Статья расходов<br>Value — Расходы в месяц, тыс ₽<br>Series — Тип семьи | Compare the two household types for each spending category. |

### 05 Stacked bar · `barhStack`

| Dataset | Rows | Fields | What to check |
|---|---:|---|---|
| [Travel budget](05%20Брусковая%20с%20накоплением/01%20Бюджет%20поездки.csv) | 24 | Category — Направление<br>Value — Расходы на человека, тыс ₽<br>Series — Статья расходов | Compare the total cost of each trip and the breakdown of expenses. |
| [Order delivery time](05%20Брусковая%20с%20накоплением/02%20Время%20доставки%20заказа.csv) | 15 | Category — Способ доставки<br>Value — Время, ч<br>Series — Этап | Check the order of the stages and the totals for durations that include fractions of an hour. |

### 06 100% stacked bar · `barhStackNorm`

| Dataset | Rows | Fields | What to check |
|---|---:|---|---|
| [City park survey](06%20Брусковая%20нормированная/01%20Опрос%20о%20городском%20парке.csv) | 15 | Category — Что стоит улучшить<br>Value — Число ответов<br>Series — Ответ | Compare the shares of each response. Each bar adds up to 100%. |
| [Waste composition](06%20Брусковая%20нормированная/02%20Состав%20отходов.csv) | 24 | Category — Район<br>Value — Масса, т<br>Series — Материал | Compare the shares of each material across districts with different total amounts of waste. |

### 07 Horizontal bullet · `bulletH`

| Dataset | Rows | Fields | What to check |
|---|---:|---|---|
| [Book loans](07%20Брусковая%20с%20наложением%20%28Bullet%29/01%20Выдача%20книг.csv) | 7 | Category — Библиотека<br>In separate columns<br>**План (книг)** and **Выдано (книг)** | The two values coincide for the Набережная library. Reset the legend title to “План (книг) / Выдано (книг)”. Swap the series and check that the narrower bar stays on top. |
| [Bike rentals by district](07%20Брусковая%20с%20наложением%20%28Bullet%29/02%20Велопрокат%20по%20округам.csv) | 18 | Category — Велостанция<br>Value — Число прокатов<br>Series — Смена<br>In one column<br>**Утренняя** and **Вечерняя** | Use one-dimensional faceting by district (Округ). Compare the morning and evening shifts at all nine stations. |

<a id="en-dumbbells"></a>

### 09 Horizontal dumbbell · `dumbbellH`

| Dataset | Rows | Fields | What to check |
|---|---:|---|---|
| [Travel time](09%20Гантельная%20горизонтальная/01%20Время%20в%20пути.csv) | 8 | Category — Маршрут<br>In separate columns<br>**До (мин)** and **После (мин)** | Set **Connector → Line color** to **Higher value in each pair**. The points for bus 14 (Автобус № 14) overlap. |
| [Club attendance](09%20Гантельная%20горизонтальная/02%20Посещаемость%20кружков.csv) | 15 | Category — Кружок<br>Value — Число участников<br>Series — Смена<br>In one column<br>**Дневная** and **Вечерняя** | The chart shows 13 values at 12 positions. Both photography sessions (Фотография) have 14 participants, so their points overlap. Ceramics (Керамика), choir (Хор) and theater (Театр) each have one point. Zero values remain visible. |

In “Travel time”, choose **Shapes → First series → Point shape → Tick**. Set the width to 24 px. For the second series, choose **Circle** and set the diameter to 10 px. Both trips on bus 14 take 26 minutes, so the circle should sit at the center of the vertical tick.

### 10 Vertical dumbbell · `dumbbell`

| Dataset | Rows | Fields | What to check |
|---|---:|---|---|
| [Greenhouse humidity](10%20Гантельная%20вертикальная/01%20Влажность%20в%20оранжерее.csv) | 7 | Category — День недели<br>In separate columns<br>**Утром, %** and **Вечером, %** | The two readings are equal on Thursday (Чт). Swap the series and compare the color of the upper point. |
| [Temperature over three years](10%20Гантельная%20вертикальная/02%20Температура%20за%20три%20года.csv) | 36 | Category — Месяц<br>Value — Средняя температура, °C<br>Series — Год<br>In one column<br>**2022** and **2024** | Choose 2022 and 2024. The points coincide in June (Июн). Then replace one of the years with 2023. |

In “Greenhouse humidity”, choose **Tick** for both series. Set the first tick to 60% wide and 2 px thick, and the second to 30% wide and 4 px thick. Both readings on Thursday (Чт) are 68%, so the centers of the horizontal ticks should coincide.

<a id="en-lollipops"></a>

### 11 Lollipop horizontal · `lollipopH`

| Dataset | Rows | Fields | What to check |
|---|---:|---|---|
| [Support response times](11%20Леденцовая%20горизонтальная/01%20Время%20ответа%20поддержки.csv) | 8 | Category — Тема обращения<br>Value — Медианное время ответа, мин | Find the two topics with the same median response time. |
| [Change in demand](11%20Леденцовая%20горизонтальная/02%20Изменение%20спроса.csv) | 8 | Category — Товар<br>Value — Изменение продаж за год, %<br>Series — Отдел | For the three products with falling sales, the heads and stems to the left of zero share one color. Turn off highlighting to restore the department colors. |

In “Support response times”, choose **Shapes → Head shape → Tick**. Set the thickness to 2 px and the width to 60%. The vertical ticks for the two topics with the same response time should line up.

### 12 Lollipop vertical · `lollipop`

To check highlighting, open [Change in subscriber count](21%20Столбчатая/01%20Изменение%20числа%20подписчиков.csv). Select **Shapes → Head shape → Tick**. In February (Фев) and May (Май), the horizontal ticks and stems below zero use the negative value color. The April (Апр) tick stays at zero and retains the main color.

| Dataset | Rows | Fields | What to check |
|---|---:|---|---|
| [Ice thickness](12%20Леденцовая%20вертикальная/01%20Толщина%20льда.csv) | 11 | Category — Год<br>Value — Толщина льда в феврале, см | Check how the axis displays years as numerical categories. |
| [Monthly precipitation](12%20Леденцовая%20вертикальная/02%20Осадки%20по%20месяцам.csv) | 12 | Category — Месяц<br>Value — Осадки, мм<br>Series — Время года | Compare the months and check the colors for all four seasons. |

<a id="en-lines"></a>

### 13 Line · `line`

| Dataset | Rows | Fields | What to check |
|---|---:|---|---|
| [Orders by channel](13%20Линейный%20график/01%20Заказы%20по%20каналам.csv) | 24 | X — Начало недели<br>Y — Заказы<br>Series — Канал | Check that each channel has exactly one value per week. |
| [Air temperature](13%20Линейный%20график/02%20Температура%20воздуха.csv) | 12 | X — Время замера<br>Y — Температура воздуха, °C | The reading at 10:00 is zero. The reading at 14:00 is missing. Compare the timestamps in the table and the downloaded CSV as you switch from Russian (`16.03.2026 14:00`) to US English (`03/16/2026 2:00 PM`). |

### 14 Step line (before) · `lineStepBefore`

| Dataset | Rows | Fields | What to check |
|---|---:|---|---|
| [Shipping rates by weight](14%20Ступенчатый%20до%20значения/01%20Стоимость%20доставки%20по%20весу.csv) | 16 | X — Вес до, кг<br>Y — Стоимость доставки, ₽<br>Series — Способ доставки | Manually select **Способ доставки** under **Series (color)**. Each rate applies up to the specified weight. |
| [Parking fees](14%20Ступенчатый%20до%20значения/02%20Плата%20за%20парковку.csv) | 9 | X — Стоянка до (мин)<br>Y — Плата за парковку (₽) | Check that the first 15 minutes are free and the fees change at each subsequent threshold. |

### 15 Step line (after) · `lineStepAfter`

| Dataset | Rows | Fields | What to check |
|---|---:|---|---|
| [Discounts by purchase amount](15%20Ступенчатый%20после%20значения/01%20Скидки%20от%20суммы%20покупки.csv) | 8 | X — Сумма покупки от (₽)<br>Y — Скидка (%) | Each discount starts at the stated amount. Compare the step positions with **Step line (before)**. |
| [Open checkouts throughout the day](15%20Ступенчатый%20после%20значения/02%20Работа%20касс%20в%20течение%20дня.csv) | 14 | X — Начало смены<br>Y — Открытые кассы<br>Series — Магазин | Track how the number of open checkouts changes at the start of each shift. |

<a id="en-areas"></a>

### 16 Stacked area · `area`

| Dataset | Rows | Fields | What to check |
|---|---:|---|---|
| [Electricity generation](16%20Площадная%20с%20накоплением/01%20Выработка%20электроэнергии.csv) | 24 | X — Месяц<br>Y — Выработка, МВт·ч<br>Series — Тип станции | Compare total generation over time and the contributions of the three types of power plants. |
| [Payment methods](16%20Площадная%20с%20накоплением/02%20Способы%20оплаты.csv) | 18 | X — Месяц<br>Y — Доля покупок, %<br>Series — Способ оплаты | The shares in the data add up to 100% each month. Check the top edge of the stacked area. |

<a id="en-points"></a>

### 17 Scatter · `point`

| Dataset | Rows | Fields | What to check |
|---|---:|---|---|
| [Deliveries by district](17%20Точечная/01%20Доставка%20по%20районам.csv) | 12 | X — Расстояние, км<br>Y — Время доставки, мин<br>Label — Район | Turn on point labels and check the district names. |
| [Apartment size and price](17%20Точечная/02%20Площадь%20и%20цена%20квартир.csv) | 12 | X — Площадь, м²<br>Y — Цена, млн ₽<br>Color — Тип дома<br>Label — Квартира | Check the apartment labels and the grouping by building type. |

To compare prices by building type, set X to **Тип дома** and Y to **Цена, млн ₽**. Under **Shapes → Point shape**, choose **Tick**. Each horizontal tick shows the price of one apartment. Turn on **Swap X and Y axes** to make the ticks vertical.

<a id="en-bubbles"></a>

### 18 Bubble · `bubble`

| Dataset | Rows | Fields | What to check |
|---|---:|---|---|
| [Coffee shop revenue](18%20Пузырьковая/01%20Выручка%20кофеен.csv) | 10 | X — Посетители<br>Y — Заказы<br>Size — Выручка, тысячи рублей<br>Color — Район<br>Label — Кофейня | Turn on both legends. The default gap is 20 px. Place the legends side by side and set **Gap between legends** to 24 px. Save and reopen the project. The gap should still be 24 px. |
| [Streaming service views](18%20Пузырьковая/02%20Просмотры%20видеосервисов.csv) | 7 | X — Доля платных зрителей, %<br>Y — Оценка из 5<br>Size — Просмотры за месяц<br>Label — Видеосервис | Check the long labels from 123 456 789 to 2 345 678 901, including the **On either side** position. |
| [Course applications](18%20Пузырьковая/03%20Заявки%20на%20курсы.csv) | 12 | X — Длительность, ч<br>Y — Оценка из 5<br>Size — Заявки<br>Color — Направление<br>Label — Курс | Change the canvas width and compare how the 12 names wrap in the color legend. |
| [Classroom capacity](18%20Пузырьковая/04%20Вместимость%20аудиторий.csv) | 6 | X — Длина, м<br>Y — Ширина, м<br>Size — Число мест<br>Label — Аудитория | All rooms seat 40 people. The size legend should show one circle and one label. |
| [Parcels by season](18%20Пузырьковая/05%20Посылки%20по%20сезонам.csv) | 16 | X — Отправлено посылок<br>Y — Выдано посылок<br>Size — Вес отправлений, кг<br>Color — Зона<br>Label — Пункт выдачи | Use one-dimensional faceting by season (Сезон). All circles representing 40 kg should be the same size across panels. |
| [Routes with missing data](18%20Пузырьковая/06%20Маршруты%20с%20пропусками.csv) | 8 | X — Расстояние, км<br>Y — Время, мин<br>Size — Пассажиры<br>Label — Маршрут | Only three of the eight rows appear. The others have a missing coordinate or a size that is missing, zero or negative. |

<a id="en-heatmaps"></a>

### 19 Heatmap · `heatmap`

Under **Shapes**, set **Cell gap** to 4 px and **Corner radius** to 8 px. Check that the corners are rounded and the gaps between rows and columns are equal. Reset both values to **0 px**. The cells should touch again and have square corners.

| Dataset | Rows | Fields | What to check |
|---|---:|---|---|
| [Visitors by time of day](19%20Тепловая%20карта/01%20Посетители%20по%20времени%20суток.csv) | 20 | Columns — День недели<br>Rows — Время<br>Color — Посетители | Check the grid of 20 cells. Under **Legend → Scale legend**, set the gradient width to 240 px. Try all three positions in **Scale endpoint labels** for the labels 0 and 150. Reset the legend title. It should read “Посетители”. |
| [Branch profits](19%20Тепловая%20карта/02%20Прибыль%20филиалов.csv) | 16 | Columns — Квартал<br>Rows — Филиал<br>Color — Прибыль или убыток, ₽ | Check labels of different lengths for positive and negative amounts. Try a custom gradient with a neutral color at zero. |

<a id="en-histograms"></a>

### 20 Histogram · `histogram`

Each row represents one observation. Select a numeric column and the editor counts the observations in each bin. Every bin includes its left edge. Only the last bin includes its right edge. The table lists counts from left to right.

| Dataset | Rows | Fields | What to check |
|---|---:|---|---|
| [Test scores](20%20Гистограмма/01%20Баллы%20за%20тест.csv) | 26 | Value — Баллы за тест | Set **5 bins** from 0 to 100. The counts should be **3, 5, 6, 7, 5**. Both scores of 20 go into the second bin and both scores of 100 into the last. |
| [Temperature change](20%20Гистограмма/02%20Изменение%20температуры.csv) | 20 | Value — Изменение температуры, °C | Set **Bin width** to 0.5 (`0,5` in the Russian locale). You should see six bins from −1.5 to 1.5 with counts of **2, 3, 4, 6, 2, 3**. Both zeros go into the fourth bin. |
| [Delivery time](20%20Гистограмма/03%20Время%20доставки.csv) | 21 | Value — Время доставки, мин<br>Small multiples — Зона | Under **Define bins**, choose **Manually** and enter `0; 15; 30; 60; 90` in **Bin edges**. Use one-dimensional faceting by zone (Зона). Expect **3, 4, 2, 0** for the center (Центр) and **0, 2, 5, 3** for the outskirts (Окраина). The two missing values are excluded. |
| [Participant ages](20%20Гистограмма/04%20Возраст%20участников.csv) | 50 | Only column — Возраст (лет) | Try **5 bins**, a **bin width of 10**, then the **bin edges** `20; 30; 40; 50; 60; 70`. Each method should give **6, 11, 16, 10, 7**. Under **Shapes**, set the gap to 0 px. Adjacent columns should touch. |

---

## Русский

[Локальный редактор](../index.html) · [Руководство](../README.md#русский) · [Задания с ТЗ](../Tasks/readme.md#русский) · [Практикум с ответами](../help/index.html#ru/practice)

В 22 пронумерованных папках собраны 50 таблиц с условными данными. Для каждого типа диаграммы есть от двух до шести примеров. Разделы идут в порядке меню **Вид графика**. Номер в заголовке указывает на папку с CSV, а код подходит для поля `chartType` в задании генератора.

[Столбчатые](#columns) · [Брусковые](#bars) · [Гантельные](#dumbbells) · [Леденцовые](#lollipops) · [Линейные и ступенчатые](#lines) · [Площадные](#areas) · [Точечные](#points) · [Пузырьковые](#bubbles) · [Тепловые карты](#heatmaps) · [Гистограммы](#histograms)

Чтобы видеть все настройки из упражнений, выберите роль **Информационный дизайнер**. Если окно приветствия уже закрыто, смените роль над разделом **Диаграммы**.

1. Для русского интерфейса нажмите **RUS**. Для распознавания чисел и дат откройте **Данные → Локаль данных** и выберите **Русская (Россия)**.
2. Откройте **Диаграммы → Вид графика** и выберите тип из заголовка раздела.
3. Нажмите **Данные → Загрузить CSV** и выберите файл. Все таблицы в пронумерованных папках записаны в UTF-8 с BOM. В блоке **Формат исходных данных** проверьте, что поля разделены точкой с запятой, а десятичный знак — запятая. Нажмите **Применить**.
4. Сверьте **Данные → Сопоставление полей** со столбцом «Поля» в выбранном примере. В столбчатых и вертикальных леденцовых диаграммах категория идёт по X, в брусковых и горизонтальных леденцовых — по Y. При переходе между примерами отключайте фасетирование, если оно больше не нужно.

**Проверка распознавания чисел.** Откройте **Данные → Локаль данных**, выберите **Английская (США)** и загрузите таблицу «Температура воздуха» из [папки 13](#lines). В первой строке `-3,6` останется слева. В группе **Формат исходных данных** выберите запятую в поле **Десятичный знак**. Число примет вид `-3.6` и сдвинется к правому краю ячейки. Нажмите **Применить** и верните русскую локаль. В таблице и скачанном CSV снова будет `-3,6`. Положение точки на графике сохранится.

**Проверка [легенд](../README.md#легенда).** Откройте таблицу «Выручка кофеен» из [папки 18](#bubbles) и сопоставьте поля по примеру. В разделе **Легенда** справа включите обе легенды и оба заголовка. Введите свои названия, затем скройте один заголовок. Второй заголовок и подписи должны остаться видимыми. Снова включите заголовок и нажмите **↺ Вернуть имя столбца** рядом с каждым полем по очереди. Для цветов вернётся «Район», для размеров — «Выручка, тысячи рублей».

Измените цвет в **Надписи → Заголовок легенды**. Он должен измениться у обоих заголовков. Затем задайте другой цвет в **Надписи → Текст легенды** и проверьте названия районов и числа у кругов. Положение чисел у кругов меняется в **Легенда → Крайние значения шкалы**. Для тепловой карты есть отдельная настройка в **Легенда → Легенда шкалы**.

<a id="columns"></a>

### 21 Столбчатая · `barSimple`

Для каждого названия по X укажите одно число по Y. Поля **Ряд / серия (цвет)** у этого типа нет. В шаблоне **Стандартный** положительные столбцы бирюзовые, отрицательные — кораллово-красные.

| Таблица | Строк | Поля | Что проверить |
|---|---:|---|---|
| [Изменение числа подписчиков](21%20Столбчатая/01%20Изменение%20числа%20подписчиков.csv) | 6 | X — Месяц<br>Y — Прирост подписчиков | Февраль и май ниже нуля, в апреле прирост равен нулю. В разделе **Заливка и палитра** отключите **Подсвечивать отрицательные значения**. Все столбцы станут одного цвета. |
| [Посещения библиотеки](21%20Столбчатая/02%20Посещения%20библиотеки.csv) | 7 | X — День недели<br>Y — Число посещений | Дни идут с понедельника по воскресенье. Самый высокий столбец соответствует субботе. Включение подсветки не меняет цвет положительных значений. |

### 01 Столбчатая с группировкой · `bar`

| Таблица | Строк | Поля | Что проверить |
|---|---:|---|---|
| [Заказы по каналам](01%20Столбчатая%20с%20группировкой/01%20Заказы%20по%20каналам.csv) | 18 | Категория — Месяц<br>Значение — Число заказов<br>Ряд — Канал | Сравните три канала внутри каждого месяца. В разделе **Легенда** измените заголовок и нажмите **↺**. Должно вернуться название «Канал». |
| [Баланс бюджета](01%20Столбчатая%20с%20группировкой/02%20Баланс%20бюджета.csv) | 12 | Категория — Месяц<br>Значение — Сальдо бюджета, млн ₽ | Убедитесь, что положительные и отрицательные столбцы расходятся от нулевой линии. |

### 02 Столбчатая с накоплением · `barStack`

| Таблица | Строк | Поля | Что проверить |
|---|---:|---|---|
| [Выработка электроэнергии](02%20Столбчатая%20с%20накоплением/01%20Выработка%20электроэнергии.csv) | 16 | Категория — Квартал<br>Значение — Выработка, млн кВт·ч<br>Ряд — Тип электростанции | Сравните квартальные итоги и вклад четырёх типов станций. |
| [Рассмотрение заявок](02%20Столбчатая%20с%20накоплением/02%20Рассмотрение%20заявок.csv) | 21 | Категория — День недели<br>Значение — Число заявок<br>Ряд — Статус | В воскресенье нет отклонённых заявок. Сравните высоту групп за неделю. |

### 03 Столбчатая нормированная · `barStackNorm`

| Таблица | Строк | Поля | Что проверить |
|---|---:|---|---|
| [Возраст зрителей](03%20Столбчатая%20нормированная/01%20Возраст%20зрителей.csv) | 24 | Категория — Сеанс<br>Значение — Число зрителей<br>Ряд — Возраст | Проверьте, что у всех сеансов одна высота при разном числе зрителей. |
| [Способы оплаты](03%20Столбчатая%20нормированная/02%20Способы%20оплаты.csv) | 12 | Категория — Квартал<br>Значение — Число покупок<br>Ряд — Способ оплаты | Сравните доли трёх способов оплаты по кварталам. |

### 08 Столбчатая с наложением (Bullet) · `bullet`

| Таблица | Строк | Поля | Что проверить |
|---|---:|---|---|
| [Переработка сырья](08%20Столбчатая%20с%20наложением%20%28Bullet%29/01%20Переработка%20сырья.csv) | 6 | Категория — Месяц<br>В отдельных столбцах<br>**План (т)** и **Переработано (т)** | Выберите два из трёх столбцов. Замените план прогнозом, оставив фактический объём. |
| [Изменение выпуска](08%20Столбчатая%20с%20наложением%20%28Bullet%29/02%20Изменение%20выпуска.csv) | 21 | Категория — Линия<br>Значение — Изменение выпуска, %<br>Ряд — Сценарий<br>В одном столбце<br>**План** и **Факт** | Выберите два из трёх сценариев. Проверьте столбцы по разные стороны нуля. |

<a id="bars"></a>

### 22 Брусковая · `barhSimple`

Расположите длинные названия по Y, а числа по X. Каждый брусок начинается от нуля. В задании генератора передайте название в `fields.x`, число в `fields.y`.

| Таблица | Строк | Поля | Что проверить |
|---|---:|---|---|
| [Отклонение от плана](22%20Брусковая/01%20Отклонение%20от%20плана.csv) | 7 | X — Отклонение от плана, тысяч рублей<br>Y — Отдел | Включите **Подсвечивать отрицательные значения** и измените **Цвет отрицательных значений**. Перекрасятся только три бруска слева от нуля. Отдел настольных игр выполнил план точно. |
| [Выдача книг по филиалам](22%20Брусковая/02%20Выдача%20книг%20по%20филиалам.csv) | 8 | X — Число выдач<br>Y — Раздел<br>Фасеты — Филиал | Включите одномерное фасетирование по филиалу. Сравните четыре раздела в каждом филиале на общей шкале. Цвет брусков в обоих фасетах одинаков. |

### 04 Брусковая с группировкой · `barh`

| Таблица | Строк | Поля | Что проверить |
|---|---:|---|---|
| [Посещаемость музеев](04%20Брусковая%20с%20группировкой/01%20Посещаемость%20музеев.csv) | 8 | Категория — Музей<br>Значение — Число посетителей за год | Проверьте размещение длинных подписей по вертикальной оси. |
| [Расходы семей](04%20Брусковая%20с%20группировкой/02%20Расходы%20семей.csv) | 14 | Категория — Статья расходов<br>Значение — Расходы в месяц, тыс ₽<br>Ряд — Тип семьи | Сравните две группы семей по каждой статье расходов. |

### 05 Брусковая с накоплением · `barhStack`

| Таблица | Строк | Поля | Что проверить |
|---|---:|---|---|
| [Бюджет поездки](05%20Брусковая%20с%20накоплением/01%20Бюджет%20поездки.csv) | 24 | Категория — Направление<br>Значение — Расходы на человека, тыс ₽<br>Ряд — Статья расходов | Сравните полную стоимость поездки и состав расходов. |
| [Время доставки заказа](05%20Брусковая%20с%20накоплением/02%20Время%20доставки%20заказа.csv) | 15 | Категория — Способ доставки<br>Значение — Время, ч<br>Ряд — Этап | Проверьте порядок этапов и суммы дробных значений. |

### 06 Брусковая нормированная · `barhStackNorm`

| Таблица | Строк | Поля | Что проверить |
|---|---:|---|---|
| [Опрос о городском парке](06%20Брусковая%20нормированная/01%20Опрос%20о%20городском%20парке.csv) | 15 | Категория — Что стоит улучшить<br>Значение — Число ответов<br>Ряд — Ответ | Сравните доли ответов. Общая длина каждого бруска составляет 100%. |
| [Состав отходов](06%20Брусковая%20нормированная/02%20Состав%20отходов.csv) | 24 | Категория — Район<br>Значение — Масса, т<br>Ряд — Материал | Проверьте доли материалов при разном объёме отходов. |

### 07 Брусковая с наложением (Bullet) · `bulletH`

| Таблица | Строк | Поля | Что проверить |
|---|---:|---|---|
| [Выдача книг](07%20Брусковая%20с%20наложением%20%28Bullet%29/01%20Выдача%20книг.csv) | 7 | Категория — Библиотека<br>В отдельных столбцах<br>**План (книг)** и **Выдано (книг)** | У библиотеки «Набережная» значения совпадают. Сбросьте заголовок легенды до «План (книг) / Выдано (книг)». Поменяйте ряды местами и проверьте, что узкая полоса остаётся сверху. |
| [Велопрокат по округам](07%20Брусковая%20с%20наложением%20%28Bullet%29/02%20Велопрокат%20по%20округам.csv) | 18 | Категория — Велостанция<br>Значение — Число прокатов<br>Ряд — Смена<br>В одном столбце<br>**Утренняя** и **Вечерняя** | Включите одномерное фасетирование по полю «Округ». Сравните смены на девяти станциях. |

<a id="dumbbells"></a>

### 09 Гантельная горизонтальная · `dumbbellH`

| Таблица | Строк | Поля | Что проверить |
|---|---:|---|---|
| [Время в пути](09%20Гантельная%20горизонтальная/01%20Время%20в%20пути.csv) | 8 | Категория — Маршрут<br>В отдельных столбцах<br>**До (мин)** и **После (мин)** | Задайте соединителю цвет большего значения. У маршрута № 14 точки совпадают. |
| [Посещаемость кружков](09%20Гантельная%20горизонтальная/02%20Посещаемость%20кружков.csv) | 15 | Категория — Кружок<br>Значение — Число участников<br>Ряд — Смена<br>В одном столбце<br>**Дневная** и **Вечерняя** | На диаграмме 13 значений в 12 позициях. У «Фотографии» в обеих сменах по 14 участников, поэтому точки совпадают. У керамики, хора и театра остаётся по одной точке. Нулевые значения сохраняются. |

В примере «Время в пути» выберите **Формы → Первый ряд → Форма точки → Штрих**. Задайте ширину 24 px. Для второго ряда выберите круг и задайте диаметр 10 px. У автобуса № 14 обе поездки занимают 26 минут, поэтому круг окажется в центре вертикального штриха.

### 10 Гантельная вертикальная · `dumbbell`

| Таблица | Строк | Поля | Что проверить |
|---|---:|---|---|
| [Влажность в оранжерее](10%20Гантельная%20вертикальная/01%20Влажность%20в%20оранжерее.csv) | 7 | Категория — День недели<br>В отдельных столбцах<br>**Утром, %** и **Вечером, %** | В четверг значения одинаковы. Поменяйте ряды местами и сравните цвет верхней точки. |
| [Температура за три года](10%20Гантельная%20вертикальная/02%20Температура%20за%20три%20года.csv) | 36 | Категория — Месяц<br>Значение — Средняя температура, °C<br>Ряд — Год<br>В одном столбце<br>**2022** и **2024** | Выберите 2022 и 2024 годы. В июне точки совпадают. Затем замените один из годов на 2023. |

В примере «Влажность в оранжерее» выберите штрихи для обоих рядов. Задайте первому ширину 60% и толщину 2 px, второму — 30% и 4 px. В четверг оба значения равны 68%, поэтому середины горизонтальных штрихов совпадут.

<a id="lollipops"></a>

### 11 Леденцовая горизонтальная · `lollipopH`

| Таблица | Строк | Поля | Что проверить |
|---|---:|---|---|
| [Время ответа поддержки](11%20Леденцовая%20горизонтальная/01%20Время%20ответа%20поддержки.csv) | 8 | Категория — Тема обращения<br>Значение — Медианное время ответа, мин | Найдите две темы с одинаковым временем ответа. |
| [Изменение спроса](11%20Леденцовая%20горизонтальная/02%20Изменение%20спроса.csv) | 8 | Категория — Товар<br>Значение — Изменение продаж за год, %<br>Ряд — Отдел | У трёх товаров со спадом продаж головки и ножки слева от нуля выделены одним цветом. Отключите подсветку, чтобы вернуть им цвета отделов. |

В примере «Время ответа поддержки» выберите **Формы → Форма головки → Штрих**. Задайте толщину 2 px и ширину 60%. У двух тем с одинаковым временем ответа вертикальные штрихи окажутся на одной линии.

### 12 Леденцовая вертикальная · `lollipop`

Чтобы проверить подсветку, откройте [Изменение числа подписчиков](21%20Столбчатая/01%20Изменение%20числа%20подписчиков.csv). Выберите **Формы → Форма головки → Штрих**. В феврале и мае горизонтальные штрихи и ножки ниже нуля окрашены в цвет отрицательных значений. Штрих апреля остаётся на нуле и сохраняет основной цвет.

| Таблица | Строк | Поля | Что проверить |
|---|---:|---|---|
| [Толщина льда](12%20Леденцовая%20вертикальная/01%20Толщина%20льда.csv) | 11 | Категория — Год<br>Значение — Толщина льда в феврале, см | Проверьте, как на оси расположены числовые категории годов. |
| [Осадки по месяцам](12%20Леденцовая%20вертикальная/02%20Осадки%20по%20месяцам.csv) | 12 | Категория — Месяц<br>Значение — Осадки, мм<br>Ряд — Время года | Сравните месяцы и проверьте цвета четырёх сезонов. |

<a id="lines"></a>

### 13 Линейный график · `line`

| Таблица | Строк | Поля | Что проверить |
|---|---:|---|---|
| [Заказы по каналам](13%20Линейный%20график/01%20Заказы%20по%20каналам.csv) | 24 | X — Начало недели<br>Y — Заказы<br>Ряд — Канал | Проверьте, что по одному значению каждого канала приходится на каждую неделю. |
| [Температура воздуха](13%20Линейный%20график/02%20Температура%20воздуха.csv) | 12 | X — Время замера<br>Y — Температура воздуха, °C | В 10:00 измерен ноль, в 14:00 измерения нет. Сравните запись времени в таблице и скачанном CSV при смене локали с русской (`16.03.2026 14:00`) на американскую (`03/16/2026 2:00 PM`). |

### 14 Ступенчатый график (до значения) · `lineStepBefore`

| Таблица | Строк | Поля | Что проверить |
|---|---:|---|---|
| [Стоимость доставки по весу](14%20Ступенчатый%20до%20значения/01%20Стоимость%20доставки%20по%20весу.csv) | 16 | X — Вес до, кг<br>Y — Стоимость доставки, ₽<br>Ряд — Способ доставки | Вручную выберите «Способ доставки» в поле **Ряд / серия (цвет)**. Тариф действует до указанного веса. |
| [Плата за парковку](14%20Ступенчатый%20до%20значения/02%20Плата%20за%20парковку.csv) | 9 | X — Стоянка до (мин)<br>Y — Плата за парковку (₽) | Проверьте бесплатные первые 15 минут и переход к платным интервалам. |

### 15 Ступенчатый график (после значения) · `lineStepAfter`

| Таблица | Строк | Поля | Что проверить |
|---|---:|---|---|
| [Скидки от суммы покупки](15%20Ступенчатый%20после%20значения/01%20Скидки%20от%20суммы%20покупки.csv) | 8 | X — Сумма покупки от (₽)<br>Y — Скидка (%) | Скидка начинает действовать с указанной суммы. Сравните положение ступеней с вариантом «до значения». |
| [Работа касс в течение дня](15%20Ступенчатый%20после%20значения/02%20Работа%20касс%20в%20течение%20дня.csv) | 14 | X — Начало смены<br>Y — Открытые кассы<br>Ряд — Магазин | Проследите, как меняется число касс с начала каждой смены. |

<a id="areas"></a>

### 16 Площадная с накоплением · `area`

| Таблица | Строк | Поля | Что проверить |
|---|---:|---|---|
| [Выработка электроэнергии](16%20Площадная%20с%20накоплением/01%20Выработка%20электроэнергии.csv) | 24 | X — Месяц<br>Y — Выработка, МВт·ч<br>Ряд — Тип станции | Сравните динамику общей выработки и вклад трёх типов станций. |
| [Способы оплаты](16%20Площадная%20с%20накоплением/02%20Способы%20оплаты.csv) | 18 | X — Месяц<br>Y — Доля покупок, %<br>Ряд — Способ оплаты | В каждом месяце доли в исходных данных дают 100%. Проверьте верхнюю границу области. |

<a id="points"></a>

### 17 Точечная · `point`

| Таблица | Строк | Поля | Что проверить |
|---|---:|---|---|
| [Доставка по районам](17%20Точечная/01%20Доставка%20по%20районам.csv) | 12 | X — Расстояние, км<br>Y — Время доставки, мин<br>Подпись — Район | Включите подписи точек и проверьте названия районов. |
| [Площадь и цена квартир](17%20Точечная/02%20Площадь%20и%20цена%20квартир.csv) | 12 | X — Площадь, м²<br>Y — Цена, млн ₽<br>Цвет — Тип дома<br>Подпись — Квартира | Проверьте подписи квартир и группировку по типу дома. |

Чтобы сравнить цены по типам домов, выберите для X **Тип дома**, для Y **Цена, млн ₽**. В разделе **Формы → Форма точки** выберите **Штрих**. Каждый горизонтальный штрих покажет цену одной квартиры. Включите **Поменять оси X и Y**, чтобы штрихи стали вертикальными.

<a id="bubbles"></a>

### 18 Пузырьковая · `bubble`

| Таблица | Строк | Поля | Что проверить |
|---|---:|---|---|
| [Выручка кофеен](18%20Пузырьковая/01%20Выручка%20кофеен.csv) | 10 | X — Посетители<br>Y — Заказы<br>Размер — Выручка, тысячи рублей<br>Цвет — Район<br>Подпись — Кофейня | Включите обе легенды. По умолчанию интервал равен 20 px. Расположите легенды горизонтально и задайте интервал 24 px. Сохраните проект и откройте его снова. Интервал должен остаться равным 24 px. |
| [Просмотры видеосервисов](18%20Пузырьковая/02%20Просмотры%20видеосервисов.csv) | 7 | X — Доля платных зрителей, %<br>Y — Оценка из 5<br>Размер — Просмотры за месяц<br>Подпись — Видеосервис | Проверьте длинные подписи от 123 456 789 до 2 345 678 901, в том числе по бокам. |
| [Заявки на курсы](18%20Пузырьковая/03%20Заявки%20на%20курсы.csv) | 12 | X — Длительность, ч<br>Y — Оценка из 5<br>Размер — Заявки<br>Цвет — Направление<br>Подпись — Курс | Сравните переносы 12 названий в легенде цветов при разной ширине холста. |
| [Вместимость аудиторий](18%20Пузырьковая/04%20Вместимость%20аудиторий.csv) | 6 | X — Длина, м<br>Y — Ширина, м<br>Размер — Число мест<br>Подпись — Аудитория | Все аудитории рассчитаны на 40 мест. В легенде останется один круг с одной подписью. |
| [Посылки по сезонам](18%20Пузырьковая/05%20Посылки%20по%20сезонам.csv) | 16 | X — Отправлено посылок<br>Y — Выдано посылок<br>Размер — Вес отправлений, кг<br>Цвет — Зона<br>Подпись — Пункт выдачи | Включите одномерное фасетирование по полю «Сезон». Круги для 40 кг одинаковы во всех панелях. |
| [Маршруты с пропусками](18%20Пузырьковая/06%20Маршруты%20с%20пропусками.csv) | 8 | X — Расстояние, км<br>Y — Время, мин<br>Размер — Пассажиры<br>Подпись — Маршрут | Из восьми строк отобразятся три. У остальных нет координаты или размер пустой, нулевой либо отрицательный. |

<a id="heatmaps"></a>

### 19 Тепловая карта · `heatmap`

В разделе **Формы** введите 4 px в поле **Зазор между ячейками** и 8 px в поле **Радиус скругления**. Проверьте, что углы скруглились, а зазоры между строками и столбцами одинаковы. Верните оба значения к исходным **0 px**. Ячейки снова должны соприкасаться, а углы — стать прямыми.

| Таблица | Строк | Поля | Что проверить |
|---|---:|---|---|
| [Посетители по времени суток](19%20Тепловая%20карта/01%20Посетители%20по%20времени%20суток.csv) | 20 | Столбцы — День недели<br>Строки — Время<br>Цвет — Посетители | Проверьте сетку из 20 ячеек. В **Легенда → Легенда шкалы** задайте ширину градиента 240 px. В списке **Крайние значения шкалы** проверьте все три положения подписей 0 и 150. При сбросе заголовка легенды должно появиться слово «Посетители». |
| [Прибыль филиалов](19%20Тепловая%20карта/02%20Прибыль%20филиалов.csv) | 16 | Столбцы — Квартал<br>Строки — Филиал<br>Цвет — Прибыль или убыток, ₽ | Проверьте подписи разных знаков и длины. Попробуйте свой градиент с нейтральным цветом у нуля. |

<a id="histograms"></a>

### 20 Гистограмма · `histogram`

Каждая строка представляет одно наблюдение. Выберите числовой столбец, и редактор подсчитает частоты. Левая граница входит в интервал, правая входит только в последний интервал. В таблице ниже частоты перечислены слева направо.

| Таблица | Строк | Поля | Что проверить |
|---|---:|---|---|
| [Баллы за тест](20%20Гистограмма/01%20Баллы%20за%20тест.csv) | 26 | Значение — Баллы за тест | Задайте **5 интервалов** от 0 до 100. Частоты — **3, 5, 6, 7, 5**. Оба результата 20 попадут во второй интервал, оба результата 100 — в последний. |
| [Изменение температуры](20%20Гистограмма/02%20Изменение%20температуры.csv) | 20 | Значение — Изменение температуры, °C | Задайте **ширину 0,5**. Получится шесть интервалов от −1,5 до 1,5 с частотами **2, 3, 4, 6, 2, 3**. Оба нуля попадут в четвёртый интервал. |
| [Время доставки](20%20Гистограмма/03%20Время%20доставки.csv) | 21 | Значение — Время доставки, мин<br>Фасеты — Зона | Задайте границы **вручную** через точку с запятой `0; 15; 30; 60; 90`. Включите одномерное фасетирование по полю «Зона». В центре частоты **3, 4, 2, 0**, на окраине — **0, 2, 5, 3**. Два пропуска не учитываются. |
| [Возраст участников](20%20Гистограмма/04%20Возраст%20участников.csv) | 50 | Единственный столбец — Возраст (лет) | Поочерёдно задайте **5 интервалов**, **ширину 10** и **границы** `20; 30; 40; 50; 60; 70`. Во всех режимах частоты одинаковые — **6, 11, 16, 10, 7**. Установите в разделе **Формы** зазор 0 px. Столбцы должны соприкасаться. |
