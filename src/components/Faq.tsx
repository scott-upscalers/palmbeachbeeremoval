"use client";

import { useId, useState } from "react";
import { LinkedText } from "./LinkedText";
import type { Faq as FaqItem } from "@/content/services";

/** Accordion, as in the template: first item open, "+" rotates to "×". */
export function Faq({ items }: { items: FaqItem[] }) {
  const [open, setOpen] = useState<number | null>(0);
  const id = useId();
  return (
    <div className="faq">
      {items.map((f, i) => {
        const isOpen = open === i;
        return (
          <div key={f.q} className={`faq-item ${isOpen ? "open" : ""}`}>
            <h3 style={{ margin: 0, fontSize: "inherit", letterSpacing: "normal" }}>
              <button
                type="button"
                className="faq-q"
                aria-expanded={isOpen}
                aria-controls={`${id}-a${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
              >
                <span>{f.q}</span>
                <span className="pm" aria-hidden="true">
                  +
                </span>
              </button>
            </h3>
            <div id={`${id}-a${i}`} className="faq-a" role="region" inert={!isOpen}>
              <p>
                <LinkedText text={f.a} />
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
