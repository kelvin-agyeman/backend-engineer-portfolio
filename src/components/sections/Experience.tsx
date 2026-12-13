import { Building2 } from "lucide-react";
import { useRevealOnScroll } from "../../hooks/useRevealOnScroll";
import type { ExperienceItem } from "../../types/portfolio";
import { SectionHeading } from "../ui/SectionHeading";

interface ExperienceProps {
  heading: string;
  items: ExperienceItem[];
}

export function Experience({ heading, items }: ExperienceProps) {
  const { ref, isVisible } = useRevealOnScroll<HTMLElement>();

  return (
    <section
      id="experience"
      ref={ref}
      aria-labelledby="experience-heading"
      className={`reveal-section ${isVisible ? "is-visible" : ""} bg-black py-20 sm:py-24 lg:py-28 border-t border-white/6`}
    >
      <div className="max-w-290 mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-4">
            <SectionHeading
              title={heading}
              subtitle="Practical enterprise IT support and systems exposure."
              headingId="experience-heading"
            />
          </div>

          <div className="lg:col-span-8 space-y-6">
            {items.map((item) => (
              <article
                key={item.id}
                className="relative rounded-xl bg-linear-to-br from-[#1b1b1b] via-[#141414] to-[#101010] border border-white/10 p-6 sm:p-8"
              >
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl border border-white/10 bg-white/5 flex items-center justify-center overflow-hidden shrink-0">
                    {item.organizationLogo ? (
                      <img
                        src={item.organizationLogo}
                        alt={`${item.organization} logo`}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <Building2
                        aria-hidden="true"
                        className="w-6 h-6 text-text-muted"
                      />
                    )}
                  </div>

                  <div className="flex flex-1 min-w-0 flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                    <div>
                      <h3 className="text-lg sm:text-xl font-semibold text-text-primary">
                        {item.role}
                      </h3>
                      <p className="mt-0.5 text-sm font-medium text-highlight">
                        {item.organization}
                      </p>
                    </div>
                    <span className="text-xs sm:text-sm text-text-muted font-mono shrink-0">
                      {item.period}
                    </span>
                  </div>
                </div>

                <ul className="mt-5 space-y-3 text-sm text-text-secondary leading-relaxed">
                  {item.highlights.map((highlight, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-2 w-1.5 h-1.5 rounded-full bg-text-muted shrink-0"
                      />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
