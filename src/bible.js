let loading;
export function loadBible() {
  if (!loading)
    loading = fetch(import.meta.env.BASE_URL + "text.gz")
      .then(async (response) => {
        if (!response.ok) throw Error();
        const bytes = new Uint8Array(await response.arrayBuffer());
        const body =
          bytes[0] === 31
            ? new Blob([bytes])
                .stream()
                .pipeThrough(new DecompressionStream("gzip"))
            : bytes;
        return new Response(body).json();
      })
      .catch((err) => {
        loading = null;
        throw err;
      });
  return loading;
}
const normalize = (s) =>
  s
    .toLowerCase()
    .replaceAll("ё", "е")
    .replace(/[^а-яa-z0-9]+/g, " ")
    .trim();
const bookKey = (s) =>
  normalize(s)
    .replace(/^([123]) (?:я|е) /, "$1")
    .replace(/^(?:от|к) /, "")
    .replaceAll(" ", "");
const aliases = {
  псалом: "пс",
  псалмы: "пс",
  псалтырь: "пс",
  мф: "матф",
  мт: "матф",
  мк: "мар",
  лк: "лук",
  ин: "иоан",
  иоанн: "иоан",
  бытие: "быт",
  евангелиеотиоанна: "иоан",
  откр: "откр",
  римлянам: "рим",
  кор: "1кор",
};
export function lookup(books, query) {
  const ref = query.trim().match(/^(.+?)\s*(\d+)(?:\s*[:,.]\s*(\d+))?$/);
  if (ref) {
    const key = bookKey(ref[1]);
    const book = books.find(
      (b) =>
        bookKey(b.name) === key || bookKey(b.short) === (aliases[key] || key),
    );
    if (book) {
      const chapter = Number(ref[2]),
        verse = Number(ref[3] || 0);
      const rows = book.chapters[chapter];
      if (!rows || (ref[3] && !rows.some(([n]) => n === verse))) return [];
      return { book, chapter, verse };
    }
  }
  const needle = normalize(query);
  if (!needle) return [];
  const found = [];
  for (const book of books) {
    for (const [chapter, lines] of Object.entries(book.chapters)) {
      for (const [verse, text] of lines) {
        if (normalize(text).includes(needle))
          found.push({ book, chapter: Number(chapter), verse, text });
      }
    }
  }
  return found;
}
