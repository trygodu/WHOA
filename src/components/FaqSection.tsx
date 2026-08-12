"use client";

import { useState } from "react";
import Container from "./ui/Container";
import SectionHeading from "./ui/SectionHeading";
import { FAQ } from "@/data/faq";

export default function FaqSection() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="border-b border-ink-700 py-24">
      <Container className="max-w-3xl">
        <SectionHeading eyebrow="Questions" title="Everything you're wondering" />

        <div className="mt-10 divide-y divide-ink-700 border-y border-ink-700">
          {FAQ.map((item, i) => {
            const expanded = open === i;
            return (
              <div key={item.question}>
                <button
                  type="button"
                  onClick={() => setOpen(expanded ? null : i)}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left"
                  aria-expanded={expanded}
                >
                  <span className="font-semibold text-bone-50">
                    {item.question}
                  </span>
                  <span
                    className={`shrink-0 font-display text-2xl text-flame-500 transition-transform ${
                      expanded ? "rotate-45" : ""
                    }`}
                  >
                    +
                  </span>
                </button>
                {expanded && (
                  <p className="pb-6 text-sm leading-relaxed text-bone-200/70">
                    {item.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
