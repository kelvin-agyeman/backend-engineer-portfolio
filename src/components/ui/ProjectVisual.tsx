import type { ProjectVisualType } from "../../types/portfolio";

interface ProjectVisualProps {
  type: ProjectVisualType;
}

/**
 * Minimal monochromatic illustrative graphics for each project.
 * Deliberately abstract and schematic rather than fabricated product screenshots.
 */
export function ProjectVisual({ type }: ProjectVisualProps) {
  if (type === "issue-management") {
    return (
      <div
        aria-hidden="true"
        className="relative w-full h-full bg-[#0b0b0b] flex items-center justify-center p-6 overflow-hidden"
      >
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, #ffffff 1px, transparent 0)",
            backgroundSize: "18px 18px",
          }}
        />
        <div className="relative w-full max-w-290 space-y-2.5">
          <div className="flex items-center justify-between px-3 py-2 rounded-lg bg-surface-primary border border-white/10">
            <div className="flex items-center gap-2.5">
              <span className="w-2 h-2 rounded-full bg-highlight" />
              <div className="space-y-1">
                <div className="w-24 h-1.5 rounded bg-highlight/70" />
                <div className="w-14 h-1 rounded bg-text-muted/60" />
              </div>
            </div>
            <span className="text-[9px] font-mono uppercase tracking-wider text-text-secondary px-1.5 py-0.5 rounded bg-surface-secondary border border-white/10">
              Priority Ranked
            </span>
          </div>

          <div className="flex items-center justify-between px-3 py-2 rounded-lg bg-[#141414] border border-white/8 translate-x-2">
            <div className="flex items-center gap-2.5">
              <span className="w-2 h-2 rounded-full bg-text-muted" />
              <div className="space-y-1">
                <div className="w-28 h-1.5 rounded bg-text-secondary/60" />
                <div className="w-16 h-1 rounded bg-text-muted/50" />
              </div>
            </div>
            <span className="text-[9px] font-mono uppercase tracking-wider text-text-muted px-1.5 py-0.5 rounded bg-surface-secondary border border-white/6">
              Routed
            </span>
          </div>

          <div className="flex items-center justify-between px-3 py-2 rounded-lg bg-[#111111] border border-white/6">
            <div className="flex items-center gap-2.5">
              <span className="w-2 h-2 rounded-full bg-[#525252]" />
              <div className="space-y-1">
                <div className="w-20 h-1.5 rounded bg-text-muted/60" />
                <div className="w-12 h-1 rounded bg-[#525252]/50" />
              </div>
            </div>
            <span className="text-[9px] font-mono uppercase tracking-wider text-text-muted px-1.5 py-0.5 rounded bg-[#1a1a1a]">
              Logged
            </span>
          </div>
        </div>
      </div>
    );
  }

  if (type === "room-allocation") {
    const cells = [
      { code: "R-101", allocated: true },
      { code: "R-102", allocated: false },
      { code: "R-103", allocated: true },
      { code: "R-104", allocated: true },
      { code: "R-201", allocated: false },
      { code: "R-202", allocated: true },
      { code: "R-203", allocated: true },
      { code: "R-204", allocated: false },
    ];

    return (
      <div
        aria-hidden="true"
        className="relative w-full h-full bg-[#0b0b0b] flex items-center justify-center p-6 overflow-hidden"
      >
        <div className="relative w-full max-w-68 rounded-xl bg-[#141414] border border-white/10 p-3.5">
          <div className="flex items-center justify-between pb-2.5 mb-2.5 border-b border-white/6">
            <span className="text-[10px] font-mono uppercase tracking-widest text-text-secondary">
              Allocation Grid
            </span>
            <span className="text-[10px] font-mono text-text-muted">Rooms</span>
          </div>
          <div className="grid grid-cols-4 gap-2">
            {cells.map((cell) => (
              <div
                key={cell.code}
                className={`rounded-md py-2.5 px-1.5 text-center border transition-colors ${
                  cell.allocated
                    ? "bg-[#262626] border-white/20 text-text-primary"
                    : "bg-surface-primary border-white/6 text-text-muted"
                }`}
              >
                <div className="text-[9px] font-mono tracking-tight">
                  {cell.code}
                </div>
                <div
                  className={`mx-auto mt-1.5 h-1 w-4 rounded-full ${
                    cell.allocated ? "bg-highlight" : "bg-surface-elevated"
                  }`}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (type === "pos-dashboard") {
    const sales = [
      { day: "M", height: "h-5" },
      { day: "T", height: "h-8" },
      { day: "W", height: "h-6" },
      { day: "T", height: "h-10" },
      { day: "F", height: "h-7" },
      { day: "S", height: "h-12" },
      { day: "S", height: "h-9" },
    ];

    return (
      <div
        aria-hidden="true"
        className="relative w-full h-full bg-[#0b0b0b] flex items-center justify-center p-4 sm:p-6 overflow-hidden"
      >
        <div className="relative w-full max-w-290 rounded-xl bg-[#141414] border border-white/10 overflow-hidden">
          <div className="flex items-center justify-between px-3.5 py-2.5 border-b border-white/8">
            <div className="flex items-center gap-2">
              <span className="w-5 h-5 rounded-md bg-white/10 flex items-center justify-center text-[9px] font-semibold text-text-primary">
                V
              </span>
              <span className="text-[10px] font-semibold tracking-wide text-text-primary">
                VIN POS
              </span>
            </div>
            <span className="text-[9px] font-mono text-text-muted">
              Store Overview
            </span>
            <span className="w-5 h-5 rounded-full bg-white/10 border border-white/10" />
          </div>

          <div className="grid grid-cols-[52px_1fr] min-h-44">
            <div className="border-r border-white/6 px-2 py-3 space-y-3">
              <div className="h-5 rounded bg-white/12 border border-white/10" />
              <div className="h-5 rounded bg-white/5" />
              <div className="h-5 rounded bg-white/5" />
              <div className="h-5 rounded bg-white/5" />
            </div>

            <div className="p-3 sm:p-3.5">
              <div className="flex items-center justify-between mb-2.5">
                <span className="text-[10px] font-medium text-text-primary">
                  Today at a glance
                </span>
                <span className="text-[8px] font-mono text-text-muted px-1.5 py-1 rounded bg-white/5 border border-white/6">
                  THIS WEEK
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2 mb-2.5">
                {[
                  { label: "Sales", value: "$4,820", change: "+12.8%" },
                  { label: "Orders", value: "128", change: "+8.2%" },
                  { label: "Products", value: "1,204", change: "In stock" },
                ].map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-md bg-[#1b1b1b] border border-white/6 px-2 py-1.5"
                  >
                    <div className="text-[8px] text-text-muted">
                      {metric.label}
                    </div>
                    <div className="mt-0.5 flex flex-wrap items-baseline gap-x-1">
                      <span className="text-[10px] font-semibold text-text-primary">
                        {metric.value}
                      </span>
                      <span className="text-[7px] text-text-muted">
                        {metric.change}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-[1.2fr_1fr] gap-2">
                <div className="rounded-md bg-[#1b1b1b] border border-white/6 px-2 py-1.5">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-[8px] text-text-secondary">
                      Sales activity
                    </span>
                    <span className="text-[7px] text-text-muted">
                      $18.4k
                    </span>
                  </div>
                  <div className="h-11 flex items-end justify-between gap-1 border-b border-white/6">
                    {sales.map((bar, index) => (
                      <div
                        key={`${bar.day}-${index}`}
                        className={`flex-1 ${bar.height} rounded-t-sm ${
                          index === 5 ? "bg-text-secondary" : "bg-white/15"
                        }`}
                      />
                    ))}
                  </div>
                  <div className="mt-1 flex justify-between text-[7px] text-text-muted">
                    {sales.map((bar, index) => (
                      <span key={`${bar.day}-label-${index}`}>{bar.day}</span>
                    ))}
                  </div>
                </div>

                <div className="rounded-md bg-[#1b1b1b] border border-white/6 px-2 py-1.5">
                  <div className="text-[8px] text-text-secondary mb-1.5">
                    Recent sale
                  </div>
                  <div className="space-y-1.5">
                    {[
                      { product: "Everyday Goods", amount: "$86.50" },
                      { product: "Fresh Market", amount: "$42.00" },
                    ].map((sale) => (
                      <div
                        key={sale.product}
                        className="flex items-center justify-between gap-1"
                      >
                        <div className="flex items-center gap-1.5 min-w-0">
                          <span className="w-4 h-4 rounded bg-white/8 border border-white/6 shrink-0" />
                          <span className="text-[7px] text-text-muted truncate">
                            {sale.product}
                          </span>
                        </div>
                        <span className="text-[7px] font-mono text-text-secondary shrink-0">
                          {sale.amount}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="relative w-full h-full bg-[#0b0b0b] flex items-center justify-center p-6 overflow-hidden"
    >
      <div className="relative w-full max-w-67 rounded-xl bg-[#141414] border border-white/10 px-5 py-4">
        <div className="flex items-center justify-between mb-4">
          <span className="text-[10px] font-mono uppercase tracking-widest text-text-secondary">
            Route Coordination
          </span>
          <span className="text-[9px] font-mono uppercase tracking-wider text-highlight px-1.5 py-0.5 rounded bg-[#262626] border border-white/10">
            In Progress
          </span>
        </div>

        <div className="relative flex items-center justify-between py-2">
          <div className="absolute left-3 right-3 top-1/2 -translate-y-1/2 h-px bg-linear-to-r from-[#525252] via-highlight/70 to-[#525252]" />
          <div className="relative flex flex-col items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-surface-primary border-2 border-text-secondary" />
            <span className="text-[9px] font-mono text-text-muted">Origin</span>
          </div>
          <div className="relative flex flex-col items-center gap-1.5">
            <span className="w-3.5 h-3.5 rounded-full bg-text-primary ring-4 ring-white/10" />
            <span className="text-[9px] font-mono text-highlight">Transit</span>
          </div>
          <div className="relative flex flex-col items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-surface-primary border-2 border-text-muted" />
            <span className="text-[9px] font-mono text-text-muted">
              Terminal
            </span>
          </div>
        </div>

        <div className="mt-3 pt-2.5 border-t border-white/6 flex items-center justify-between text-[10px] font-mono text-text-muted">
          <span>Passenger</span>
          <span className="text-text-secondary">&lt;-&gt;</span>
          <span>Driver Sync</span>
        </div>
      </div>
    </div>
  );
}
