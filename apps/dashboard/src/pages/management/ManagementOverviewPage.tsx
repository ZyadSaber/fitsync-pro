import type { ReactNode } from "react";
import Icon from "@/components/ui/Icon";
import MetricCard from "@/components/ui/MetricCard";
import RevenueArea from "@/components/superadmin/RevenueArea";
import { Button } from "@/components/ui/button";
import HeaderContent from "../../layout/HeaderContent";

const MRR_SERIES = [180, 192, 205, 211, 224, 238, 247, 263, 278, 286, 294, 312];
const SIGNUPS = [4, 6, 5, 8, 7, 11, 9, 12, 10, 14, 13, 18, 16, 21, 19, 23, 26, 24, 28, 31, 29, 33, 30, 36];

const RECENT_SIGNUPS = [
  { type: "gym", name: "Pulse Gym · Alexandria", when: "12m ago", who: "Karim Saad" },
  { type: "coach", name: "Salma El-Ghazaly", when: "38m ago", who: "@salma.coach" },
  { type: "gym", name: "Iron House · Maadi", when: "1h ago", who: "Hassan Adel" },
  { type: "coach", name: "Mohamed Wagdy", when: "2h ago", who: "@mw.fit" },
  { type: "gym", name: "FlexFit · 6 October", when: "3h ago", who: "Rasha Magdy" },
  { type: "coach", name: "Nada Halim", when: "4h ago", who: "@nadahalim" },
];

const TRIALS_ENDING = [
  { name: "Pulse Gym · Alex", days: 2, members: 28, health: "good" },
  { name: "CoreLab · Heliopolis", days: 4, members: 7, health: "low" },
  { name: "Strong Studio", days: 5, members: 14, health: "good" },
  { name: "FitZone · Tanta", days: 6, members: 3, health: "low" },
];

const INCIDENTS = [
  { sev: "red", title: "Cairo Fit · Zamalek", msg: "Storage 102% over quota — uploads disabled", when: "3m ago" },
  { sev: "amber", title: "Salma El-Ghazaly", msg: "Approaching client limit · 48 / 50", when: "22m ago" },
  { sev: "amber", title: "Iron House · Maadi", msg: "Payment retry scheduled for tomorrow", when: "1h ago" },
];

const PLAN_DIST = [
  { plan: "Starter", count: 187, mrr: 56100, color: "#475569" },
  { plan: "Pro", count: 218, mrr: 152600, color: "#2D5BFF" },
  { plan: "Elite", count: 47, mrr: 89300, color: "#0B0F1A" },
  { plan: "Custom", count: 8, mrr: 14400, color: "#6D28D9" },
];

const totalPlans = PLAN_DIST.reduce((total, plan) => total + plan.count, 0);
const panelClass = "overflow-hidden rounded-lg border border-hairline bg-white";

