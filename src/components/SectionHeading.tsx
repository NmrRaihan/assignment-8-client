interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
}

/** Every section on the site uses this, so the headings always match. */
export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
}: SectionHeadingProps) {
  const alignment = align === "center" ? "mx-auto text-center" : "text-left";

  return (
    <div className={`max-w-2xl ${alignment}`}>
      <p className="text-sm font-semibold uppercase tracking-widest text-primary">
        {eyebrow}
      </p>
      <h2 className="mt-2 font-display text-3xl font-bold text-balance sm:text-4xl">
        {title}
      </h2>
      {subtitle && <p className="mt-3 text-base-content/70">{subtitle}</p>}
    </div>
  );
}