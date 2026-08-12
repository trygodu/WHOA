export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}) {
  return (
    <div
      className={`max-w-2xl ${align === "center" ? "mx-auto text-center" : ""}`}
    >
      {eyebrow && (
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-flame-400">
          {eyebrow}
        </p>
      )}
      <h2 className="font-display text-4xl sm:text-5xl leading-[0.95] text-balance text-bone-50">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base text-bone-200/70">{description}</p>
      )}
    </div>
  );
}
