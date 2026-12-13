import Icon from "./Icon";

export default function MetricCard({
  label,
  value,
  trend,
  trendDir = "up",
  sub,
}: {
  label: string;
  value: string;
  trend?: string;
  trendDir?: "up" | "down" | "flat";
  sub?: string;
}) {
  const trendColor = {
    up: "text-green",
    down: "text-red-600",
    flat: "text-muted",
  }[trendDir];

  return (
    <div className="flex min-h-[108px] flex-col gap-2 rounded-lg border border-hairline bg-surface p-4 sm:p-5">
      <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-muted">
        {label}
      </div>
      <div className="flex flex-wrap items-baseline gap-2.5">
        <div className="text-[32px] font-bold leading-tight tracking-tight tabular-nums">{value}</div>
        {trend && (
          <div className={`inline-flex items-center gap-1 text-xs font-semibold tabular-nums ${trendColor}`}>
            <Icon
              name={trendDir === "up" ? "arrow-up" : trendDir === "down" ? "arrow-down" : "arrow-right"}
              size={12}
            />
            {trend}
          </div>
        )}
      </div>
      {sub && <div className="text-xs text-muted">{sub}</div>}
    </div>
  );
}
