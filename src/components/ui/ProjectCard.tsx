import { ArrowUpRight } from "lucide-react";
import { hasConfiguredValue } from "../../data/portfolio";
import type { ProjectItem } from "../../types/portfolio";
import { ProjectVisual } from "./ProjectVisual";

interface ProjectCardProps {
  project: ProjectItem;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const hasLiveUrl = hasConfiguredValue(project.liveUrl);
  const hasGithubUrl = hasConfiguredValue(project.githubUrl);
  const hasDocsUrl = hasConfiguredValue(project.docsUrl);
  const hasLinks = hasLiveUrl || hasGithubUrl;

  return (
    <article className="project-card-surface rounded-xl overflow-hidden flex flex-col">
      <div className="aspect-16/10 w-full bg-[#0a0a0a] border-b border-white/8 overflow-hidden">
        <ProjectVisual type={project.visualType} />
      </div>

      <div className="p-6 sm:p-7 flex flex-col flex-1">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-[11px] font-medium uppercase tracking-widest text-text-muted">
            {project.categoryLabel}
          </span>

          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-medium border ${
              project.isInProgress
                ? "bg-[#262626] text-text-primary border-white/25"
                : "bg-surface-primary text-text-secondary border-white/10"
            }`}
          >
            {project.isInProgress && (
              <span
                className="w-1.5 h-1.5 rounded-full bg-highlight"
                aria-hidden="true"
              />
            )}
            {project.status}
          </span>
        </div>

        <h3 className="font-display text-2xl sm:text-[1.75rem] font-bold tracking-tight text-text-primary mt-3 leading-tight">
          {project.title}
        </h3>

        <p className="mt-2.5 text-sm text-text-secondary leading-relaxed flex-1">
          {project.description}
        </p>

        {project.technologies.length > 0 && (
          <ul
            className="mt-4 flex flex-wrap gap-2"
            aria-label="Technologies used"
          >
            {project.technologies.map((tech) => (
              <li
                key={tech}
                className="rounded-md bg-surface-secondary border border-white/8 px-2.5 py-1 text-xs text-highlight"
              >
                {tech}
              </li>
            ))}
          </ul>
        )}

        {hasLinks && (
          <div className="mt-5 pt-4 border-t border-white/8 flex flex-wrap items-center gap-5">
            {hasLiveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-text-primary hover:text-highlight transition-colors"
              >
                View Project
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            )}
            {hasGithubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-text-secondary hover:text-text-primary transition-colors"
              >
                GitHub
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            )}
            {hasDocsUrl && (
              <a
                href={project.docsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-text-secondary hover:text-text-primary transition-colors"
              >
                API Documentation
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
