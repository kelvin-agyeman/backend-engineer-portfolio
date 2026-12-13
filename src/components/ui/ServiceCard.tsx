import type { ServiceItem } from "../../types/portfolio";

interface ServiceCardProps {
  service: ServiceItem;
}

export function ServiceCard({ service }: ServiceCardProps) {
  return (
    <article className="service-card-surface rounded-xl p-6 sm:p-7 flex flex-col justify-between min-h-49">
      <div>
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-base sm:text-lg font-semibold text-text-primary leading-snug">
            {service.title}
          </h3>
          <span className="shrink-0 rounded bg-surface-elevated border border-white/10 px-2.5 py-0.5 text-[11px] font-medium text-highlight tracking-wide">
            {service.badge}
          </span>
        </div>

        <p className="mt-3 text-sm text-text-secondary leading-relaxed">
          {service.description}
        </p>
      </div>

      <p className="mt-5 pt-3 border-t border-white/6 text-xs text-text-muted leading-relaxed">
        {service.capabilities}
      </p>
    </article>
  );
}
