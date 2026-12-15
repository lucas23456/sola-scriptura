import fs from "node:fs";
import { gzipSync, gunzipSync } from "node:zlib";
import { homedir } from "node:os";
import { join } from "node:path";

const project =
  process.argv[2] || join(homedir(), "OneDrive/Desktop/BibleQuoteModern");
const path = join(project, "public/mobile-data/modules/525354.bqpack");
const { books } = JSON.parse(gunzipSync(fs.readFileSync(path)));
const bible = books.map(({ fullName, shortName, chapters }) => ({
  name: fullName.replace("(неканон.) ", ""),
  short: shortName.replaceAll(".", ""),
  chapters: Object.fromEntries(
    Object.entries(chapters).map(([key, verses]) => [
      key,
      verses.map(([id, text]) => [id, text]),
    ]),
  ),
}));
fs.writeFileSync(
  "public/text.gz",
  gzipSync(JSON.stringify(bible), { level: 9 }),
);
console.log(bible.length, "books");
