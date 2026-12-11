import { cn } from "@/lib/utils";

interface HeroMetricProps {
  label: string;
  value: string;
  delta: string;
  className?: string;
}

export default function HeroMetric({ label, value, delta, className }: HeroMetricProps) {
  return (
    <div className={cn("px-3.5 py-3 rounded-lg border border-white/10 bg-white/[0.06] backdrop-blur-sm", className)}>
      <div className="text-[10px] font-semibold text-[var(--muted2)] uppercase tracking-widest">{label}</div>
      <div className="flex items-baseline gap-1.5 mt-1.5">
        <span className="fs-num text-[22px] font-bold text-white">{value}</span>
        <span className="text-[11px] font-semibold text-green-400">{delta}</span>
      </div>
    </div>
  );
}
