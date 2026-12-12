"use client";

import { useEffect, useRef, useState } from "react";
import type { ProjectNavLink } from "@/lib/project-detail";

export default function ProjectSectionNav({ items }: { items: ProjectNavLink[] }) {
  const sentinelRef = useRef<HTMLDivElement>(null);
  const [sticky, setSticky] = useState(false);

  useEffect(() => {
    const el = sentinelRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setSticky(!entry.isIntersecting && entry.boundingClientRect.top < 0),
      { threshold: 0 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <>
      <div ref={sentinelRef} className="pj-menu-sentinel" aria-hidden="true" />
      <nav className={`pj-menu-wrap${sticky ? " is-sticky" : ""}`} aria-label="Project sections">
        <ul className="pj-menu">
          {items.map((item) => (
            <li key={item.href}>
              <a href={item.href}>{item.label}</a>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
