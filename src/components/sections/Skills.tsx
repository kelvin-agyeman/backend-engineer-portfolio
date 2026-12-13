import { useRevealOnScroll } from "../../hooks/useRevealOnScroll";
import type { SkillGroup } from "../../types/portfolio";
import { SectionHeading } from "../ui/SectionHeading";

interface SkillsProps {
  heading: string;
  skillGroups: SkillGroup[];
}

export function Skills({ heading, skillGroups }: SkillsProps) {
  const { ref, isVisible } = useRevealOnScroll<HTMLElement>();

  return (
    <section
      id="skills"
      ref={ref}
      aria-labelledby="skills-heading"
      className={`reveal-section ${isVisible ? "is-visible" : ""} bg-black py-20 sm:py-24 lg:py-28 border-t border-white/6`}
    >
      <div className="max-w-290 mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <SectionHeading
            title={heading}
            subtitle="Core technologies, databases, tooling and operational environments."
            headingId="skills-heading"
          />
        </div>

        <div className="mt-10 sm:mt-12 grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {skillGroups.map((group) => (
            <div
              key={group.id}
              className="rounded-xl bg-surface-primary/80 border border-white/10 p-6 sm:p-7"
            >
              <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-text-secondary">
                {group.title}
              </h3>

              <ul
                className="mt-4 flex flex-wrap gap-2.5"
                aria-label={group.title}
              >
                {group.items.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-md bg-surface-secondary border border-white/8 px-3 py-1.5 text-xs sm:text-sm text-text-primary hover:border-white/20 transition-colors"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
