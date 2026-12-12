"use client";

import Image from "next/image";
import { useId, useState, type KeyboardEvent } from "react";
import type { ProjectGalleryGroup } from "@/lib/project-detail";
import ProjectLightbox, { useLightbox } from "./ProjectLightbox";

export default function ProjectGallery({ groups }: { groups: ProjectGalleryGroup[] }) {
  const [active, setActive] = useState(0);
  const idBase = useId().replace(/:/g, "");
  const currentPhotos = groups[active]?.photos ?? [];
  const { openIndex, setOpenIndex, move } = useLightbox(currentPhotos.length);

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const next = (active + d + groups.length) % groups.length;
    setActive(next);
    setOpenIndex(null);
    document.getElementById(`${idBase}-tab-${next}`)?.focus();
  };

  return (
    <div className="pj-gallery">
      <div className="pj-gallery-filters" role="tablist" onKeyDown={onKeyDown}>
        {groups.map((group, i) => (
          <button
            key={group.label}
            id={`${idBase}-tab-${i}`}
            type="button"
            role="tab"
            className={`pj-gallery-filter${i === active ? " is-active" : ""}`}
            aria-selected={i === active}
            aria-controls={`${idBase}-panel-${i}`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => {
              setActive(i);
              setOpenIndex(null);
            }}
          >
            {group.label}
          </button>
        ))}
      </div>

      {groups.map((group, gi) => (
        <div
          key={group.label}
          id={`${idBase}-panel-${gi}`}
          role="tabpanel"
          aria-labelledby={`${idBase}-tab-${gi}`}
          hidden={gi !== active}
        >
          <ul className="pj-gallery-grid">
            {group.photos.map((photo, pi) => (
              <li key={`${group.label}-${photo.src}`} className="pj-gallery-item">
                <button
                  type="button"
                  className="pj-gallery-card"
                  onClick={() => setOpenIndex(pi)}
                  aria-label={`Open ${photo.alt || `${group.label} photo ${pi + 1}`}`}
                >
                  <Image
                    src={photo.src}
                    width={photo.width}
                    height={photo.height}
                    alt={photo.alt}
                    sizes="(max-width: 767px) 100vw, (max-width: 1024px) 33vw, 280px"
                  />
                  <span className="pj-gallery-overlay" aria-hidden="true">
                    <i className="opal-icon-search" />
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      ))}

      {openIndex !== null && (
        <ProjectLightbox photos={currentPhotos} index={openIndex} onClose={() => setOpenIndex(null)} onMove={move} />
      )}
    </div>
  );
}
