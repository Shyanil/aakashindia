"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { ProjectEventItem } from "@/lib/project-detail";

export default function ProjectEventsCarousel({ items }: { items: ProjectEventItem[] }) {
  const trackRef = useRef<HTMLUListElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const step = useCallback(() => {
    const track = trackRef.current;
    const first = track?.firstElementChild as HTMLElement | null;
    if (!track || !first) return 0;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    return first.offsetWidth + gap;
  }, []);

  const syncDot = useCallback(() => {
    const track = trackRef.current;
    const s = step();
    if (!track || !s) return;
    setActive(Math.min(items.length - 1, Math.max(0, Math.round(track.scrollLeft / s))));
  }, [items.length, step]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    track.addEventListener("scroll", syncDot, { passive: true });
    return () => track.removeEventListener("scroll", syncDot);
  }, [syncDot]);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const timer = window.setInterval(() => {
      const track = trackRef.current;
      if (!track || document.hidden || motion.matches || rootRef.current?.matches(":hover, :focus-within")) return;
      const max = track.scrollWidth - track.clientWidth;
      if (track.scrollLeft >= max - 2) {
        track.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        track.scrollBy({ left: step(), behavior: "smooth" });
      }
    }, 4000);
    return () => window.clearInterval(timer);
  }, [step]);

  const goTo = (index: number) => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollTo({ left: index * step(), behavior: "smooth" });
  };

  return (
    <div ref={rootRef} className="pj-events-carousel" role="region" aria-roledescription="carousel" aria-label="Our Events">
      <ul ref={trackRef} className="pj-events-track">
        {items.map((item) => (
          <li key={item.title} className="pj-event-slide">
            <div className="pj-event-img">
              <Image
                src={item.image.src}
                width={item.image.width}
                height={item.image.height}
                alt={item.image.alt}
                sizes="(max-width: 767px) 85vw, 354px"
              />
            </div>
            <h4>{item.title}</h4>
            <p>{item.description}</p>
          </li>
        ))}
      </ul>
      <div className="pj-events-dots" aria-label="Event slides">
        {items.map((item, i) => (
          <button
            key={item.title}
            type="button"
            aria-label={`Slide ${i + 1}: ${item.title}`}
            aria-current={i === active ? "true" : undefined}
            onClick={() => goTo(i)}
          />
        ))}
      </div>
    </div>
  );
}
