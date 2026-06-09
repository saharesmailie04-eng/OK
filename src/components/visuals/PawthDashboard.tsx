import { cn } from "@/lib/utils";

type PawthDashboardProps = {
  className?: string;
  compact?: boolean;
};

export function PawthDashboard({ className, compact }: PawthDashboardProps) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-[20px] border border-surface-alt bg-white shadow-card",
        className,
      )}
    >
      {/* Top bar */}
      <div className="flex items-center justify-between border-b border-surface-alt bg-surface px-4 py-3">
        <div className="flex items-center gap-2">
          <div className="h-3 w-3 rounded-full bg-danger/80" />
          <div className="h-3 w-3 rounded-full bg-warning/80" />
          <div className="h-3 w-3 rounded-full bg-success/80" />
        </div>
        <div className="h-2 w-24 rounded-full bg-surface-alt" />
        <div className="h-6 w-6 rounded-full bg-primary/20" />
      </div>

      <div className={cn("grid gap-4 p-4", compact ? "sm:grid-cols-2" : "lg:grid-cols-3")}>
        {/* Sidebar */}
        {!compact && (
          <div className="hidden space-y-2 lg:block">
            {["Dashboard", "Pets", "Health", "Vet visits", "Reminders"].map(
              (item, i) => (
                <div
                  key={item}
                  className={cn(
                    "rounded-[10px] px-3 py-2 text-xs font-medium",
                    i === 0
                      ? "bg-primary/10 text-primary"
                      : "text-body",
                  )}
                >
                  {item}
                </div>
              ),
            )}
          </div>
        )}

        {/* Main content */}
        <div className={cn("space-y-4", compact ? "sm:col-span-2" : "lg:col-span-2")}>
          <div className="grid gap-3 sm:grid-cols-3">
            {[
              { label: "Active pets", value: "3", color: "bg-primary/10 text-primary" },
              { label: "Health score", value: "94%", color: "bg-success/10 text-success" },
              { label: "Upcoming", value: "2", color: "bg-accent/10 text-accent" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-[14px] border border-surface-alt bg-surface/50 p-3"
              >
                <p className="text-[11px] text-body">{stat.label}</p>
                <p className={cn("mt-1 text-xl font-bold", stat.color.split(" ")[1])}>
                  {stat.value}
                </p>
              </div>
            ))}
          </div>

          {/* Chart area */}
          <div className="rounded-[14px] border border-surface-alt bg-gradient-to-br from-surface-blue/40 to-surface p-4">
            <div className="mb-3 flex items-center justify-between">
              <p className="text-xs font-semibold text-dark">Activity this week</p>
              <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-medium text-primary">
                Live
              </span>
            </div>
            <div className="flex h-24 items-end gap-1.5">
              {[40, 65, 45, 80, 55, 90, 70].map((h, i) => (
                <div
                  key={i}
                  className="flex-1 rounded-t-[4px] bg-gradient-to-t from-primary to-primary-light"
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
          </div>

          {/* Pet cards */}
          <div className="grid gap-2 sm:grid-cols-2">
            {[
              { name: "Luna", breed: "Golden Retriever", status: "Healthy" },
              { name: "Milo", breed: "Tabby Cat", status: "Vet due" },
            ].map((pet) => (
              <div
                key={pet.name}
                className="flex items-center gap-3 rounded-[14px] border border-surface-alt p-3"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-primary/20 to-accent/20 text-sm font-bold text-primary">
                  {pet.name[0]}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-dark">{pet.name}</p>
                  <p className="truncate text-[11px] text-body">{pet.breed}</p>
                </div>
                <span
                  className={cn(
                    "shrink-0 rounded-full px-2 py-0.5 text-[10px] font-medium",
                    pet.status === "Healthy"
                      ? "bg-success/10 text-success"
                      : "bg-warning/10 text-warning",
                  )}
                >
                  {pet.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