function PanelHeading({
  title,
  subtitle,
  action,
}: {
  title: string;
  subtitle?: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-3 border-b border-hairline px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
      <div className="min-w-0">
        <h2 className="text-sm font-semibold">{title}</h2>
        {subtitle && <p className="mt-0.5 text-[11px] text-muted">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

export default function ManagementOverviewPage() {
  return (
    <>
      <HeaderContent
        title="Platform overview"
        subtitle="Monday, 11 May 2026 · all regions"
        noSearch
      />

      <main className="flex flex-col gap-5 p-4 sm:p-6 lg:p-7">
        <section aria-label="Platform metrics" className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-5">
          <MetricCard label="MRR" value="312,400" trend="+8.6%" trendDir="up" sub="EGP · vs Apr" />
          <MetricCard label="Active gyms" value="142" trend="+6" trendDir="up" sub="11 in trial" />
          <MetricCard label="Online coaches" value="318" trend="+24" trendDir="up" sub="2,847 clients" />
          <MetricCard label="Platform members" value="48,206" trend="+1,820" trendDir="up" sub="across all tenants" />
          <MetricCard label="Net churn" value="1.8%" trend="−0.4pp" trendDir="down" sub="logo + revenue" />
        </section>

        <section className="grid grid-cols-1 gap-5 xl:grid-cols-[1.6fr_1fr]">
          <article className={panelClass}>
            <PanelHeading
              title="Revenue · last 12 months"
              subtitle="MRR trending up · 73% from gyms, 27% from coaches"
              action={
                <div className="flex shrink-0 gap-1" aria-label="Revenue period">
                  {["12M", "6M", "3M", "30D"].map((period, index) => (
                    <span
                      key={period}
                      className={
                        index === 0
                          ? "rounded px-2.5 py-1 text-[11px] font-semibold text-white bg-ink"
                          : "rounded px-2.5 py-1 text-[11px] font-semibold text-muted"
                      }
                    >
                      {period}
                    </span>
                  ))}
                </div>
              }
            />
            <div className="px-5 pt-5">
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <div className="text-3xl font-bold tracking-tight tabular-nums">
                  312,400{" "}
                  <span className="text-sm font-medium text-muted">EGP MRR</span>
                </div>
                <div className="inline-flex items-center gap-1 text-xs font-semibold text-green">
                  <Icon name="arrow-up" size={12} />
                  +8.6%
                </div>
              </div>
              <div className="mt-1 font-mono text-[11px] text-muted">ARR ≈ 3.75M EGP</div>
            </div>
            <div className="px-5 pb-5 pt-3">
              <RevenueArea data={MRR_SERIES} height={150} />
            </div>
          </article>

          <article className={panelClass}>
            <PanelHeading
              title="Signups · last 24 days"
              subtitle="30 new tenants this month"
              action={<span className="shrink-0 text-[11px] font-bold text-green">+38% MoM</span>}
            />
            <div className="flex h-[154px] items-end gap-1 px-5 pt-6" aria-label="Daily signups">
              {SIGNUPS.map((value, index) => (
                <div
                  key={index}
                  className={`min-h-1 flex-1 rounded-sm ${
                    index === SIGNUPS.length - 1
                      ? "bg-accent"
                      : index > 18
                        ? "bg-ink"
                        : "bg-hairline"
                  }`}
                  style={{ height: `${(value / 36) * 100}%` }}
                />
              ))}
            </div>
            <div className="flex justify-between px-5 pb-4 pt-1 font-mono text-[10px] text-muted">
              <span>Apr 18</span>
              <span>May 11</span>
            </div>
          </article>
        </section>

        <section className="grid grid-cols-1 gap-5 xl:grid-cols-3">
          <article className={`${panelClass} p-4 sm:p-5`}>
            <h2 className="mb-4 text-xs font-semibold uppercase tracking-[0.08em] text-muted">
              Plan distribution
            </h2>
            <div className="flex flex-col gap-4">
              {PLAN_DIST.map((plan) => (
                <div key={plan.plan}>
                  <div className="mb-1.5 flex items-baseline justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-2">
                      <span
                        className="size-2 shrink-0 rounded-sm"
                        style={{ backgroundColor: plan.color }}
                      />
                      <span className="text-xs font-semibold">{plan.plan}</span>
                      <span className="font-mono text-[10px] text-muted">{plan.count}</span>
                    </div>
                    <span className="shrink-0 text-xs font-semibold tabular-nums">
                      {plan.mrr.toLocaleString()}{" "}
                      <span className="text-[10px] font-normal text-muted">EGP</span>
                    </span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-hairline2">
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${(plan.count / totalPlans) * 100}%`,
                        backgroundColor: plan.color,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </article>

          <article className={panelClass}>
            <div className="flex items-center justify-between gap-3 border-b border-hairline px-4 py-3.5">
              <h2 className="text-xs font-semibold uppercase tracking-[0.08em] text-muted">
                Recent signups
              </h2>
              <span className="shrink-0 text-[11px] font-semibold text-accent">View all →</span>
            </div>
            <ul className="divide-y divide-hairline2">
              {RECENT_SIGNUPS.map((signup) => {
                const isCoach = signup.type === "coach";
                return (
                  <li key={signup.name} className="flex items-center gap-2.5 px-4 py-3">
                    <span
                      className={`flex size-7 shrink-0 items-center justify-center rounded-md ${
                        isCoach ? "bg-[#F4EFFF] text-[#6D28D9]" : "bg-hairline2 text-slate"
                      }`}
                    >
                      <Icon name={isCoach ? "user" : "home"} size={13} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-xs font-semibold">{signup.name}</div>
                      <div className="mt-0.5 truncate font-mono text-[10px] text-muted">
                        {signup.who} · {signup.when}
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </article>

          <article className={panelClass}>
            <div className="flex items-center justify-between gap-3 border-b border-hairline px-4 py-3.5">
              <h2 className="text-xs font-semibold uppercase tracking-[0.08em] text-muted">
                Trials ending
              </h2>
              <span className="shrink-0 text-[11px] font-semibold text-accent">11 total →</span>
            </div>
            <ul className="divide-y divide-hairline2">
              {TRIALS_ENDING.map((trial) => (
                <li key={trial.name} className="flex items-center gap-3 px-4 py-3">
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-xs font-semibold">{trial.name}</div>
                    <div className="mt-0.5 text-[10px] text-muted">
                      {trial.members} members · health{" "}
                      <span className={trial.health === "good" ? "font-semibold text-green" : "font-semibold text-amber"}>
                        {trial.health}
                      </span>
                    </div>
                  </div>
                  <span
                    className={`shrink-0 rounded-full px-2 py-1 text-[11px] font-semibold ${
                      trial.days <= 3 ? "bg-red-50 text-red-600" : "bg-amber-soft text-amber"
                    }`}
                  >
                    {trial.days}d
                  </span>
                </li>
              ))}
            </ul>
          </article>
        </section>

        <section className={panelClass}>
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline px-4 py-3.5 sm:px-5">
            <div className="flex min-w-0 items-center gap-2.5">
              <span className="size-2 shrink-0 rounded-full bg-red-600 ring-4 ring-red-50" />
              <h2 className="text-sm font-semibold">Quota &amp; billing incidents</h2>
              <span className="shrink-0 font-mono text-[11px] text-muted">3 open</span>
            </div>
            <Button type="button" variant="ghost" size="sm">Open audit log</Button>
          </div>
          <ul className="divide-y divide-hairline2">
            {INCIDENTS.map((incident) => (
              <li key={incident.title} className="flex flex-wrap items-center gap-3 px-4 py-3.5 sm:gap-4 sm:px-5">
                <span
                  className={`h-8 w-1 shrink-0 rounded-sm ${
                    incident.sev === "red" ? "bg-red-600" : "bg-amber"
                  }`}
                />
                <div className="min-w-[180px] flex-1">
                  <div className="text-[13px] font-semibold">{incident.title}</div>
                  <div className="mt-0.5 text-[11px] text-muted">{incident.msg}</div>
                </div>
                <span className="shrink-0 font-mono text-[11px] text-muted">{incident.when}</span>
                <Button type="button" variant="ghost" size="sm">Resolve</Button>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </>
  );
}
