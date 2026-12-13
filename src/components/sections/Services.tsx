import { useRevealOnScroll } from "../../hooks/useRevealOnScroll";
import type { ServiceItem } from "../../types/portfolio";
import { SectionHeading } from "../ui/SectionHeading";
import { ServiceCard } from "../ui/ServiceCard";

interface ServicesProps {
  heading: string;
  intro: string;
  services: ServiceItem[];
}

export function Services({ heading, intro, services }: ServicesProps) {
  const { ref, isVisible } = useRevealOnScroll<HTMLElement>();

  return (
    <section
      id="services"
      ref={ref}
      aria-labelledby="services-heading"
      className={`reveal-section ${isVisible ? "is-visible" : ""} bg-black py-20 sm:py-24 lg:py-28`}
    >
      <div className="max-w-290 mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left introduction column matching the reference layout */}
          <div className="lg:col-span-4 lg:pt-2">
            <SectionHeading
              title={heading}
              subtitle={intro}
              headingId="services-heading"
            />
            <a
              href="#contact"
              className="mt-5 inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-highlight hover:text-white transition-colors"
            >
              <span aria-hidden="true" className="w-3 h-px bg-text-secondary" />
              Contact Me
            </a>
          </div>

          {/* Right 2x2 gradient card grid */}
          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-5">
            {services.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
