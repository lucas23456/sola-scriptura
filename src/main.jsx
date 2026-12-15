import React, { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowDownToLine,
  ArrowUpRight,
  ChevronDown,
  X,
  Monitor,
  Smartphone,
  Laptop,
} from "lucide-react";
import { paintings, downloads, version, releases, sizeLabel } from "./content";
import Showcase, { AppShot, Features } from "./Showcase";
import Library from "./Library";
import Reader from "./Reader";
import "@fontsource/instrument-serif/latin-400.css";
import "@fontsource/instrument-serif/latin-400-italic.css";
import "./style.css";
import Folio from "./Folio";
import "./folio.css";
import "./navigation.css";
import "./features.css";

function Links({ open }) {
  return (
    <>
      <a href="#app">Обзор</a>
      <a href="#study">Возможности</a>
      <button type="button" onClick={() => open({ type: "reader", text: "" })}>
        Поиск по Библии
      </button>
      <a href={releases}>Обновления</a>
    </>
  );
}

function Navigation({ open, download }) {
  const [expanded, toggle] = useState(false);
  const bar = useRef(null);
  const trigger = useRef(null);
  useEffect(() => {
    if (!expanded) return;
    const dismiss = (e) => {
      if (!bar.current.contains(e.target)) toggle(false);
    };
    const dismissOnEscape = (e) => {
      if (e.key === "Escape") {
        toggle(false);
        trigger.current.focus();
      }
    };
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    document.addEventListener("keydown", dismissOnEscape);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
      document.removeEventListener("keydown", dismissOnEscape);
    };
  }, [expanded]);
  return (
    <nav
      className="bar"
      ref={bar}
      aria-label="Основное меню"
      onClickCapture={(event) => {
        if (expanded && !trigger.current.contains(event.target)) {
          toggle(false);
          trigger.current.focus({ preventScroll: true });
        }
      }}
    >
      <a className="home" href="#top" aria-label="Sola Scriptura — в начало">
        <img src="/media/heart.png" alt="" />
      </a>
      <button
        type="button"
        className="menu-toggle"
        ref={trigger}
        aria-expanded={expanded}
        aria-controls="sections"
        onClick={() => toggle(!expanded)}
      >
        Меню <ChevronDown />
      </button>
      <div id="sections" className={expanded ? "sections expanded" : "sections"}>
        <Links open={open} />
      </div>
      <button type="button" className="primary" onClick={download}>
        Скачать <ArrowDownToLine />
      </button>
    </nav>
  );
}

function Hero({ download }) {
  return (
    <header id="top" className="hero">
      <div className="heading">
        <h1 lang="la">
          <span>Sola</span> <em>Scriptura</em>
        </h1>
        <p>Приложение для чтения и&nbsp;изучения Библии</p>
        <div className="hero-actions">
          <button type="button" className="primary" onClick={download}>
            Скачать <ArrowDownToLine />
          </button>
          <a href="#study">Смотреть возможности</a>
        </div>
        <small>Windows · macOS · Android · бесплатно</small>
      </div>
    </header>
  );
}

function Downloads() {
  return (
    <>
      <h2 id="modal-title">
        Скачать
        <br />
        Sola Scriptura
      </h2>
      <p>Версия {version} · Бесплатно</p>
      {downloads.map(([platform, details, file, bytes]) => {
        const Icon =
          platform === "Android" ? Smartphone : platform === "Windows" ? Monitor : Laptop;
        return (
          <a
            className="platform"
            key={file}
            href={releases + "/download/v" + version + "/" + file}
          >
            <Icon />
            <span>
              {platform}
              <small>
                {details} · {sizeLabel(bytes)}
              </small>
            </span>
            <ArrowDownToLine />
          </a>
        );
      })}
      <a className="all" href={releases}>
        Все выпуски на GitHub <ArrowUpRight />
      </a>
    </>
  );
}

