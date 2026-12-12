"use client";

import Image from "next/image";
import { useId, useState, type KeyboardEvent } from "react";
import type { Img } from "@/lib/content";
import type { ProjectPlanTab } from "@/lib/project-detail";
import ProjectLightbox, { useLightbox } from "./ProjectLightbox";

export default function ProjectPlansTabs({ tabs, note }: { tabs: ProjectPlanTab[]; note: string }) {
  const [active, setActive] = useState(0);
  const [subActive, setSubActive] = useState(0);
  const idBase = useId().replace(/:/g, "");

  const currentTab = tabs[active];
  const subTabs = currentTab?.subTabs;
  const activePhotos: Img[] = subTabs
    ? subTabs.map((s) => s.image)
    : tabs.map((t) => t.image).filter((x): x is Img => Boolean(x));

  const { openIndex, setOpenIndex, move } = useLightbox(activePhotos.length);

  const onOuterKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const next = (active + d + tabs.length) % tabs.length;
    setActive(next);
    setSubActive(0);
    document.getElementById(`${idBase}-tab-${next}`)?.focus();
  };

  const onSubKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (!subTabs?.length) return;
    const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const next = (subActive + d + subTabs.length) % subTabs.length;
    setSubActive(next);
    document.getElementById(`${idBase}-sub-${next}`)?.focus();
  };

  const activeImage: Img | undefined = subTabs ? subTabs[subActive]?.image ?? subTabs[0]?.image : currentTab?.image;
  const activeLightboxIndex = subTabs
    ? subActive
    : tabs
        .slice(0, active)
        .filter((t) => Boolean(t.image)).length;

  return (
    <div className="pj-plans-tabs">
      <div className="pj-plans-tablist" role="tablist" onKeyDown={onOuterKeyDown}>
        {tabs.map((tab, i) => (
          <button
            key={tab.label}
            id={`${idBase}-tab-${i}`}
            type="button"
            role="tab"
            className={`pj-plan-tab${i === active ? " is-active" : ""}`}
            aria-selected={i === active}
            aria-controls={`${idBase}-panel-${i}`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => {
              setActive(i);
              setSubActive(0);
              setOpenIndex(null);
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {subTabs && subTabs.length > 0 && (
        <div className="pj-plans-subtablist" role="tablist" aria-label={`${currentTab.label} plans`} onKeyDown={onSubKeyDown}>
          {subTabs.map((sub, si) => (
            <button
              key={sub.label}
              id={`${idBase}-sub-${si}`}
              type="button"
              role="tab"
              className={`pj-plan-subtab${si === subActive ? " is-active" : ""}`}
              aria-selected={si === subActive}
              tabIndex={si === subActive ? 0 : -1}
              onClick={() => {
                setSubActive(si);
                setOpenIndex(null);
              }}
            >
              {sub.label}
            </button>
          ))}
        </div>
      )}

      {activeImage && (
        <div id={`${idBase}-panel-${active}`} role="tabpanel" aria-labelledby={`${idBase}-tab-${active}`} className="pj-plan-panel">
          <button
            type="button"
            className="pj-plan-img-btn"
            onClick={() => setOpenIndex(activeLightboxIndex)}
            aria-label={`Enlarge ${subTabs ? subTabs[subActive]?.label ?? currentTab.label : currentTab.label}`}
          >
            <Image
              key={activeImage.src}
              src={activeImage.src}
              width={activeImage.width}
              height={activeImage.height}
              alt={activeImage.alt}
              sizes="(max-width: 1199px) 100vw, 1170px"
            />
          </button>
        </div>
      )}

      <p className="pj-plans-note">{note}</p>

      {openIndex !== null && activePhotos.length > 0 && (
        <ProjectLightbox photos={activePhotos} index={openIndex} onClose={() => setOpenIndex(null)} onMove={move} />
      )}
    </div>
  );
}
