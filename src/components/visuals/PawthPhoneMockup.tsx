import { cn } from "@/lib/utils";

export function PawthPhoneMockup({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "relative w-[180px] overflow-hidden rounded-[30px] border-[6px] border-dark bg-dark p-1 shadow-glow animate-float",
        className,
      )}
    >
      <div className="overflow-hidden rounded-[24px] bg-surface">
        {/* Status bar */}
        <div className="flex items-center justify-between bg-white px-4 py-2">
          <span className="text-[9px] font-semibold text-dark">9:41</span>
          <div className="h-4 w-16 rounded-full bg-dark" />
        </div>

        {/* App content */}
        <div className="space-y-3 bg-gradient-to-b from-surface-blue/50 to-white p-3">
          <p className="text-[11px] font-bold text-dark">Good morning 👋</p>
          <div className="rounded-[14px] bg-white p-3 shadow-card">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/15 text-xs font-bold text-primary">
                L
              </div>
              <div>
                <p className="text-[10px] font-semibold text-dark">Luna</p>
                <p className="text-[9px] text-body">Walk due in 1h</p>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-[10px] bg-primary/10 p-2 text-center">
              <p className="text-sm font-bold text-primary">94%</p>
              <p className="text-[8px] text-body">Health</p>
            </div>
            <div className="rounded-[10px] bg-success/10 p-2 text-center">
              <p className="text-sm font-bold text-success">2.4k</p>
              <p className="text-[8px] text-body">Steps</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
