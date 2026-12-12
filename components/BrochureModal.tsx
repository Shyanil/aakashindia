"use client";

import Image from "next/image";
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import type { Img } from "@/lib/content";
import type { Field } from "@/lib/forms";
import LeadForm from "./LeadForm";
import { Close, FilePdf } from "./icons";

const BrochureModalContext = createContext<(() => void) | null>(null);

export function BrochureModalProvider({
  heading,
  formName,
  background,
  fields,
  children,
}: {
  heading: string;
  formName: string;
  background: Img;
  fields: Field[];
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <BrochureModalContext.Provider value={() => setOpen(true)}>
      {children}
      <dialog
        ref={dialogRef}
        className="pj-brochure-dialog"
        aria-labelledby="pj-brochure-title"
        onClose={() => setOpen(false)}
        onClick={(e) => {
          if (e.target === e.currentTarget) setOpen(false);
        }}
      >
        <div className="pj-brochure-card">
          <Image
            className="pj-brochure-bg"
            src={background.src}
            alt={background.alt}
            fill
            sizes="(max-width: 767px) 100vw, 800px"
          />
          <div className="pj-brochure-inner">
            <button
              type="button"
              className="pj-brochure-close"
              aria-label="Close"
              onClick={() => setOpen(false)}
            >
              <Close width={18} height={18} />
            </button>
            <h2 id="pj-brochure-title" className="pj-brochure-title">
              {heading}
            </h2>
            <div className="pj-brochure-form">
              <LeadForm id="brochure-popup" name={formName} fields={fields} submitLabel="Submit" />
            </div>
          </div>
        </div>
      </dialog>
    </BrochureModalContext.Provider>
  );
}

export function BrochureButton({ label }: { label: string }) {
  const openModal = useContext(BrochureModalContext);
  return (
    <button type="button" className="pj-brochure-btn" onClick={() => openModal?.()}>
      <FilePdf />
      <span>{label}</span>
    </button>
  );
}
