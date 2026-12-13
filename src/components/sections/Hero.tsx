import { ArrowRight } from "lucide-react";
import { hasConfiguredValue } from "../../data/portfolio";
import type { PortfolioProfile } from "../../types/portfolio";
import { SocialLinks } from "../ui/SocialLinks";

interface HeroProps {
  profile: PortfolioProfile;
}

export function Hero({ profile }: HeroProps) {
  const hasResume = hasConfiguredValue(profile.resumeUrl);
  const hasAnySocial =
    hasConfiguredValue(profile.githubUrl) ||
    hasConfiguredValue(profile.linkedinUrl) ||
    hasConfiguredValue(profile.email);

  return (
    <section
      id="home"
      className="relative bg-black overflow-hidden pt-24 pb-16 sm:pt-28 sm:pb-20 md:pt-28 md:pb-24 lg:min-h-screen lg:max-h-205 flex items-center"
    >
      {/* Subtle monochrome ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_72%_48%,rgba(255,255,255,0.04),transparent_55%)]"
      />

      <div className="max-w-290 mx-auto px-5 sm:px-8 w-full relative z-10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-10 md:gap-8 lg:gap-12">
          {/* Left hero text block */}
          <div className="animate-hero-copy w-full md:w-[56%] lg:w-[54%]">
            <h1 className="font-display font-bold text-text-primary text-5xl sm:text-6xl lg:text-[4.5rem] xl:text-[5.25rem] leading-[0.95] tracking-tight">
              {profile.fullName}
            </h1>

            <p className="mt-3 sm:mt-4 text-sm sm:text-base lg:text-lg font-medium text-highlight tracking-wide">
              {profile.title}
            </p>

            <p className="mt-4 text-sm sm:text-[15px] text-text-secondary leading-relaxed max-w-md">
              {profile.heroDescription}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5 sm:gap-4">
              <a
                href="#portfolio"
                className="inline-flex items-center justify-center rounded-full bg-text-primary text-black px-7 py-2.5 text-sm font-medium hover:bg-highlight transition-colors duration-200"
              >
                View My Work
              </a>

              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-1.5 rounded-full border border-white/15 px-6 py-2.5 text-sm font-medium text-highlight hover:text-white hover:border-white/35 transition-colors duration-200"
              >
                Contact Me
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>

              {hasResume && (
                <a
                  href={profile.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-3 py-2 text-sm font-medium text-text-secondary hover:text-text-primary transition-colors duration-200"
                >
                  Resume
                </a>
              )}
            </div>

            <p className="mt-7 inline-flex items-center gap-2.5 text-xs text-text-muted">
              <span
                aria-hidden="true"
                className="w-1.5 h-1.5 rounded-full bg-text-secondary shrink-0"
              />
              <span>{profile.availabilityNote}</span>
            </p>

            {hasAnySocial && (
              <div className="mt-6 lg:hidden">
                <SocialLinks
                  githubUrl={profile.githubUrl}
                  linkedinUrl={profile.linkedinUrl}
                  email={profile.email}
                  orientation="horizontal"
                />
              </div>
            )}
          </div>

          {/* Right / Mobile-bottom circular portrait with soft white studio backdrop */}
          <div className="animate-hero-portrait w-full md:w-[44%] lg:w-[42%] flex justify-center md:justify-end">
            <div className="relative rounded-full p-2 sm:p-2.5 bg-white/4 border border-white/15 shadow-[0_0_90px_rgba(255,255,255,0.12)]">
              <div
                className="relative w-56 h-56 sm:w-68 sm:h-68 md:w-72 md:h-72 lg:w-85 lg:h-85 xl:w-95 xl:h-95 rounded-full overflow-hidden ring-2 ring-white/40"
                style={{
                  background:
                    "radial-gradient(circle at 48% 38%, #FFFFFF 0%, #F2F2F2 56%, #D4D4D4 100%)",
                }}
              >
                <img
                  src={profile.portraitImage}
                  alt={profile.portraitAlt}
                  loading="eager"
                  decoding="async"
                  className="w-full h-full object-cover object-bottom scale-[1.10] origin-[22%_96%] contrast-[1.06] select-none pointer-events-none"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-full shadow-[inset_0_0_24px_rgba(0,0,0,0.10)]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Desktop vertical social bar along the right edge */}
      {hasAnySocial && (
        <div className="hidden lg:flex absolute right-5 xl:right-8 top-1/2 -translate-y-1/2 z-20">
          <SocialLinks
            githubUrl={profile.githubUrl}
            linkedinUrl={profile.linkedinUrl}
            email={profile.email}
            orientation="vertical"
          />
        </div>
      )}
    </section>
  );
}
