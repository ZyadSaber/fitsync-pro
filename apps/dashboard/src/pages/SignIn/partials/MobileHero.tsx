import { useTranslation } from "react-i18next";
import LanguageChange from "@/components/LanguageChange";
import Logo from "@/components/logo";
import HeroClient from "./HeroClient";
import HeroMetric from "./HeroMetric";

export default function MobileHero() {
  const { t } = useTranslation(undefined, { keyPrefix: "auth.hero" });

  return (
    <div className="flex lg:hidden flex-col bg-[var(--ink)] text-white relative overflow-hidden px-6 py-8">
      <div className="pointer-events-none absolute -top-12 -right-10 w-[280px] h-[280px] rounded-full bg-[radial-gradient(circle_at_30%_30%,#2D5BFF40,transparent_65%)]" />

      <div className="relative flex items-center justify-between mb-6">
        <Logo inverted />
        <LanguageChange />
      </div>

      <div className="relative">
        <div className="fs-eyebrow text-accent mb-2">{t("eyebrow")}</div>
        <h2 className="text-[28px] font-bold tracking-[-0.03em] leading-[1.1] mb-2">
          {t("headline1")} {t("headline2")}
        </h2>
        <p className="text-[13px] text-[var(--muted2)] leading-relaxed">{t("description")}</p>
      </div>

      <div className="relative mt-6 flex gap-3 overflow-x-auto pb-1">
        <HeroMetric className="shrink-0" label={t("metricMembers")} value="847" delta="↑ 24" />
        <HeroMetric className="shrink-0" label={t("metricCompliance")} value="86%" delta="↑ 5%" />
        <HeroClient className="shrink-0" plan={t("clientPlan")} />
      </div>
    </div>
  );
}
