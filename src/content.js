export const tour = [
  {
    id: "parallel",
    title: "Переводы",
    copy: "Несколько переводов одной главы рядом, с общей прокруткой.",
    image: import.meta.env.BASE_URL + "media/parallel-preview.webp",
  },
  {
    id: "verse",
    title: "Сравнение стиха",
    copy: "Выберите номер стиха, чтобы увидеть его сразу в нескольких переводах.",
    image: import.meta.env.BASE_URL + "media/verse-preview.webp",
  },
  {
    id: "classic",
    title: "Классический вид",
    copy: "Откройте словарь, переводы и заметки рядом с текстом главы.",
    image: import.meta.env.BASE_URL + "media/classic-preview.webp",
  },
  {
    id: "atlas",
    title: "Исторический атлас",
    copy: "Проследите поход Сеннахирима по карте и шкале времени.",
    image: import.meta.env.BASE_URL + "media/atlas-preview.webp",
  },
  {
    id: "diagrams",
    title: "Схемы предложений",
    copy: "Посмотрите, как связаны части предложения в греческом тексте и русском переводе.",
    image: import.meta.env.BASE_URL + "media/diagrams-preview.webp",
  },
  {
    id: "commentary",
    title: "Толкования",
    copy: "Не поняли место? Пояснение откроется рядом со стихом.",
    image: import.meta.env.BASE_URL + "media/commentary-preview.webp",
  },
  {
    id: "hebrew",
    title: "Иврит",
    copy: "Читайте Ветхий Завет на языке оригинала, даже если не знаете иврит.",
    image: import.meta.env.BASE_URL + "media/hebrew-preview.webp",
  },
  {
    id: "strong",
    title: "Словарь",
    copy: "Нажмите на слово и узнайте, что оно значит в оригинале.",
    image: import.meta.env.BASE_URL + "media/strong-preview.webp",
  },
  {
    id: "strong-occurrences",
    title: "Симфония",
    copy: "Все места Библии, где встречается нужное слово.",
    image: import.meta.env.BASE_URL + "media/strong-occurrences-preview.webp",
  },
  {
    id: "search",
    title: "Поиск",
    copy: "Ищите слово или фразу по всей Библии и листайте результаты по страницам.",
    image: import.meta.env.BASE_URL + "media/search-preview.webp",
  },
  {
    id: "geography",
    title: "География",
    copy: "События Писания на карте.",
    image: import.meta.env.BASE_URL + "media/geography-preview.webp",
  },
  {
    id: "timeline",
    title: "Цари и пророки",
    copy: "Кто правил, кто пророчествовал и в какие годы.",
    image: import.meta.env.BASE_URL + "media/timeline-preview.webp",
  },
  {
    id: "cross-references",
    title: "Параллельные места",
    copy: "Стихи, которые говорят о том же.",
    image: import.meta.env.BASE_URL + "media/cross-references-preview.webp",
  },
  {
    id: "interlinear",
    title: "Подстрочник",
    copy: "Русский перевод под каждым словом оригинала.",
    image: import.meta.env.BASE_URL + "media/interlinear-preview.webp",
  },
  {
    id: "morphology",
    title: "Морфология",
    copy: "В какой форме стоит слово: время, число, род.",
    image: import.meta.env.BASE_URL + "media/morphology-preview.webp",
  },
  {
    id: "grammar",
    title: "Грамматика",
    copy: "Коротко о том, как устроен язык оригинала.",
    image: import.meta.env.BASE_URL + "media/grammar-preview.webp",
  },
  {
    id: "annotations",
    title: "Заметки",
    copy: "Записывайте мысли прямо у стиха. Они сохранятся там же.",
    image: import.meta.env.BASE_URL + "media/annotations-preview.webp",
  },
];
export const releases = "https://github.com/lucas23456/Bible-Releases/releases";
export const version = "1.0.4";
// GitHub Releases v1.0.4, asset sizes in bytes.
export const downloads = [
  ["Windows", "Установщик · EXE", `Bible-Setup-${version}.exe`, 1036542925],
  ["macOS", "Apple Silicon · DMG", `Bible-${version}-arm64.dmg`, 974745712],
  ["macOS", "Intel · DMG", `Bible-${version}-x64.dmg`, 981357828],
  ["Android", "Приложение · APK", `Bible-Android-${version}.apk`, 216906860],
];

export const sizeLabel = (bytes) =>
  Math.round(bytes / 1e6).toLocaleString("ru-RU") + " МБ";