function Modal({ info, close }) {
  const ref = useRef();
  const [zoom, setZoom] = useState(
    () => info.type === "image" && matchMedia("(max-width: 700px)").matches,
  );
  useEffect(() => {
    ref.current.showModal();
    const box = ref.current.querySelector(".image-scroll");
    if (box) box.scrollLeft = (box.scrollWidth - box.clientWidth) / 2;
  }, []);
  return (
    <dialog
      className={info.type}
      ref={ref}
      aria-labelledby={info.type === "image" ? undefined : "modal-title"}
      aria-label={info.type === "image" ? info.title : undefined}
      onClose={close}
      closedby="any"
    >
      <div className="panel">
        <button
          type="button"
          className="close"
          aria-label="Закрыть"
          onClick={() => ref.current.close()}
        >
          <X />
        </button>
        {info.type === "reader" && <Reader initial={info.text} />}
        {info.type === "download" && <Downloads />}
        {info.type === "image" && (
          <div className="image-scroll">
            <button
              type="button"
              className={zoom ? "zoomed" : ""}
              aria-label={zoom ? "Уменьшить" : "Увеличить"}
              onClick={(e) => {
                const box = e.currentTarget.parentElement;
                const rect = e.currentTarget.getBoundingClientRect();
                const x = e.detail ? (e.clientX - rect.left) / rect.width : 0.5;
                const y = e.detail ? (e.clientY - rect.top) / rect.height : 0.5;
                setZoom(!zoom);
                requestAnimationFrame(() => {
                  box.scrollLeft = x * box.scrollWidth - box.clientWidth / 2;
                  box.scrollTop = y * box.scrollHeight - box.clientHeight / 2;
                });
              }}
            >
              <AppShot image={info.image} title={info.title} />
            </button>
          </div>
        )}
        {info.type === "art" && (
          <>
            <h2 id="modal-title">Картины</h2>
            {paintings.map((story) => (
              <a
                key={story.photo}
                className="platform"
                href={"https://commons.wikimedia.org/wiki/File:" + story.file}
                target="_blank"
                rel="noreferrer"
              >
                <img alt="" src={"/media/" + story.photo + ".jpg"} />
                <span>{story.art}</span>
                <ArrowUpRight />
              </a>
            ))}
          </>
        )}
      </div>
    </dialog>
  );
}

function App() {
  const [modal, open] = useState(null);
  const download = () => open({ type: "download" });
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries)
        if (entry.isIntersecting) {
          entry.target.classList.add("seen");
          observer.unobserve(entry.target);
        }
    });
    for (const el of document.querySelectorAll(".reveal")) observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return (
    <>
      <Navigation open={open} download={download} />
      <main>
        <Folio>
          <Hero download={download} />
        </Folio>
        <Showcase open={open} />
        <Features open={open} />
        <Library />
        <section id="download" className="reveal">
          <img src="/media/heart.png" alt="" loading="lazy" />
          <h2>
            Писание
            <br />
            всегда под рукой
          </h2>
          <p>Бесплатно для Windows, macOS и Android</p>
          <button type="button" className="primary" onClick={download}>
            Скачать Sola Scriptura <ArrowDownToLine />
          </button>
        </section>
      </main>
      <footer>
        <nav aria-label="Меню в подвале">
          <Links open={open} />
          <button type="button" onClick={download}>
            Скачать
          </button>
        </nav>
        <a className="brand" href="#top">
          Sola Scriptura
        </a>
        <div className="credits">
          <span>© Sola Scriptura</span>
          <button type="button" onClick={() => open({ type: "art" })}>
            Картины
          </button>
          <a href="https://github.com/lucas23456/Bible-Releases">
            GitHub <ArrowUpRight />
          </a>
        </div>
      </footer>
      {modal && <Modal info={modal} close={() => open(null)} />}
    </>
  );
}
createRoot(document.getElementById("root")).render(<App />);
