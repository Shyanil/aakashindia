"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { ProjectVideoCard } from "@/lib/project-detail";

export default function ProjectTestimonialsCarousel({ items }: { items: ProjectVideoCard[] }) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const cardStep = useCallback(() => {
    const track = trackRef.current;
    const card = track?.querySelector<HTMLElement>(".aci-video-card");
    if (!track || !card) return 0;
    const gap = parseFloat(getComputedStyle(track).gap) || 0;
    return card.getBoundingClientRect().width + gap;
  }, []);

  const updateArrows = useCallback(() => {
    const vp = viewportRef.current;
    if (!vp) return;
    setCanPrev(vp.scrollLeft > 2);
    setCanNext(vp.scrollLeft + vp.clientWidth < vp.scrollWidth - 2);
  }, []);

  useEffect(() => {
    const vp = viewportRef.current;
    if (!vp) return;
    updateArrows();
    vp.addEventListener("scroll", updateArrows, { passive: true });
    window.addEventListener("resize", updateArrows);
    return () => {
      vp.removeEventListener("scroll", updateArrows);
      window.removeEventListener("resize", updateArrows);
    };
  }, [updateArrows]);

  const scrollByCard = (dir: -1 | 1) => {
    viewportRef.current?.scrollBy({ left: dir * cardStep(), behavior: "smooth" });
  };

  return (
    <div className="aci-videos" aria-label="Aakash India videos">
      <div ref={viewportRef} className="aci-video-viewport">
        <div ref={trackRef} className="aci-video-track">
          {items.map((item) => (
            <a
              key={item.href}
              className="aci-video-card"
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={item.ariaLabel}
            >
              <span className="aci-video-image">
                <Image
                  src={item.thumbnail.src}
                  width={item.thumbnail.width}
                  height={item.thumbnail.height}
                  alt={item.thumbnail.alt}
                  sizes="(max-width: 575px) 85vw, (max-width: 900px) 50vw, 33vw"
                />
                <span className="aci-video-play" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </span>
              </span>
              <span className="aci-video-copy">Watch the video ↗</span>
            </a>
          ))}
        </div>
      </div>
      <div className="aci-video-controls">
        <button
          className="aci-video-arrow aci-video-prev"
          type="button"
          aria-label="Previous video"
          disabled={!canPrev}
          onClick={() => scrollByCard(-1)}
        >
          ‹
        </button>
        <button
          className="aci-video-arrow aci-video-next"
          type="button"
          aria-label="Next video"
          disabled={!canNext}
          onClick={() => scrollByCard(1)}
        >
          ›
        </button>
      </div>
    </div>
  );
}
