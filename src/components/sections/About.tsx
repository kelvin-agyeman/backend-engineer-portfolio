import { useRevealOnScroll } from "../../hooks/useRevealOnScroll";
import type { AboutContent } from "../../types/portfolio";

interface AboutProps {
  about: AboutContent;
}

function BackendArchitectureVisual() {
  return (
    <div
      aria-label="Minimal client to REST API to database architecture diagram"
      className="rounded-xl bg-linear-to-b from-surface-primary to-[#0a0a0a] border border-white/10 p-6 sm:p-8 flex flex-col items-center justify-center min-h-80 sm:min-h-90"
    >
      <div className="w-full max-w-57.5 flex flex-col items-center">
        <div className="w-full rounded-lg bg-surface-secondary border border-white/10 px-4 py-3 text-center">
          <p className="text-xs font-semibold tracking-wider uppercase text-text-primary">
            Client
          </p>
          <p className="mt-0.5 text-[11px] text-text-muted">
            Web &amp; Mobile Apps
          </p>
        </div>

        <div className="flex flex-col items-center py-2" aria-hidden="true">
          <div className="w-px h-4 bg-white/15" />
          <span className="text-[10px] font-mono tracking-wider text-text-muted py-0.5">
            HTTP / JSON
          </span>
          <div className="w-px h-4 bg-white/15" />
        </div>

        <div className="w-full rounded-lg bg-[#262626] border border-white/20 px-4 py-3.5 text-center shadow-sm">
          <p className="text-xs font-semibold tracking-wider uppercase text-text-primary">
            REST API
          </p>
          <p className="mt-0.5 text-[11px] text-text-secondary">
            Logic · Auth · Validation
          </p>
        </div>

        <div className="flex flex-col items-center py-2" aria-hidden="true">
          <div className="w-px h-4 bg-white/15" />
          <span className="text-[10px] font-mono tracking-wider text-text-muted py-0.5">
            ORM / Queries
          </span>
          <div className="w-px h-4 bg-white/15" />
        </div>

        <div className="w-full rounded-lg bg-surface-secondary border border-white/10 px-4 py-3 text-center">
          <p className="text-xs font-semibold tracking-wider uppercase text-text-primary">
            Database
          </p>
          <p className="mt-0.5 text-[11px] text-text-muted">
            PostgreSQL · MongoDB
          </p>
        </div>
      </div>
    </div>
  );
}

export function About({ about }: AboutProps) {
  const { ref, isVisible } = useRevealOnScroll<HTMLElement>();

  return (
    <section
      id="about"
      ref={ref}
      aria-labelledby="about-heading"
      className={`reveal-section ${isVisible ? "is-visible" : ""} bg-black py-20 sm:py-24 lg:py-28`}
    >
      <div className="max-w-290 mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">
          {/* Left technical visual */}
          <div className="lg:col-span-4">
            <BackendArchitectureVisual />
          </div>

          {/* Centre narrative */}
          <div className="lg:col-span-5">
            <h2
              id="about-heading"
              className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-text-primary leading-[1.02]"
            >
              {about.heading}
            </h2>

            <div className="mt-5 space-y-4 text-sm sm:text-[15px] text-text-secondary leading-relaxed">
              {about.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>

          {/* Right Hire Me column */}
          <div className="lg:col-span-3 lg:pl-2">
            <h3 className="text-base font-semibold text-text-primary tracking-tight">
              {about.hireMeHeading}
            </h3>
            <p className="mt-3 text-sm text-text-secondary leading-relaxed">
              {about.hireMeDescription}
            </p>
            <a
              href="#contact"
              className="mt-4 inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-highlight hover:text-white transition-colors"
            >
              <span aria-hidden="true" className="w-3 h-px bg-text-secondary" />
              {about.hireMeCtaLabel}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
