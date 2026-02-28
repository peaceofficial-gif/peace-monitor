import { cn } from "@/lib/utils";
import type { RegionStatus } from "@/lib/dashboard/payload";

const statusStyles: Record<RegionStatus, string> = {
  stable: "bg-emerald-500/15 text-emerald-200 ring-1 ring-emerald-500/25",
  warning: "bg-amber-500/15 text-amber-200 ring-1 ring-amber-500/25",
  critical: "bg-rose-500/15 text-rose-200 ring-1 ring-rose-500/25",
};

export function StatusBadge({ status }: { status: RegionStatus }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide",
        statusStyles[status],
      )}
    >
      {status}
    </span>
  );
}

export function Chip({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md bg-white/5 px-2 py-1 text-xs text-zinc-200 ring-1 ring-white/10",
        className,
      )}
    >
      {children}
    </span>
  );
}
