import assert from "node:assert/strict";
import { chromium } from "playwright";
import { preview } from "vite";

const server = await preview({ preview: { host: "127.0.0.1", port: 4191 } });
const browser = await chromium.launch({ channel: "chrome" });
const errors = [];
const headings = ["Обзор", "Возможности", "Поиск по Библии", "Обновления", "Скачать"];

async function check(width, height) {
  const page = await browser.newPage({
    viewport: { width, height },
    reducedMotion: "reduce",
  });
  page.setDefaultTimeout(6000);
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (event) => {
    if (event.type() === "error") errors.push(event.text());
  });
  page.on("response", (response) => {
    if (response.status() >= 400) errors.push(response.url());
  });
  const locate = (selector) => page.locator(selector);
  const close = async () => {
    await page.keyboard.press("Escape");
    await locate("dialog").waitFor({ state: "detached" });
  };
  await page.goto(server.resolvedUrls.local[0]);
  await page.evaluate(() => document.fonts.ready);
  await locate("h1").waitFor();
  const hero = await locate(".heading small").boundingBox();
  assert.ok(hero.y + hero.height <= height);
  assert.deepEqual(
    await locate("a[href^='#']").evaluateAll((links) =>
      links.filter((a) => !document.getElementById(a.hash.slice(1))).map((a) => a.href),
    ),
    [],
  );
  assert.doesNotMatch(await locate("body").textContent(), /\p{Emoji_Presentation}/u);
  for (const selector of [".sections > *, .bar .primary", "footer nav > *"]) {
    assert.deepEqual(
      await locate(selector)
        .allTextContents()
        .then((labels) => labels.map((s) => s.trim())),
      headings,
    );
  }
  for (const selector of [
    ".bar .primary",
    ".hero .primary",
    "#download button",
    "footer nav button:last-child",
  ]) {
    const button = locate(selector);
    assert.ok((await button.boundingBox()).height >= 44, selector);
    await button.click();
    await locate("dialog.download").waitFor();
    assert.equal(await locate("dialog.download .platform").count(), 4);
    assert.ok(
      await locate(".platform").evaluateAll((links) =>
        links.every((a) => a.offsetHeight >= 44),
      ),
    );
    await close();
  }
  if (width <= 720) await locate(".menu-toggle").click();
  await locate(".sections button").click();
  await locate("input[type=search]").fill("Ин 3:16");
  await locate(".submit").click();
  await locate(".passage mark").waitFor();
  await close();
  await locate(".hero-actions a").click();
  await page.waitForURL("**/#study");
  assert.equal(await locate(".features article").count(), 6);
  assert.ok(
    await locate(".copy p").evaluateAll((items) =>
      items.every(
        (p) => p.offsetHeight <= parseFloat(getComputedStyle(p).lineHeight) * 2 + 1,
      ),
    ),
    "Card text wraps",
  );
  await locate(".morph button").click();
  const selected = locate("[role=tab][aria-selected=true]");
  assert.equal(await selected.innerText(), "Морфология");
  await page.keyboard.press("End");
  assert.equal(await selected.innerText(), "Заметки");
  await page.keyboard.press("ArrowRight");
  assert.equal(await selected.innerText(), "Чтение");
  await page.keyboard.press("ArrowLeft");
  assert.equal(await selected.innerText(), "Заметки");
  await page.keyboard.press("Home");
  const tabs = page.getByRole("tab");
  assert.equal(await tabs.count(), 14);
  const shots = new Set();
  const captions = new Set();
  for (let i = 0; i < 14; i++) {
    if (i) await page.keyboard.press("ArrowRight");
    const panel = page.getByRole("tabpanel");
    assert.equal(
      await selected.getAttribute("aria-controls"),
      await panel.getAttribute("id"),
    );
    assert.ok(
      await selected.evaluate(
        (el) =>
          document.activeElement === el &&
          el.getBoundingClientRect().left >= 0 &&
          el.getBoundingClientRect().right <= innerWidth + 1,
      ),
    );
    captions.add(await panel.locator("p").innerText());
    if (await panel.locator("img").count()) {
      shots.add(
        await panel.locator("img").evaluate(async (img) => {
          await img.decode();
          return img.src;
        }),
      );
    } else await panel.locator(".missing-shot").waitFor();
    assert.ok(
      await page.evaluate(() => document.documentElement.scrollWidth === innerWidth),
    );
  }
  assert.equal(shots.size, 7);
  assert.equal(captions.size, 14);
  await page.keyboard.press("Home");
  await locate(".screen").click();
  const previewButton = locate(".image-scroll button");
  assert.ok(
    (await previewButton.boundingBox()).width >
      (await locate(".screen img").evaluate((img) => img.parentElement.offsetWidth)),
  );
  const before = await previewButton.getAttribute("aria-label");
  await previewButton.click();
  assert.notEqual(await previewButton.getAttribute("aria-label"), before);
  await close();
  for (const item of await locate("details summary").all()) await item.click();
  await locate(".credits button").click();
  assert.equal(await locate("dialog.art a").count(), 6);
  await close();
  assert.ok(
    await page.evaluate(() => document.documentElement.scrollWidth === innerWidth),
  );
  console.log(width, height, "OK");
  await page.close();
}

try {
  for (const [width, height] of [
    [360, 640],
    [768, 1024],
    [1280, 720],
    [1920, 1080],
  ])
    await check(width, height);
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
  await server.close();
}
