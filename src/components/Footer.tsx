import Link from "next/link";
import Container from "./ui/Container";

const COLUMNS = [
  {
    title: "Program",
    links: [
      { href: "/#how-it-works", label: "How It Works" },
      { href: "/#tiers", label: "Tiers & Perks" },
      { href: "/#faq", label: "FAQ" },
      { href: "/apply", label: "Apply" },
    ],
  },
  {
    title: "Ambassadors",
    links: [
      { href: "/login", label: "Log In" },
      { href: "/portal", label: "Portal" },
    ],
  },
  {
    title: "WHOA",
    links: [
      { href: "https://www.wearewhoa.art", label: "Shop WHOA" },
      { href: "https://www.wearewhoa.art/about", label: "About WHOA" },
      { href: "https://www.wearewhoa.art/contact", label: "Contact WHOA" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-ink-700 bg-ink-900 grain">
      <Container className="grid grid-cols-2 gap-10 py-16 md:grid-cols-5">
        <div className="col-span-2">
          <Link href="/" className="font-display text-2xl tracking-[0.1em] text-bone-50">
            WHOA<span className="text-flame-500">.</span> Ambassadors
          </Link>
          <p className="mt-4 max-w-xs text-sm text-bone-200/60">
            Wearable art, sacred streetwear, upcycled drops — 1-of-1 pieces
            worth putting your name behind. Share what you love, and get paid
            for it.
          </p>
          <div className="mt-6 flex gap-4 text-xs font-semibold uppercase tracking-wider text-bone-200/60">
            <a
              href="https://www.instagram.com/wearewhoa.art/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-bone-50"
            >
              Instagram
            </a>
            <a
              href="https://www.tiktok.com/@wearewhoa.art"
              target="_blank"
              rel="noreferrer"
              className="hover:text-bone-50"
            >
              TikTok
            </a>
          </div>
        </div>

        {COLUMNS.map((col) => (
          <div key={col.title}>
            <h3 className="text-xs font-semibold uppercase tracking-[0.25em] text-flame-400">
              {col.title}
            </h3>
            <ul className="mt-4 space-y-3">
              {col.links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-bone-200/70 hover:text-bone-50"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </Container>

      <div className="border-t border-ink-700">
        <Container className="flex flex-col items-center justify-between gap-3 py-6 text-xs text-bone-200/50 sm:flex-row">
          <p>© {new Date().getFullYear()} WHOA. Wearable art, made sacred.</p>
          <p className="font-mono">15% off your crew · 10% back to you</p>
        </Container>
      </div>
    </footer>
  );
}
