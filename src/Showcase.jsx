import React, { useState } from "react";
import { Maximize2, ArrowUpRight } from "lucide-react";
import { tour } from "./content";

export default function Showcase({ open }) {
  const [active, select] = useState(0);
  const [id, title, copy, detail] = tour[active];
  const buttons = tour.map(([, label], i) => (
    <button
      key={label}
      aria-pressed={i === active}
      aria-controls="tour-view"
      onClick={() => select(i)}
    >
      {label}
    </button>
  ));
  return (
    <section className="showcase reveal" id="app">
      <h2>Внутри приложения</h2>
      <div className="tabs" role="group" aria-label="Возможности приложения">
        {buttons.slice(0, -2)}
        <span className="last-tools">{buttons.slice(-2)}</span>
      </div>
      <div id="tour-view" aria-live="polite">
        {detail ? (
          <div className="tour-detail" key={id}>
            <img src={"/media/" + detail.icon + ".png"} alt="" />
            <h3>{detail.example}</h3>
            <p>{copy}</p>
          </div>
        ) : (
          <>
            <button
              className="screen"
              aria-label="Увеличить снимок экрана"
              onClick={() => open({ type: "image", id, title })}
            >
              <img
                key={id}
                loading="lazy"
                src={"/media/" + id + "-preview.webp"}
                alt={title + " в Sola Scriptura"}
              />
              <span>
                <Maximize2 />
              </span>
            </button>
            <p key={id}>{copy}</p>
          </>
        )}
      </div>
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
                  id: tour[index][0],
                  title: tour[index][1],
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
