export function Eyebrow({
  children,
  tone = "dark",
}: {
  children: React.ReactNode;
  tone?: "dark" | "light";
}) {
  return (
    <p
      className={`text-[11px] font-medium uppercase tracking-[0.26em] ${
        tone === "light" ? "text-sage" : "text-forest/70"
      }`}
    >
      {children}
    </p>
  );
}

export default function SectionHeading({
  eyebrow,
  title,
  lede,
  tone = "dark",
  align = "left",
}: {
  eyebrow?: string;
  title: string;
  lede?: string;
  tone?: "dark" | "light";
  align?: "left" | "center";
}) {
  return (
    <div
      className={`max-w-2xl ${align === "center" ? "mx-auto text-center" : ""}`}
    >
      {eyebrow && <Eyebrow tone={tone}>{eyebrow}</Eyebrow>}
      <h2
        className={`mt-5 font-serif text-4xl leading-[1.1] sm:text-5xl ${
          tone === "light" ? "text-bone" : "text-forest"
        }`}
      >
        {title}
      </h2>
      {lede && (
        <p
          className={`mt-4 text-base leading-relaxed ${
            tone === "light" ? "text-bone/70" : "text-stone"
          }`}
        >
          {lede}
        </p>
      )}
    </div>
  );
}
