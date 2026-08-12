const PHRASES = [
  "WEARABLE ART",
  "SACRED STREETWEAR",
  "UPCYCLED DROPS",
  "1 OF 1",
  "WHOADEGA",
  "WE ARE WHOA",
];

export default function Marquee() {
  const items = [...PHRASES, ...PHRASES];

  return (
    <div className="overflow-hidden border-y border-ink-700 bg-ink-900 py-4">
      <div className="animate-marquee flex w-max gap-10 whitespace-nowrap">
        {[...items, ...items].map((phrase, i) => (
          <span
            key={i}
            className="font-display text-2xl tracking-wide text-bone-50/20"
          >
            {phrase}
            <span className="ml-10 text-flame-500/40">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
