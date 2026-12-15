export const stories = [
  {
    photo: "sermon",
    position: 5,
    quote: "Блаженны чистые сердцем",
    ref: "Матфея 5:8",
    art: "Карл Блох. Нагорная проповедь",
    file: "Bloch-SermonOnTheMount.jpg",
  },
  {
    photo: "storm",
    position: 76,
    quote: "И сделалась великая тишина",
    ref: "Марка 4:39",
    art: "Рембрандт. Христос во время шторма на море Галилейском",
    file: "Rembrandt_-_Christ_in_the_Storm_on_the_Sea_of_Galilee.jpeg",
  },
  {
    photo: "tower",
    position: 45,
    quote: "Построим себе город и башню",
    ref: "Бытие 11:4",
    art: "Питер Брейгель Старший. Вавилонская башня",
    file: "Pieter_Bruegel_the_Elder_-_The_Tower_of_Babel_(Vienna)_-_Google_Art_Project.jpg",
  },
  {
    photo: "son",
    position: 48,
    quote: "Встану, пойду к отцу моему",
    ref: "Луки 15:18",
    art: "Рембрандт. Возвращение блудного сына",
    file: "Rembrandt_Harmensz_van_Rijn_-_Return_of_the_Prodigal_Son_-_Google_Art_Project.jpg",
  },
];
export const paintings = [
  ...stories,
  {
    photo: "law",
    art: "Рембрандт. Моисей разбивает скрижали Завета",
    file: "Rembrandt_-_Moses_with_the_Ten_Commandments_-_Google_Art_Project.jpg",
  },
  {
    photo: "evangelist",
    art: "Доменикино. Иоанн Богослов",
    file: "Zampieri_St_John_Evangelist.jpg",
  },
];
export const tour = [
  {
    id: "reader",
    title: "Чтение",
    copy: "Настройте размер текста и выберите светлую или тёмную тему.",
    image: "/media/reader-preview.webp",
  },
  {
    id: "parallel",
    title: "Переводы",
    copy: "Сравнивайте переводы одной главы в колонках с общей прокруткой.",
    image: "/media/parallel-preview.webp",
  },
  {
    id: "commentary",
    title: "Толкования",
    copy: "Выберите стих, чтобы открыть комментарии к нему рядом с текстом главы.",
    image: "/media/commentary-preview.webp",
  },
  {
    id: "hebrew",
    title: "Иврит",
    copy: "Сопоставляйте Синодальный перевод с еврейским текстом и огласовками.",
    image: "/media/hebrew-preview.webp",
  },
  {
    id: "strong",
    title: "Словарь",
    copy: "Нажмите на слово, чтобы увидеть его исходную форму, транслитерацию и значение.",
    image: "/media/strong-preview.webp",
  },
  {
    id: "strong-occurrences",
    title: "Симфония",
    copy: "Симфония показывает все стихи, где встречается выбранное слово оригинала.",
    image: "/media/strong-occurrences-preview.webp",
  },
  {
    id: "search",
    title: "Поиск",
    copy: "Нажмите Ctrl + K, чтобы найти фразу или перейти к нужному стиху.",
    image: "/media/search-preview.webp",
  },
  {
    id: "geography",
    title: "География",
    copy: "Проследите путешествия Павла по карте и откройте стихи об отмеченных городах.",
    image: null, // TODO: добавить снимок «География»
  },
  {
    id: "timeline",
    title: "Цари и пророки",
    copy: "Сопоставьте время служения пророков с годами правления царей Израиля и Иудеи.",
    image: null, // TODO: добавить снимок «Цари и пророки»
  },
  {
    id: "cross-references",
    title: "Параллельные места",
    copy: "Параллельные места — это ссылки на отрывки, связанные с выбранным стихом.",
    image: null, // TODO: добавить снимок «Параллельные места»
  },
  {
    id: "interlinear",
    title: "Подстрочник",
    copy: "В подстрочнике под каждым словом оригинала указан его перевод.",
    image: null, // TODO: добавить снимок «Подстрочник»
  },
  {
    id: "morphology",
    title: "Морфология",
    copy: "Морфология показывает форму слова в стихе, например время и залог глагола.",
    image: null, // TODO: добавить снимок «Морфология»
  },
  {
    id: "grammar",
    title: "Грамматика",
    copy: "От разбора греческого слова перейдите к соответствующей теме в учебнике.",
    image: null, // TODO: добавить снимок «Грамматика»
  },
  {
    id: "annotations",
    title: "Заметки",
    copy: "Выделите фразу цветом и сохраните рядом свою заметку.",
    image: null, // TODO: добавить снимок «Заметки»
  },
];
export const releases = "https://github.com/lucas23456/Bible-Releases/releases";
export const version = "1.0.2";
// GitHub Releases v1.0.2, asset sizes in bytes.
export const downloads = [
  ["Windows", "Установщик · EXE", `Bible-Setup-${version}.exe`, 1050142842],
  ["macOS", "Apple Silicon · DMG", `Bible-${version}-arm64.dmg`, 993235677],
  ["macOS", "Intel · DMG", `Bible-${version}-x64.dmg`, 1000075066],
  ["Android", "Приложение · APK", `Bible-Android-${version}.apk`, 203201925],
];

export const sizeLabel = (bytes) =>
  Math.round(bytes / 1e6).toLocaleString("ru-RU") + " МБ";

export const minimumOS = {
  Windows: null, // TODO: подтвердить минимальную версию Windows.
  macOS: null, // TODO: подтвердить минимальную версию macOS.
  Android: "7.0 и новее", // android/variables.gradle, minSdkVersion 24
};

// BibleQuoteModern/public/mobile-data/manifest.json, categories bible and commentary.
export const library = [
  [
    "Переводы и тексты",
    [
      "Синодальный перевод с номерами Стронга, Новый русский перевод, Новый Завет в переводе епископа Кассиана, Танах в переводе Давида Йосифона.",
      "Новый Завет на церковнославянском, греческо-русские подстрочники Нового и Ветхого Заветов.",
      "Иврит — Biblia Hebraica Stuttgartensia и Hebrew Old Testament.",
      "Греческий — Септуагинта, NA26/27, Textus Receptus, Текст большинства, издание Весткотта и Хорта, Новый Завет с морфологическим разбором.",
      "Английский — Bible in Basic English, King James Version, NASB, NIV, Revised Standard Version, переводы Дарби и Уэбстера.",
    ],
  ],
  [
    "Толкования",
    [
      "«Толковая Библия» Лопухина, комментарии Баркли, Мэтью Генри, Уильяма МакДональда, Джона МакАртура и Н. Т. Райта.",
      "Толкования Иоанна Златоуста, Ефрема Сирина, Феофилакта Болгарского, Василия Великого и Иеронима Стридонского.",
      "Комментарии Новой Женевской Библии, «Библия говорит сегодня», Далласский и культурно-исторический комментарии.",
    ],
  ],
];
