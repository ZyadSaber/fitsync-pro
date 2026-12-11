import { useTranslation } from "react-i18next";
import LanguageChange from "@/components/LanguageChange";
import Logo from "@/components/logo";
import { Button } from "@/components/ui/button";
import HeroClient from "./HeroClient";
import HeroMetric from "./HeroMetric";

export default function DesktopHero() {
  const { t } = useTranslation(undefined, { keyPrefix: "auth.hero" });

  return (
    <div className="hidden lg:flex flex-col flex-[0_0_52%] h-screen bg-[var(--ink)] text-white relative overflow-hidden px-14 py-10">
      <div className="pointer-events-none absolute -top-28 -right-24 w-[520px] h-[520px] rounded-full bg-[radial-gradient(circle_at_30%_30%,#2D5BFF40,transparent_65%)]" />
      <div className="pointer-events-none absolute -bottom-20 -left-20 w-[380px] h-[380px] bg-[repeating-linear-gradient(135deg,transparent_0_10px,rgba(255,255,255,0.04)_10px_11px)]" />

      <Logo inverted className="relative" />

      <div className="relative my-auto max-w-[540px]">
        <div className="fs-eyebrow text-accent mb-4">{t("eyebrow")}</div>
        <h2 className="text-[52px] font-bold tracking-[-0.03em] leading-[1.02] mb-4">
          {t("headline1")}<br />{t("headline2")}
        </h2>
        <p className="text-[15px] text-[var(--muted2)] leading-relaxed max-w-[440px]">
          {t("description")}
        </p>

        <div className="relative mt-14 h-44">
          <HeroMetric className="absolute left-0 top-0 w-44" label={t("metricMembers")} value="847" delta="↑ 24" />
          <HeroMetric className="absolute left-48 top-10 w-44" label={t("metricCompliance")} value="86%" delta="↑ 5%" />
          <HeroClient className="absolute left-0 top-[110px] w-60" plan={t("clientPlan")} />
        </div>
      </div>

      <div className="relative flex items-center justify-between text-[11px] text-[var(--muted)]">
        <span>{t("copyright")}</span>
        <div className="flex gap-4">
          <Button size="xs" variant="link" className="text-[var(--muted)] px-0">{t("privacy")}</Button>
          <Button size="xs" variant="link" className="text-[var(--muted)] px-0">{t("terms")}</Button>
          <LanguageChange />
        </div>
      </div>
    </div>
  );
}
