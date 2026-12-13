interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  headingId?: string;
}

export function SectionHeading({
  title,
  subtitle,
  align = "left",
  headingId,
}: SectionHeadingProps) {
  const isCentered = align === "center";

  return (
    <div className={isCentered ? "text-center max-w-xl mx-auto" : "text-left"}>
      <h2
        id={headingId}
        className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-text-primary leading-[1.02]"
      >
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-sm sm:text-[15px] text-text-secondary leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
