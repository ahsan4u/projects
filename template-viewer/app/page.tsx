"use client";

import { useState } from "react";
import styles from "./page.module.css";

type TemplateOption = {
  id: "templete-1" | "templete-2" | "templete-3";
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
];

export default function Home() {
  const [activeId, setActiveId] = useState<TemplateOption["id"]>("templete-1");
  const activeTemplate =
    TEMPLATES.find((item) => item.id === activeId) ?? TEMPLATES[0];

  return (
    <div className={styles.shell}>
      <header className={styles.topbar}>
        <div className={styles.topbarInner}>
          <div className={styles.headerRow}>
            <div className={styles.titleGroup}>
              <span className={styles.badge}>Preview Switcher</span>
              <h1 className={styles.heading}>Orthopedic Homepage Templates</h1>
            </div>
            <a
              className={styles.openLink}
              href={activeTemplate.src}
              target="_blank"
              rel="noopener noreferrer"
            >
              Open {activeTemplate.label} in new tab ↗
            </a>
          </div>

          <div className={styles.tabs} role="tablist" aria-label="Template switcher">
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
                  className={`${styles.tab} ${isActive ? styles.tabActive : ""}`}
                  onClick={() => setActiveId(tpl.id)}
                >
                  <span className={styles.tabText}>
                    <span className={styles.tabTitle}>{tpl.label}</span>
                    <span className={styles.tabFile}>{tpl.filename}</span>
                  </span>
                  <span className={styles.tabPill}>
                    {isActive ? "Active" : "View"}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </header>

      <main className={styles.viewerWrap}>
        <iframe
          key={activeTemplate.id}
          id="template-preview-frame"
          className={styles.frame}
          src={activeTemplate.src}
          title={`${activeTemplate.label} (${activeTemplate.filename})`}
        />
      </main>
    </div>
  );
}
