import { useState } from "react";
import { ArrowUpRight, Mail } from "lucide-react";
import { hasConfiguredValue } from "../../data/portfolio";
import { useRevealOnScroll } from "../../hooks/useRevealOnScroll";
import type { ContactContent, PortfolioProfile } from "../../types/portfolio";

interface ContactProps {
  contact: ContactContent;
  profile: PortfolioProfile;
}

export function Contact({ contact, profile }: ContactProps) {
  const { ref, isVisible } = useRevealOnScroll<HTMLElement>();
  const [showConfigHint, setShowConfigHint] = useState(false);

  const hasEmail = hasConfiguredValue(profile.email);
  const hasGithub = hasConfiguredValue(profile.githubUrl);
  const hasLinkedin = hasConfiguredValue(profile.linkedinUrl);

  return (
    <section
      id="contact"
      ref={ref}
      aria-labelledby="contact-heading"
      className={`reveal-section ${isVisible ? "is-visible" : ""} bg-black py-20 sm:py-24 lg:py-28 border-t border-white/6`}
    >
      <div className="max-w-290 mx-auto px-5 sm:px-8">
        <div className="rounded-2xl bg-linear-to-b from-surface-primary to-[#0c0c0c] border border-white/10 p-7 sm:p-10 lg:p-14">
          <div className="max-w-2xl">
            <h2
              id="contact-heading"
              className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-text-primary leading-[1.02]"
            >
              {contact.heading}
            </h2>
            <p className="mt-4 text-sm sm:text-[15px] text-text-secondary leading-relaxed">
              {contact.description}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              {hasEmail ? (
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-text-primary text-black px-7 py-3 text-sm font-medium hover:bg-highlight transition-colors"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  Email Me
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => setShowConfigHint((prev) => !prev)}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-text-primary text-black px-7 py-3 text-sm font-medium hover:bg-highlight transition-colors cursor-pointer"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  Email Me
                </button>
              )}
            </div>

            {!hasEmail && showConfigHint && (
              <p
                role="status"
                className="mt-3 text-xs text-text-secondary bg-surface-secondary border border-white/10 rounded-lg px-3.5 py-2.5 inline-block"
              >
                Direct email link is not configured yet. Set{" "}
                <code className="text-text-primary">profile.email</code> in{" "}
                <code className="text-text-primary">src/data/portfolio.ts</code>{" "}
                to enable <code className="text-text-primary">mailto:</code>.
              </p>
            )}
          </div>

          {/* Configurable contact channels */}
          <div className="mt-10 pt-8 border-t border-white/8 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
            {/* Email */}
            <div className="rounded-xl bg-[#141414] border border-white/8 p-4 sm:p-5">
              <p className="text-[11px] font-medium uppercase tracking-widest text-text-muted">
                Email
              </p>
              {hasEmail ? (
                <a
                  href={`mailto:${profile.email}`}
                  className="mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-text-primary hover:text-highlight transition-colors break-all"
                >
                  <span>{profile.email}</span>
                  <ArrowUpRight
                    className="w-3.5 h-3.5 shrink-0"
                    aria-hidden="true"
                  />
                </a>
              ) : (
                <p className="mt-2 text-xs text-text-muted">
                  Not configured yet (set in{" "}
                  <code className="text-text-secondary">portfolio.ts</code>)
                </p>
              )}
            </div>

            {/* GitHub */}
            <div className="rounded-xl bg-[#141414] border border-white/8 p-4 sm:p-5">
              <p className="text-[11px] font-medium uppercase tracking-widest text-text-muted">
                GitHub
              </p>
              {hasGithub ? (
                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-text-primary hover:text-highlight transition-colors break-all"
                >
                  <span>View GitHub Profile</span>
                  <ArrowUpRight
                    className="w-3.5 h-3.5 shrink-0"
                    aria-hidden="true"
                  />
                </a>
              ) : (
                <p className="mt-2 text-xs text-text-muted">
                  Not configured yet (set in{" "}
                  <code className="text-text-secondary">portfolio.ts</code>)
                </p>
              )}
            </div>

            {/* LinkedIn */}
            <div className="rounded-xl bg-[#141414] border border-white/8 p-4 sm:p-5">
              <p className="text-[11px] font-medium uppercase tracking-widest text-text-muted">
                LinkedIn
              </p>
              {hasLinkedin ? (
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-text-primary hover:text-highlight transition-colors break-all"
                >
                  <span>View LinkedIn Profile</span>
                  <ArrowUpRight
                    className="w-3.5 h-3.5 shrink-0"
                    aria-hidden="true"
                  />
                </a>
              ) : (
                <p className="mt-2 text-xs text-text-muted">
                  Not configured yet (set in{" "}
                  <code className="text-text-secondary">portfolio.ts</code>)
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
