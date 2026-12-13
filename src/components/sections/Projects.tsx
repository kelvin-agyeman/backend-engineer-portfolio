import { useState } from "react";
import { useRevealOnScroll } from "../../hooks/useRevealOnScroll";
import type { ProjectCategoryFilter, ProjectItem } from "../../types/portfolio";
import { ProjectCard } from "../ui/ProjectCard";
import { SectionHeading } from "../ui/SectionHeading";

interface ProjectsProps {
  heading: string;
  subtitle: string;
  filters: ProjectCategoryFilter[];
  projects: ProjectItem[];
}

export function Projects({
  heading,
  subtitle,
  filters,
  projects,
}: ProjectsProps) {
  const { ref, isVisible } = useRevealOnScroll<HTMLElement>();
  const [activeFilter, setActiveFilter] =
    useState<ProjectCategoryFilter>("All");

  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((project) => project.filterTags.includes(activeFilter));

  return (
    <section
      id="portfolio"
      ref={ref}
      aria-labelledby="portfolio-heading"
      className={`reveal-section ${isVisible ? "is-visible" : ""} bg-black py-20 sm:py-24 lg:py-28`}
    >
      <div className="max-w-290 mx-auto px-5 sm:px-8">
        <SectionHeading
          title={heading}
          subtitle={subtitle}
          align="center"
          headingId="portfolio-heading"
        />

        {/* Category filters */}
        <div
          role="group"
          aria-label="Filter projects by category"
          className="mt-8 flex flex-wrap items-center justify-center gap-2 sm:gap-3"
        >
          {filters.map((filter) => {
            const isSelected = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setActiveFilter(filter)}
                className={`rounded-full px-4 py-1.5 text-xs sm:text-sm transition-colors duration-200 border cursor-pointer ${
                  isSelected
                    ? "bg-[#262626] text-text-primary border-white/20 font-medium"
                    : "bg-transparent text-text-muted border-transparent hover:text-highlight hover:border-white/10"
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>

        {/* Project cards grid */}
        <div
          className={`mt-10 sm:mt-12 grid gap-6 ${
            filteredProjects.length === 1
              ? "grid-cols-1 max-w-140 mx-auto"
              : "grid-cols-1 md:grid-cols-2"
          }`}
        >
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
