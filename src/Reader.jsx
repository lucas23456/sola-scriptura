import React, { useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, Search } from "lucide-react";
import { loadBible, lookup } from "./bible";

function SearchBox({ submit, initial = "" }) {
  const [value, setValue] = useState(initial);

  return (
    <search>
      <form
        className="search"
        onSubmit={(e) => {
          e.preventDefault();
          const q = value.trim();
          const input = e.currentTarget.querySelector("input");
          if (!q) return input.focus();
          input.blur();
          submit(q);
        }}
      >
        <Search aria-hidden="true" />
        <input
          type="search"
          aria-label="Поиск по Библии"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Слово или ссылка, например Ин 3:16"
          maxLength={160}
        />
        <button type="submit" className="submit" aria-label="Найти">
          <ArrowRight />
        </button>
      </form>
    </search>
  );
}

export default function Reader({ initial }) {
  const [query, search] = useState({ text: initial });
  const [result, set] = useState(null);
  const [place, read] = useState(null);
  const [limit, more] = useState(30);
  const body = useRef();
  useEffect(() => {
    let active = true;
    set(null);
    read(null);
    more(30);
    if (!query.text) return;
    loadBible()
      .then((books) => {
        if (!active) return;
        const found = lookup(books, query.text);
        if (Array.isArray(found)) set(found);
        else read(found);
      })
      .catch(() => {
        if (active) set(false);
      });
    return () => {
      active = false;
    };
  }, [query]);
  useEffect(() => {
    const el = body.current;
    if (!place && !result) return;
    const target = el.querySelector("mark");
    el.scrollTop = target ? target.offsetTop - el.clientHeight * 0.3 : 0;
  }, [place, result]);
  return (
    <>
      <div className="reader-head">
        <h2 id="modal-title">Синодальный перевод</h2>
        <SearchBox initial={initial} submit={(text) => search({ text })} />
      </div>
      {place && (
        <div className="chapter">
          <button
            type="button"
            aria-label="Предыдущая глава"
            disabled={!place.book.chapters[place.chapter - 1]}
            onClick={() => read({ ...place, chapter: place.chapter - 1, verse: 0 })}
          >
            <ChevronLeft />
          </button>
          <b>
            {place.book.name} {place.chapter}
          </b>
          <button
            type="button"
            aria-label="Следующая глава"
            disabled={!place.book.chapters[place.chapter + 1]}
            onClick={() => read({ ...place, chapter: place.chapter + 1, verse: 0 })}
          >
            <ChevronRight />
          </button>
        </div>
      )}
      {place && result && (
        <button type="button" className="back" onClick={() => read(null)}>
          <ChevronLeft /> К результатам поиска
        </button>
      )}
      <div className="passage" ref={body} aria-live="polite">
        {!query.text ? (
          <p>Введите слово, фразу или ссылку на стих.</p>
        ) : place ? (
          place.book.chapters[place.chapter].map(([n, t]) => {
            const Tag = n === place.verse ? "mark" : "p";
            return (
              <Tag key={n}>
                <sup>{n}</sup> {t}
              </Tag>
            );
          })
        ) : result === null ? (
          <p>Открываем текст…</p>
        ) : result === false ? (
          <p>Не удалось загрузить текст. Проверьте соединение и повторите поиск.</p>
        ) : result.length ? (
          <>
            <small>Найдено стихов: {result.length}</small>
            {result.slice(0, limit).map((item) => (
              <button
                type="button"
                className="hit"
                key={`${item.book.name}-${item.chapter}-${item.verse}`}
                onClick={() => read(item)}
              >
                <b>
                  {item.book.name} {item.chapter}:{item.verse}
                </b>
                {item.text}
              </button>
            ))}
            {result.length > limit && (
              <button type="button" className="more" onClick={() => more(limit + 30)}>
                Показать ещё
              </button>
            )}
          </>
        ) : (
          <p>
            Ничего не найдено. Проверьте ссылку или попробуйте короткую фразу, например «в
            начале».
          </p>
        )}
      </div>
    </>
  );
}
