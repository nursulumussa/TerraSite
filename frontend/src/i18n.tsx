import { createContext, useContext } from "react";
export type Language = "en" | "ru" | "kk";
export type Theme = "light" | "dark";
const dictionary: Record<string, {ru:string;kk:string}> = {
  "Dashboard": {
    "ru": "Главная",
    "kk": "Басты бет"
  },
  "Planning overview": {
    "ru": "Обзор планирования",
    "kk": "Жоспарлау шолуы"
  },
  "Explore suitability across Kazakhstan": {
    "ru": "Изучите пригодность территорий Казахстана",
    "kk": "Қазақстан аумақтарының жарамдылығын зерттеңіз"
  },
  "Map Explorer": {
    "ru": "Карта",
    "kk": "Карта"
  },
  "Map explorer": {
    "ru": "Интерактивная карта",
    "kk": "Интерактивті карта"
  },
  "Explore suitability, criteria and constraints": {
    "ru": "Пригодность, критерии и ограничения",
    "kk": "Жарамдылық, критерийлер және шектеулер"
  },
  "District Rankings": {
    "ru": "Рейтинг районов",
    "kk": "Аудан рейтингі"
  },
  "District rankings": {
    "ru": "Рейтинг районов",
    "kk": "Аудан рейтингі"
  },
  "Rank districts by infrastructure suitability": {
    "ru": "Рейтинг районов по пригодности для инфраструктуры",
    "kk": "Инфрақұрылымға жарамдылығы бойынша аудандар рейтингі"
  },
  "Region Comparison": {
    "ru": "Сравнение регионов",
    "kk": "Өңірлерді салыстыру"
  },
  "Region comparison": {
    "ru": "Сравнение регионов",
    "kk": "Өңірлерді салыстыру"
  },
  "Compare suitability profiles across selected regions": {
    "ru": "Сравните показатели выбранных регионов",
    "kk": "Таңдалған өңірлердің көрсеткіштерін салыстырыңыз"
  },
  "Co-location Analysis": {
    "ru": "Совместное размещение",
    "kk": "Бірлесіп орналастыру"
  },
  "Co-location analysis": {
    "ru": "Анализ совместного размещения",
    "kk": "Бірлесіп орналастыруды талдау"
  },
  "Identify overlapping suitability for greenhouses and renewable energy": {
    "ru": "Найдите совпадения пригодности для теплиц и ВИЭ",
    "kk": "Жылыжайлар мен жаңартылатын энергияға ортақ жарамды аумақтарды анықтаңыз"
  },
  "Validation": {
    "ru": "Валидация",
    "kk": "Валидация"
  },
  "Model validation": {
    "ru": "Валидация модели",
    "kk": "Модельді валидациялау"
  },
  "Evaluate model outputs against documented operating facilities": {
    "ru": "Проверьте результаты модели по действующим объектам",
    "kk": "Модель нәтижелерін жұмыс істеп тұрған нысандармен салыстырыңыз"
  },
  "Sensitivity Analysis": {
    "ru": "Анализ чувствительности",
    "kk": "Сезімталдық талдауы"
  },
  "Sensitivity analysis": {
    "ru": "Анализ чувствительности",
    "kk": "Сезімталдық талдауы"
  },
  "Inspect ranking stability under uncertain criterion weights": {
    "ru": "Оцените устойчивость рейтинга при изменении весов критериев",
    "kk": "Критерий салмақтары өзгергендегі рейтинг тұрақтылығын бағалаңыз"
  },
  "Methodology & Data": {
    "ru": "Методология и данные",
    "kk": "Әдістеме және деректер"
  },
  "Methodology & data": {
    "ru": "Методология и данные",
    "kk": "Әдістеме және деректер"
  },
  "Transparent criteria, open datasets and reproducible workflow": {
    "ru": "Прозрачные критерии, открытые данные и воспроизводимый процесс",
    "kk": "Ашық критерийлер, деректер және қайталанатын жұмыс үдерісі"
  },
  "Dataset": {
    "ru": "Набор данных",
    "kk": "Деректер жиыны"
  },
  "District": {
    "ru": "Район",
    "kk": "Аудан"
  },
  "Region": {
    "ru": "Регион",
    "kk": "Өңір"
  },
  "Infrastructure": {
    "ru": "Инфраструктура",
    "kk": "Инфрақұрылым"
  },
  "Score": {
    "ru": "Оценка",
    "kk": "Балл"
  },
  "Class": {
    "ru": "Класс",
    "kk": "Санат"
  },
  "Synthetic demo": {
    "ru": "Синтетические данные",
    "kk": "Синтетикалық деректер"
  },
  "Solar PV": {
    "ru": "Солнечная энергия",
    "kk": "Күн энергиясы"
  },
  "Onshore wind": {
    "ru": "Ветровая энергия",
    "kk": "Жел энергиясы"
  },
  "Greenhouses": {
    "ru": "Теплицы",
    "kk": "Жылыжайлар"
  },
  "All regions": {
    "ru": "Все регионы",
    "kk": "Барлық өңірлер"
  },
  "Close navigation": {
    "ru": "Закрыть меню",
    "kk": "Мәзірді жабу"
  },
  "Open navigation": {
    "ru": "Открыть меню",
    "kk": "Мәзірді ашу"
  },
  "GIS PLANNING PLATFORM": {
    "ru": "ГИС-ПЛАТФОРМА",
    "kk": "ГАЖ ЖОСПАРЛАУ ПЛАТФОРМАСЫ"
  },
  "Main navigation": {
    "ru": "Основная навигация",
    "kk": "Негізгі мәзір"
  },
  "Research workspace": {
    "ru": "Исследовательская среда",
    "kk": "Зерттеу кеңістігі"
  },
  "Kazakhstan": {
    "ru": "Казахстан",
    "kk": "Қазақстан"
  },
  "↓ Export demo CSV": {
    "ru": "↓ Экспорт CSV",
    "kk": "↓ CSV жүктеу"
  },
  "Demonstration dataset · scientific results are not yet connected": {
    "ru": "Демонстрационные данные · научные результаты ещё не подключены",
    "kk": "Демонстрациялық деректер · ғылыми нәтижелер әлі қосылмаған"
  },
  "Solar resource & infrastructure": {
    "ru": "Солнечный ресурс и инфраструктура",
    "kk": "Күн ресурсы және инфрақұрылым"
  },
  "Wind resource & terrain": {
    "ru": "Ветровой ресурс и рельеф",
    "kk": "Жел ресурсы және жер бедері"
  },
  "Water, climate & accessibility": {
    "ru": "Вода, климат и доступность",
    "kk": "Су, климат және қолжетімділік"
  },
  "Explore map →": {
    "ru": "Открыть карту →",
    "kk": "Картаны ашу →"
  },
  "National suitability atlas": {
    "ru": "Национальный атлас пригодности",
    "kk": "Ұлттық жарамдылық атласы"
  },
  "Administrative boundaries and geographic context": {
    "ru": "Административные границы и географический контекст",
    "kk": "Әкімшілік шекаралар және географиялық контекст"
  },
  "Map explorer →": {
    "ru": "Открыть карту →",
    "kk": "Картаны ашу →"
  },
  "District ranking": {
    "ru": "Рейтинг районов",
    "kk": "Аудан рейтингі"
  },
  "Top districts": {
    "ru": "Лучшие районы",
    "kk": "Үздік аудандар"
  },
  "View full ranking →": {
    "ru": "Полный рейтинг →",
    "kk": "Толық рейтинг →"
  },
  "Study scope": {
    "ru": "Охват исследования",
    "kk": "Зерттеу ауқымы"
  },
  "17 regions": {
    "ru": "17 областей",
    "kk": "17 облыс"
  },
  "Planned coverage": {
    "ru": "Планируемый охват",
    "kk": "Жоспарланған қамту"
  },
  "Spatial resolution": {
    "ru": "Пространственное разрешение",
    "kk": "Кеңістіктік ажыратымдылық"
  },
  "~1 km² grid": {
    "ru": "Сетка ~1 км²",
    "kk": "~1 км² тор"
  },
  "Planned analysis": {
    "ru": "Планируемый анализ",
    "kk": "Жоспарланған талдау"
  },
  "Infrastructure types": {
    "ru": "Типы инфраструктуры",
    "kk": "Инфрақұрылым түрлері"
  },
  "Method": {
    "ru": "Метод",
    "kk": "Әдіс"
  },
  "Search demo district": {
    "ru": "Поиск тестового района",
    "kk": "Үлгі ауданды іздеу"
  },
  "Select demo district": {
    "ru": "Выберите тестовый район",
    "kk": "Үлгі ауданды таңдаңыз"
  },
  "Suitability map": {
    "ru": "Карта пригодности",
    "kk": "Жарамдылық картасы"
  },
  "Explore real administrative regions. Model results are pending.": {
    "ru": "Реальные административные регионы. Результаты модели ожидаются.",
    "kk": "Нақты әкімшілік өңірлер. Модель нәтижелері күтілуде."
  },
  "Suitability": {
    "ru": "Пригодность",
    "kk": "Жарамдылық"
  },
  "Regional boundaries": {
    "ru": "Границы регионов",
    "kk": "Өңір шекаралары"
  },
  "Zoom out": {
    "ru": "Уменьшить масштаб",
    "kk": "Кішірейту"
  },
  "Reset zoom": {
    "ru": "Сбросить масштаб",
    "kk": "Масштабты қалпына келтіру"
  },
  "Zoom in": {
    "ru": "Увеличить масштаб",
    "kk": "Үлкейту"
  },
  "Demo district (not a mapped region)": {
    "ru": "Тестовый район (не регион на карте)",
    "kk": "Үлгі аудан (картадағы өңір емес)"
  },
  "Suitability score": {
    "ru": "Оценка пригодности",
    "kk": "Жарамдылық балы"
  },
  "Key criteria": {
    "ru": "Основные критерии",
    "kk": "Негізгі критерийлер"
  },
  "Resource availability": {
    "ru": "Доступность ресурсов",
    "kk": "Ресурстардың қолжетімділігі"
  },
  "Terrain slope": {
    "ru": "Уклон рельефа",
    "kk": "Жер бедерінің еңісі"
  },
  "Grid proximity": {
    "ru": "Близость электросети",
    "kk": "Электр желісіне жақындық"
  },
  "Road proximity": {
    "ru": "Близость дорог",
    "kk": "Жолдарға жақындық"
  },
  "No actual GIS assessment yet.": {
    "ru": "Реальная ГИС-оценка пока отсутствует.",
    "kk": "Нақты ГАЖ бағалауы әлі жоқ."
  },
  "View district ranking →": {
    "ru": "Рейтинг районов →",
    "kk": "Аудан рейтингі →"
  },
  "Number of results": {
    "ru": "Количество результатов",
    "kk": "Нәтижелер саны"
  },
  "Top 10": {
    "ru": "Топ-10",
    "kk": "Үздік 10"
  },
  "All 17": {
    "ru": "Все 17",
    "kk": "Барлық 17"
  },
  "Search rankings": {
    "ru": "Поиск в рейтинге",
    "kk": "Рейтинг бойынша іздеу"
  },
  "Demo districts": {
    "ru": "Тестовые районы",
    "kk": "Үлгі аудандар"
  },
  "Best example score": {
    "ru": "Лучшая тестовая оценка",
    "kk": "Үздік үлгі балл"
  },
  "Planned method": {
    "ru": "Планируемый метод",
    "kk": "Жоспарланған әдіс"
  },
  "Weighted multi-criteria overlay": {
    "ru": "Взвешенное многокритериальное наложение",
    "kk": "Салмақталған көпкритерийлі қабаттастыру"
  },
  "Ranked districts": {
    "ru": "Рейтинг районов",
    "kk": "Аудандар рейтингі"
  },
  "Synthetic data for UI review only": {
    "ru": "Синтетические данные только для проверки интерфейса",
    "kk": "Интерфейсті тексеруге арналған синтетикалық деректер"
  },
  "Rank": {
    "ru": "Место",
    "kk": "Орын"
  },
  "Details": {
    "ru": "Подробнее",
    "kk": "Толығырақ"
  },
  "View map →": {
    "ru": "На карте →",
    "kk": "Картада →"
  },
  "No districts match your filters.": {
    "ru": "Нет районов, соответствующих фильтрам.",
    "kk": "Сүзгілерге сәйкес аудан табылмады."
  },
  "Showing": {
    "ru": "Показано",
    "kk": "Көрсетілді"
  },
  "demo entries": {
    "ru": "тестовых записей",
    "kk": "үлгі жазба"
  },
  "Comparison district": {
    "ru": "Район для сравнения",
    "kk": "Салыстыру ауданы"
  },
  "Suitability by infrastructure": {
    "ru": "Пригодность по типам инфраструктуры",
    "kk": "Инфрақұрылым түрлері бойынша жарамдылық"
  },
  "Illustrative normalized scores · 0–100": {
    "ru": "Пример нормализованных оценок · 0–100",
    "kk": "Нормаланған үлгі балдар · 0–100"
  },
  "Comparison details": {
    "ru": "Детали сравнения",
    "kk": "Салыстыру мәліметтері"
  },
  "Selected demo districts": {
    "ru": "Выбранные тестовые районы",
    "kk": "Таңдалған үлгі аудандар"
  },
  "Score comparison": {
    "ru": "Сравнение оценок",
    "kk": "Балдарды салыстыру"
  },
  "Co-location hotspots": {
    "ru": "Зоны совместного размещения",
    "kk": "Бірлесіп орналастыру аймақтары"
  },
  "Geographic reference · not a spatial assessment": {
    "ru": "Географическая справка · не пространственная оценка",
    "kk": "Географиялық анықтама · кеңістіктік бағалау емес"
  },
  "Overlap analysis": {
    "ru": "Анализ пересечения",
    "kk": "Қабаттасуды талдау"
  },
  "Demo districts with both scores ≥ 70": {
    "ru": "Тестовые районы с обеими оценками ≥ 70",
    "kk": "Екі балы да ≥ 70 болатын үлгі аудандар"
  },
  "Demo overlap count": {
    "ru": "Число тестовых совпадений",
    "kk": "Үлгі сәйкестіктер саны"
  },
  "View districts on map →": {
    "ru": "Показать районы на карте →",
    "kk": "Аудандарды картадан көру →"
  },
  "Awaiting research results": {
    "ru": "Ожидаются результаты исследования",
    "kk": "Зерттеу нәтижелері күтілуде"
  },
  "Reference sites": {
    "ru": "Эталонные объекты",
    "kk": "Эталон нысандар"
  },
  "Planned: documented sites": {
    "ru": "План: подтверждённые объекты",
    "kk": "Жоспар: құжатталған нысандар"
  },
  "Hit-rate (top 2 classes)": {
    "ru": "Доля попаданий (2 высших класса)",
    "kk": "Сәйкестік үлесі (үздік 2 санат)"
  },
  "Not yet calculated": {
    "ru": "Ещё не рассчитано",
    "kk": "Әлі есептелмеген"
  },
  "Facility overlay": {
    "ru": "Наложение объектов",
    "kk": "Нысандарды қабаттастыру"
  },
  "Geographic reference; verified facilities are not connected": {
    "ru": "Географическая справка; проверенные объекты не подключены",
    "kk": "Географиялық анықтама; расталған нысандар қосылмаған"
  },
  "ROC curve": {
    "ru": "Кривая ROC",
    "kk": "ROC қисығы"
  },
  "Placeholder — no model results": {
    "ru": "Заглушка — нет результатов модели",
    "kk": "Үлгі — модель нәтижелері жоқ"
  },
  "Empty ROC axes and random baseline": {
    "ru": "Пустые оси ROC и случайная базовая линия",
    "kk": "Бос ROC осьтері және кездейсоқ базалық сызық"
  },
  "False positive rate": {
    "ru": "Доля ложноположительных",
    "kk": "Жалған оң нәтижелер үлесі"
  },
  "No AUROC reported until validation is complete.": {
    "ru": "AUROC не публикуется до завершения валидации.",
    "kk": "Валидация аяқталғанша AUROC көрсетілмейді."
  },
  "Synthetic scenario": {
    "ru": "Синтетический сценарий",
    "kk": "Синтетикалық сценарий"
  },
  "Spearman correlation": {
    "ru": "Корреляция Спирмена",
    "kk": "Спирмен корреляциясы"
  },
  "Awaiting model results": {
    "ru": "Ожидаются результаты модели",
    "kk": "Модель нәтижелері күтілуде"
  },
  "Top-10 Jaccard": {
    "ru": "Индекс Жаккара (топ-10)",
    "kk": "Жаккар индексі (үздік 10)"
  },
  "Weight perturbation": {
    "ru": "Изменение весов",
    "kk": "Салмақтарды өзгерту"
  },
  "Planned experiment": {
    "ru": "Планируемый эксперимент",
    "kk": "Жоспарланған эксперимент"
  },
  "Scenario preview": {
    "ru": "Предпросмотр сценария",
    "kk": "Сценарийді алдын ала қарау"
  },
  "Illustration of user-selected weight distribution": {
    "ru": "Пример распределения выбранных весов",
    "kk": "Таңдалған салмақтар үлестірімінің мысалы"
  },
  "Resource": {
    "ru": "Ресурс",
    "kk": "Ресурс"
  },
  "Slope": {
    "ru": "Уклон",
    "kk": "Еңіс"
  },
  "Grid distance": {
    "ru": "Расстояние до электросети",
    "kk": "Электр желісіне дейінгі қашықтық"
  },
  "Road access": {
    "ru": "Доступ к дорогам",
    "kk": "Жолға қолжетімділік"
  },
  "Other criteria": {
    "ru": "Другие критерии",
    "kk": "Басқа критерийлер"
  },
  "Normalized input weights only; ranking recalculation requires the model.": {
    "ru": "Только нормализованные веса; для пересчёта рейтинга нужна модель.",
    "kk": "Тек нормаланған салмақтар; рейтингті қайта есептеу үшін модель қажет."
  },
  "Adjust the criteria weights, then preview the normalized values.": {
    "ru": "Измените веса критериев и просмотрите нормализованные значения.",
    "kk": "Критерий салмақтарын өзгертіп, нормаланған мәндерді қараңыз."
  },
  "Adjust demonstration inputs": {
    "ru": "Измените демонстрационные параметры",
    "kk": "Үлгі параметрлерін реттеңіз"
  },
  "Distance to grid": {
    "ru": "Расстояние до электросети",
    "kk": "Электр желісіне дейінгі қашықтық"
  },
  "Road accessibility": {
    "ru": "Доступность дорог",
    "kk": "Жолдардың қолжетімділігі"
  },
  "Preview normalized weights": {
    "ru": "Просмотреть нормализованные веса",
    "kk": "Нормаланған салмақтарды көру"
  },
  "Reset weights": {
    "ru": "Сбросить веса",
    "kk": "Салмақтарды қалпына келтіру"
  },
  "Analysis pipeline": {
    "ru": "Этапы анализа",
    "kk": "Талдау кезеңдері"
  },
  "From source data to decision-support outputs": {
    "ru": "От исходных данных к результатам поддержки решений",
    "kk": "Бастапқы деректерден шешім қабылдауды қолдау нәтижелеріне дейін"
  },
  "Open datasets": {
    "ru": "Открытые данные",
    "kk": "Ашық деректер"
  },
  "GIS processing": {
    "ru": "ГИС-обработка",
    "kk": "ГАЖ өңдеу"
  },
  "MCDM scoring": {
    "ru": "Многокритериальная оценка",
    "kk": "Көпкритерийлі бағалау"
  },
  "Raster & vector layers": {
    "ru": "Растровые и векторные слои",
    "kk": "Растрлық және векторлық қабаттар"
  },
  "Aligned grid": {
    "ru": "Согласованная сетка",
    "kk": "Үйлестірілген тор"
  },
  "AHP & constraints": {
    "ru": "AHP и ограничения",
    "kk": "AHP және шектеулер"
  },
  "Zonal aggregation": {
    "ru": "Зональное агрегирование",
    "kk": "Аймақтық біріктіру"
  },
  "Facilities & sensitivity": {
    "ru": "Объекты и чувствительность",
    "kk": "Нысандар және сезімталдық"
  },
  "Proposed open data sources": {
    "ru": "Предлагаемые открытые источники данных",
    "kk": "Ұсынылатын ашық дереккөздер"
  },
  "Dataset availability and licensing to be confirmed by the research team": {
    "ru": "Доступность и лицензии данных уточняет исследовательская команда",
    "kk": "Деректердің қолжетімділігі мен лицензиясын зерттеу тобы нақтылайды"
  },
  "Source": {
    "ru": "Источник",
    "kk": "Дереккөз"
  },
  "Layer / variable": {
    "ru": "Слой / переменная",
    "kk": "Қабат / айнымалы"
  },
  "Use": {
    "ru": "Применение",
    "kk": "Қолданылуы"
  },
  "Known limitations": {
    "ru": "Известные ограничения",
    "kk": "Белгілі шектеулер"
  },
  "Screening tool, not a substitute for engineering feasibility or permitting.": {
    "ru": "Инструмент предварительной оценки, не заменяющий инженерное обоснование и разрешения.",
    "kk": "Алдын ала бағалау құралы, инженерлік негіздеме мен рұқсаттарды алмастырмайды."
  },
  "Regional boundaries are geographic reference data; district scores and analytical layers are demonstration data only.": {
    "ru": "Границы регионов — справочные данные; оценки районов и аналитические слои демонстрационные.",
    "kk": "Өңір шекаралары — анықтамалық деректер; аудан балдары мен талдау қабаттары тек үлгі."
  },
  "Model validation and sensitivity analysis are pending real research results.": {
    "ru": "Валидация и анализ чувствительности ожидают реальные результаты исследования.",
    "kk": "Валидация және сезімталдық талдауы нақты зерттеу нәтижелерін күтуде."
  },
  "Regions": {
    "ru": "Регионы",
    "kk": "Өңірлер"
  },
  "Select administrative region": {
    "ru": "Выберите административный регион",
    "kk": "Әкімшілік өңірді таңдаңыз"
  },
  "Select region": {
    "ru": "Выберите регион",
    "kk": "Өңірді таңдаңыз"
  },
  "Interactive OpenStreetMap of Kazakhstan": {
    "ru": "Интерактивная карта Казахстана OpenStreetMap",
    "kk": "Қазақстанның OpenStreetMap интерактивті картасы"
  },
  "Kazakhstan administrative regions, 2024": {
    "ru": "Административные регионы Казахстана, 2024",
    "kk": "Қазақстанның әкімшілік өңірлері, 2024"
  },
  "Zoom in on geographic map": {
    "ru": "Увеличить карту",
    "kk": "Картаны үлкейту"
  },
  "Zoom out on geographic map": {
    "ru": "Уменьшить карту",
    "kk": "Картаны кішірейту"
  },
  "Reset geographic map": {
    "ru": "Сбросить карту",
    "kk": "Картаны қалпына келтіру"
  },
  "Loading administrative boundaries…": {
    "ru": "Загрузка административных границ…",
    "kk": "Әкімшілік шекаралар жүктелуде…"
  },
  "Administrative code": {
    "ru": "Административный код",
    "kk": "Әкімшілік код"
  },
  "17 regions + 3 cities · ADM1 (2024)": {
    "ru": "17 областей + 3 города · ADM1 (2024)",
    "kk": "17 облыс + 3 қала · ADM1 (2024)"
  },
  "Facility validation": {
    "ru": "Валидация объектов",
    "kk": "Нысандарды валидациялау"
  },
  "Scientific results not connected": {
    "ru": "Научные результаты не подключены",
    "kk": "Ғылыми нәтижелер қосылмаған"
  },
  "Geographic reference only": {
    "ru": "Только географическая справка",
    "kk": "Тек географиялық анықтама"
  },
  "Simplified regional boundaries:": {
    "ru": "Упрощённые границы регионов:",
    "kk": "Өңірлердің ықшамдалған шекаралары:"
  },
  "Very high": {
    "ru": "Очень высокая",
    "kk": "Өте жоғары"
  },
  "High": {
    "ru": "Высокая",
    "kk": "Жоғары"
  },
  "Moderate": {
    "ru": "Средняя",
    "kk": "Орташа"
  },
  "Low": {
    "ru": "Низкая",
    "kk": "Төмен"
  },
  "Very low": {
    "ru": "Очень низкая",
    "kk": "Өте төмен"
  },
  "Solar potential": {
    "ru": "Солнечный потенциал",
    "kk": "Күн әлеуеті"
  },
  "Wind potential": {
    "ru": "Ветровой потенциал",
    "kk": "Жел әлеуеті"
  },
  "Temperature, precipitation": {
    "ru": "Температура, осадки",
    "kk": "Температура, жауын-шашын"
  },
  "Climate suitability": {
    "ru": "Климатическая пригодность",
    "kk": "Климаттық жарамдылық"
  },
  "Elevation and slope": {
    "ru": "Высота и уклон",
    "kk": "Биіктік және еңіс"
  },
  "Terrain constraints": {
    "ru": "Ограничения рельефа",
    "kk": "Жер бедері шектеулері"
  },
  "Land cover": {
    "ru": "Земной покров",
    "kk": "Жер жамылғысы"
  },
  "Land suitability": {
    "ru": "Пригодность земли",
    "kk": "Жер жарамдылығы"
  },
  "Roads and power lines": {
    "ru": "Дороги и ЛЭП",
    "kk": "Жолдар және электр желілері"
  },
  "Infrastructure proximity": {
    "ru": "Близость инфраструктуры",
    "kk": "Инфрақұрылымға жақындық"
  },
  "River network": {
    "ru": "Речная сеть",
    "kk": "Өзендер желісі"
  },
  "Water proximity": {
    "ru": "Близость воды",
    "kk": "Суға жақындық"
  },
  "Protected areas": {
    "ru": "Охраняемые территории",
    "kk": "Қорғалатын аумақтар"
  },
  "Exclusion masks": {
    "ru": "Маски исключений",
    "kk": "Алып тастау маскалары"
  },
  "Language": {
    "ru": "Язык",
    "kk": "Тіл"
  },
  "Light theme": {
    "ru": "Светлая тема",
    "kk": "Жарық тақырып"
  },
  "Dark theme": {
    "ru": "Тёмная тема",
    "kk": "Қараңғы тақырып"
  },
  "Example region": {
    "ru": "Тестовый регион",
    "kk": "Үлгі өңір"
  }
};
export const LanguageContext = createContext<Language>("en");
export function translate(text: string, lang: Language): string {
  if (lang === "en") return text;
  const normalized = text.trim().replace(/\s+/g, " ");
  const direct = dictionary[normalized]?.[lang];
  if (direct) return direct;
  const district = normalized.match(/^District ([A-Q])$/);
  if (district) return dictionary.District[lang] + " " + district[1];
  const region = normalized.match(/^Example region (\d+)$/);
  if (region) return dictionary["Example region"][lang] + " " + region[1];
  return text;
}
export function useTranslation() {
  const lang = useContext(LanguageContext);
  return { lang, t: (text:string) => translate(text, lang) };
}
export function readPreference<T extends string>(key:string, values:readonly T[], fallback:T):T {
  try { const v=localStorage.getItem(key); return values.includes(v as T) ? v as T : fallback; } catch { return fallback; }
}
export function savePreference(key:string,value:string) { try { localStorage.setItem(key,value); } catch {} }
