import React from "react";
import { ChevronDown } from "lucide-react";
import { downloads, library, minimumOS, sizeLabel, version } from "./content";
import "./library.css";

export default function Library() {
  return (
    <section className="trust reveal" aria-labelledby="library-title">
      <h2 id="library-title">Библиотека и установка</h2>
      <div>
        <h3>Из библиотеки для Android</h3>
        {library.map(([title, entries]) => (
          <details key={title}>
            <summary>
              {title} <ChevronDown />
            </summary>
            {entries.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </details>
        ))}
      </div>
      <div>
        <h3>Установщики версии {version}</h3>
        <dl>
          {downloads.map(([platform, details, file, bytes]) => (
            <div key={file}>
              <dt>
                {platform} {platform === "macOS" && details.split(" · ")[0]}
              </dt>
              <dd>{sizeLabel(bytes)}</dd>
            </div>
          ))}
        </dl>
        {Object.entries(minimumOS).map(([system, minimum]) => (
          <p key={system}>
            {system} {minimum ?? "— минимальная версия уточняется"}.
          </p>
        ))}
      </div>
    </section>
  );
}
