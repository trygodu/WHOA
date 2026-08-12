"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import Container from "./ui/Container";
import Button from "./ui/Button";

const LINKS = [
  { href: "/#how-it-works", label: "How It Works" },
  { href: "/#tiers", label: "Tiers" },
  { href: "/#faq", label: "FAQ" },
  { href: "/login", label: "Log In" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-ink-700 bg-ink-950/90 backdrop-blur">
      <Container className="flex h-20 items-center justify-between py-3">
        <Link
          href="/"
          className="font-display text-2xl tracking-[0.1em] text-bone-50"
          onClick={() => setOpen(false)}
        >
          WHOA<span className="text-flame-500">.</span>
          <span className="ml-1 align-middle text-[10px] font-sans font-semibold uppercase tracking-[0.25em] text-bone-200/50">
            Ambassadors
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-semibold uppercase tracking-wider transition-colors ${
                  active ? "text-flame-400" : "text-bone-100/80 hover:text-bone-50"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:block">
          <Button href="/apply" size="sm">
            Apply Now
          </Button>
        </div>

        <button
          className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 md:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span
            className={`h-0.5 w-6 bg-bone-50 transition-transform ${
              open ? "translate-y-2 rotate-45" : ""
            }`}
          />
          <span
            className={`h-0.5 w-6 bg-bone-50 transition-opacity ${
              open ? "opacity-0" : ""
            }`}
          />
          <span
            className={`h-0.5 w-6 bg-bone-50 transition-transform ${
              open ? "-translate-y-2 -rotate-45" : ""
            }`}
          />
        </button>
      </Container>

      {open && (
        <div className="border-t border-ink-700 bg-ink-950 md:hidden">
          <Container className="flex flex-col gap-1 py-4">
            {LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-sm px-2 py-3 text-sm font-semibold uppercase tracking-wider text-bone-100/80 hover:bg-ink-800 hover:text-bone-50"
              >
                {link.label}
              </Link>
            ))}
            <Button href="/apply" className="mt-2 w-full" onClick={() => setOpen(false)}>
              Apply Now
            </Button>
          </Container>
        </div>
      )}
    </header>
  );
}
