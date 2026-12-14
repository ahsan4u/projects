"use client";

import { useState } from "react";
import styles from "./page.module.css";

type TemplateOption = {
  id: "templete-1" | "templete-2" | "templete-3" | "templete-4";
  label: string;
  filename: string;
  src: string;
};

const TEMPLATES: TemplateOption[] = [
  {
    id: "templete-1",
    label: "Templete 1",
    filename: "orthopedic-homepage.html",
    src: "/templates/orthopedic-homepage.html",
  },
  {
    id: "templete-2",
    label: "Templete 2",
    filename: "orthopedic-homepage-option-2.html",
    src: "/templates/orthopedic-homepage-option-2.html",
  },
  {
    id: "templete-3",
    label: "Templete 3",
    filename: "orthopedic-homepage-option-3.html",
    src: "/templates/orthopedic-homepage-option-3.html",
  },
  {
    id: "templete-4",
    label: "Templete 4",
    filename: "orthopedic-homepage-option-4.html",
    src: "/templates/orthopedic-homepage-option-4.html",
  },
];

export default function Home() {
  const [activeId, setActiveId] = useState<TemplateOption["id"]>("templete-1");
  const activeTemplate =
    TEMPLATES.find((item) => item.id === activeId) ?? TEMPLATES[0];

  return (
    <div className={styles.shell}>
      <main className={styles.viewerWrap}>
        <iframe
          key={activeTemplate.id}
          id="template-preview-frame"
          className={styles.frame}
          src={activeTemplate.src}
          title={`${activeTemplate.label} (${activeTemplate.filename})`}
        />
      </main>

      <nav className={styles.bottomDock} aria-label="Template switcher">
        <div className={styles.tabs} role="tablist" aria-label="Templates">
          {TEMPLATES.map((tpl) => {
            const isActive = tpl.id === activeId;
            return (
              <button
                key={tpl.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls="template-preview-frame"
                id={`tab-${tpl.id}`}
                title={tpl.filename}
                className={`${styles.tab} ${isActive ? styles.tabActive : ""}`}
                onClick={() => setActiveId(tpl.id)}
              >
                {tpl.label}
              </button>
            );
          })}
        </div>

        <a
          className={styles.openBtn}
          href={activeTemplate.src}
          target="_blank"
          rel="noopener noreferrer"
          title={`Open ${activeTemplate.label} in new tab`}
          aria-label={`Open ${activeTemplate.label} in new tab`}
        >
          ↗
        </a>
      </nav>
    </div>
  );
}
