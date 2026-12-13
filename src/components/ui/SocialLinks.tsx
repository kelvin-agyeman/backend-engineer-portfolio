import { Mail } from 'lucide-react';
import { hasConfiguredValue } from '../../data/portfolio';

interface SocialLinksProps {
  githubUrl?: string;
  linkedinUrl?: string;
  email?: string;
  orientation?: 'vertical' | 'horizontal';
  showEmail?: boolean;
  className?: string;
}

function GitHubGlyph() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-4 h-4"
      aria-hidden="true"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function LinkedInGlyph() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-4 h-4"
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

export function SocialLinks({
  githubUrl,
  linkedinUrl,
  email,
  orientation = 'horizontal',
  showEmail = true,
  className = '',
}: SocialLinksProps) {
  const hasGithub = hasConfiguredValue(githubUrl);
  const hasLinkedin = hasConfiguredValue(linkedinUrl);
  const hasEmail = showEmail && hasConfiguredValue(email);

  if (!hasGithub && !hasLinkedin && !hasEmail) {
    return null;
  }

  const layoutClass =
    orientation === 'vertical'
      ? 'flex flex-col items-center gap-5'
      : 'flex items-center gap-4';

  const linkClass =
    'text-[#A3A3A3] hover:text-[#F5F5F5] transition-colors duration-200 p-1.5 rounded-md hover:bg-white/[0.06]';

  return (
    <div className={`${layoutClass} ${className}`.trim()}>
      {hasGithub && (
        <a
          href={githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub profile"
          title="GitHub"
          className={linkClass}
        >
          <GitHubGlyph />
        </a>
      )}

      {hasLinkedin && (
        <a
          href={linkedinUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn profile"
          title="LinkedIn"
          className={linkClass}
        >
          <LinkedInGlyph />
        </a>
      )}

      {hasEmail && (
        <a
          href={`mailto:${email}`}
          aria-label="Send email"
          title="Email"
          className={linkClass}
        >
          <Mail className="w-4 h-4" aria-hidden="true" />
        </a>
      )}
    </div>
  );
}
