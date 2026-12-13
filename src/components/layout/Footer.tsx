import type { NavItem, PortfolioProfile } from "../../types/portfolio";
import { SocialLinks } from "../ui/SocialLinks";

interface FooterProps {
  profile: PortfolioProfile;
  navItems: NavItem[];
}

export function Footer({ profile, navItems }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black border-t border-white/8">
      <div className="max-w-290 mx-auto px-5 sm:px-8 py-10 sm:py-12">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <p className="font-display text-2xl font-bold tracking-wide text-text-primary">
              {profile.fullName}
            </p>
            <p className="mt-1 text-xs sm:text-sm text-text-muted">
              {profile.title}
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-2"
          >
            {navItems.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className="text-xs sm:text-sm text-text-secondary hover:text-text-primary transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <SocialLinks
            githubUrl={profile.githubUrl}
            linkedinUrl={profile.linkedinUrl}
            showEmail={false}
          />
        </div>

        <div className="mt-8 pt-6 border-t border-white/6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-text-muted">
          <p>
            &copy; {currentYear} {profile.fullName}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
