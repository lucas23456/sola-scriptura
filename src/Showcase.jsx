import React, { useState } from "react";
import { Maximize2, ArrowUpRight } from "lucide-react";
import { tour } from "./content";
import "./showcase.css";

export function AppShot({ image, title }) {
  return (
    <span className="app-shot">
      <img
        src={image}
        alt={title + " в Sola Scriptura"}
        width="2310"
        height="1400"
        loading="lazy"
      />
    </span>
  );
}

export default function Showcase({ open }) {
  const [active, select] = useState(0);
  function activate(tab, index) {
    select(index);
    const list = tab.parentElement;
    if (list.scrollWidth > list.clientWidth) {
      list.scrollLeft = tab.offsetLeft - (list.clientWidth - tab.offsetWidth) / 2;
    }
  }

  function navigate(event, index) {
    const next = {
      ArrowRight: (index + 1) % tour.length,
      ArrowLeft: (index + tour.length - 1) % tour.length,
      Home: 0,
      End: tour.length - 1,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    const tab = event.currentTarget.parentElement.children[next];
    tab.focus({ preventScroll: true });
    activate(tab, next);
  }

  return (
    <section className="showcase reveal" id="app">
      <h2 id="tour-heading">Внутри приложения</h2>
      <div className="tabs" role="tablist" aria-labelledby="tour-heading">
        {tour.map(({ id, title }, i) => (
          <button
            type="button"
            key={id}
            role="tab"
            id={"tab-" + id}
            aria-selected={i === active}
            aria-controls={"panel-" + id}
            tabIndex={i === active ? 0 : -1}
            onKeyDown={(event) => navigate(event, i)}
            onClick={(event) => activate(event.currentTarget, i)}
          >
            {title}
          </button>
        ))}
      </div>
      {tour.map(({ id, title, copy, image }, i) => (
        <div
          key={id}
          role="tabpanel"
          id={"panel-" + id}
          aria-labelledby={"tab-" + id}
          hidden={i !== active}
        >
          {i === active && (
            <>
              <p>{copy}</p>
              <button
                type="button"
                className="screen"
                aria-label={"Увеличить снимок экрана — " + title}
                onClick={() => open({ type: "image", image, title })}
              >
                <AppShot image={image} title={title} />
                <Maximize2 />
              </button>
            </>
          )}
        </div>
      ))}
    </section>
  );
}

const features = [
  [
    "parallel",
    "Одна глава, два перевода",
    "Сравнивайте стихи в двух колонках.",
    "parallel",
  ],
  ["word", "Что значит это слово?", "Нажмите на слово или введите номер Стронга.", "strong"],
  [
    "notes",
    "Толкования рядом с текстом",
    "Выберите стих, и пояснение появится рядом.",
    "commentary",
  ],
  ["morph", "Иврит и греческий", "Разбирайте слова оригинала. Знать языки не нужно.", "morphology"],
  ["offline", "Без интернета", "Ни Wi-Fi, ни мобильной сети. Всё уже на устройстве.", "download"],
];

export function Features({ open }) {
  function explore(target) {
    if (target === "download") return open({ type: "download" });
    const item = tour.find(({ id }) => id === target);
    return open({ type: "image", ...item });
  }

  return (
    <section className="features reveal" id="study" aria-label="Возможности">
      {features.map(([kind, title, body, target]) => (
        <article className={kind} key={kind}>
          <div className="art" aria-hidden="true">
            {kind === "parallel" && (
              <>
                <div>
                  <small>Бытие 1:1</small>В начале сотворил Бог небо и землю.
                </div>
                <div dir="rtl" lang="he">
                  <small>בראשית א</small>בְּרֵאשִׁית בָּרָא אֱלֹהִים אֵת הַשָּׁמַיִם וְאֵת הָאָרֶץ׃
                </div>
              </>
            )}
            {kind === "word" && (
              <>
                <small>G3056</small>
                <span lang="grc">λόγος</span>
                <em>слово</em>
              </>
            )}
            {kind === "notes" && (
              <img
                src={import.meta.env.BASE_URL + "media/son.jpg"}
                width="2310"
                height="1400"
                loading="lazy"
                alt=""
              />
            )}
            {kind === "offline" && (
              <img
                src={import.meta.env.BASE_URL + "media/storm.jpg"}
                width="2310"
                height="1400"
                loading="lazy"
                alt=""
              />
            )}
            {kind === "morph" && (
              <>
                <span lang="he" dir="rtl">
                  בָּרָא
                </span>
                <span lang="grc">ἐποίησεν</span>
                <em>сотворил</em>
              </>
            )}
          </div>
          <div className="copy">
            <h3>{title}</h3>
            <p>{body}</p>
            <button
              type="button"
              aria-label={
                target === "download" ? "Скачать для чтения без интернета" : title
              }
              onClick={() => explore(target)}
            >
              <ArrowUpRight />
            </button>
          </div>
        </article>
      ))}
    </section>
  );
}
