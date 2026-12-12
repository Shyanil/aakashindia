"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Img } from "@/lib/content";
import { ChevronLeft, ChevronRight, Close } from "./icons";

export default function ProjectLightbox({
  photos,
  index,
  onClose,
  onMove,
}: {
  photos: Img[];
  index: number;
  onClose: () => void;
  onMove: (delta: number) => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  const photo = photos[index];
  if (!photo) return null;

  return (
    <dialog
      ref={ref}
      className="pj-lightbox"
      aria-label={photo.alt || "Image preview"}
      onClose={onClose}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") onMove(1);
        if (e.key === "ArrowLeft") onMove(-1);
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) ref.current?.close();
      }}
    >
      <div className="pj-lightbox-stage">
        <Image key={photo.src} src={photo.src} alt={photo.alt} fill sizes="100vw" quality={75} />
      </div>
      {photos.length > 1 && (
        <p className="pj-lightbox-count" aria-live="polite">
          {index + 1} / {photos.length}
        </p>
      )}
      <button type="button" className="pj-lightbox-close" aria-label="Close" onClick={() => ref.current?.close()}>
        <Close width={22} height={22} />
      </button>
      {photos.length > 1 && (
        <>
          <button
            type="button"
            className="pj-lightbox-nav pj-lightbox-prev"
            aria-label="Previous photo"
            onClick={() => onMove(-1)}
          >
            <ChevronLeft width={26} height={26} />
          </button>
          <button
            type="button"
            className="pj-lightbox-nav pj-lightbox-next"
            aria-label="Next photo"
            onClick={() => onMove(1)}
          >
            <ChevronRight width={26} height={26} />
          </button>
        </>
      )}
    </dialog>
  );
}

export function useLightbox(count: number) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const move = useCallback(
    (delta: number) => setOpenIndex((curr) => (curr === null ? null : (curr + delta + count) % count)),
    [count],
  );
  return { openIndex, setOpenIndex, move };
}
