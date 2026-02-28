import { cn } from "@/lib/utils";

export function Panel({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      className={cn(
        "relative overflow-hidden rounded-xl border border-white/10 bg-gradient-to-b from-white/[0.06] to-white/[0.02] shadow-[0_0_0_1px_rgba(255,255,255,0.02)]",
        className,
      )}
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(59,130,246,0.12),transparent_55%),radial-gradient(circle_at_80%_30%,rgba(249,115,22,0.10),transparent_45%),radial-gradient(circle_at_20%_90%,rgba(34,197,94,0.10),transparent_55%)]" />
      <div className="relative">{children}</div>
    </section>
  );
}
