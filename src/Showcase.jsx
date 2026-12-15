import React, { useState } from "react";
import { Image as ImageIcon, Maximize2, ArrowUpRight } from "lucide-react";
import { tour } from "./content";
import "./showcase.css";

export function AppShot({ image, title }) {
  return (
    <span className="app-shot">
      <img src={image} alt={title + " в Sola Scriptura"} loading="lazy" />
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
          tabIndex={image ? undefined : 0}
        >
          {i === active && (
            <>
              <p>{copy}</p>
              {image ? (
                <button
                  className="screen"
                  aria-label={"Увеличить снимок экрана — " + title}
                  onClick={() => open({ type: "image", image, title })}
                >
                  <AppShot image={image} title={title} />
                  <Maximize2 />
                </button>
              ) : (
                <div className="missing-shot">
                  <ImageIcon />
                  <h3>{title}</h3>
                  <span>Снимок экрана пока не добавлен</span>
                </div>
              )}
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
    "Сравнивайте Синодальный перевод с оригиналом. При прокрутке обе колонки движутся вместе.",
    1,
  ],
  [
    "word",
    "Что значит это слово?",
    "По номеру Стронга найдите значение слова и другие стихи, где оно встречается.",
    4,
  ],
  [
    "notes",
    "Толкования рядом с текстом",
    "Выберите стих, чтобы читать комментарий Лопухина или Баркли рядом с главой.",
    2,
  ],
];
export function Features({ open }) {
  return (
    <section className="features reveal" id="study" aria-label="Возможности">
      {features.map(([kind, title, body, index]) => (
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
              <>
                <img src="/media/son.jpg" loading="lazy" alt="" />
              </>
            )}
          </div>
          <div className="copy">
            <h3>{title}</h3>
            <p>{body}</p>
            <button
              aria-label={"Посмотреть в приложении — " + title}
              onClick={() =>
                open({
                  type: "image",
                  image: tour[index].image,
                  title: tour[index].title,
                })
              }
            >
              <ArrowUpRight />
            </button>
          </div>
        </article>
      ))}
    </section>
  );
}
