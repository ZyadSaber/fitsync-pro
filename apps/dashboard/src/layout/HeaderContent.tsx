import type { ChangeEventHandler, ReactNode } from "react";
import { useIsFetching, useQueryClient } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { useLocation } from "react-router";
import { Building2, CreditCard } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import Icon from "@/components/ui/Icon";
import { CONFIG, pick } from "@/constants/navigation";
import MenuButton from "./MenuButton";

const notifications = [
  {
    icon: Building2,
    title: "common.notifications.gymRegistered",
    message: "common.notifications.gymRegisteredMessage",
    time: "common.notifications.fiveMinutesAgo",
  },
  {
    icon: CreditCard,
    title: "common.notifications.paymentReceived",
    message: "common.notifications.paymentReceivedMessage",
    time: "common.notifications.oneHourAgo",
  },
];

interface HeaderContentProps {
  title?: string;
  subtitle?: string;
  actions?: ReactNode;
  noSearch?: boolean;
  value?: string;
  onChange?: ChangeEventHandler<HTMLInputElement>;
  onSearch?: (value: string) => void;
}

export default function HeaderContent({
  title,
  subtitle,
  actions,
  noSearch = false,
  value = "",
  onChange,
  onSearch,
}: HeaderContentProps) {

  const { t, i18n } = useTranslation();
  const { pathname } = useLocation();
  const queryClient = useQueryClient();
  const isFetching = useIsFetching();
  const isRtl = i18n.dir() === "rtl";
  const page = Object.values(CONFIG)
    .flatMap(({ items }) => items)
    .filter(({ href }) => pathname === href || pathname.startsWith(`${href}/`))
    .sort((a, b) => b.href.length - a.href.length)[0];
  const pageTitle = page ? pick(page.label, isRtl) : title;

  return (
    <header className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-b border-hairline bg-white px-4 py-4 md:px-7 md:py-5">
      <div className="flex min-w-0 items-center gap-3">
        <MenuButton />
        <div className="min-w-0">
          <h1 className="m-0 text-lg font-bold tracking-tight md:text-[22px]">{pageTitle}</h1>
          {subtitle && <p className="mt-1 text-xs text-muted">{subtitle}</p>}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {!noSearch && (
          <div className="relative hidden sm:block">
            <span className="pointer-events-none absolute start-2.5 top-1/2 -translate-y-1/2 text-muted2">
              <Icon name="search" size={14} />
            </span>
            <Input
              name="searchQuery.value"
              value={value}
              onChange={onChange}
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                  event.preventDefault();
                  onSearch?.(event.currentTarget.value);
                }
              }}
              aria-label={t("common.search")}
              placeholder={t("common.search")}
              containerClassName="w-[180px] md:w-[220px] px-0"
              className="h-9 w-full bg-white ps-8 text-sm"
            />
          </div>
        )}

        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          onClick={() => void queryClient.invalidateQueries()}
          disabled={isFetching > 0}
          title={t("common.refresh")}
          aria-label={t("common.refresh")}
        >
          <span className={`inline-flex ${isFetching > 0 ? "animate-spin" : ""}`}>
            <Icon name="refresh" size={14} />
          </span>
        </Button>

        <Popover>
          <PopoverTrigger asChild>
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              aria-label={t("common.notifications.triggerLabel")}
              className="relative"
            >
              <Icon name="bell" size={14} />
              <span className="absolute -end-0.5 -top-0.5 size-2 rounded-full bg-red-600 ring-2 ring-white" />
            </Button>
          </PopoverTrigger>
          <PopoverContent
            align={isRtl ? "start" : "end"}
            className="w-96 max-w-[calc(100vw-2rem)] overflow-hidden border-hairline bg-white p-0 text-ink shadow-lg"
          >
            <div className="flex items-center justify-between gap-3 border-b border-hairline px-4 py-3.5">
              <div>
                <h2 className="text-sm font-semibold">{t("common.notifications.title")}</h2>
                <p className="mt-0.5 text-xs text-muted">
                  {t("common.notifications.summary")}
                </p>
              </div>
              <Badge variant="outline" className="border-accent/20 bg-accent-soft text-accent">
                {t("common.notifications.newCount")}
              </Badge>
            </div>
            <ul className="divide-y divide-hairline2">
              {notifications.map(({ icon: NotificationIcon, title, message, time }) => (
                <li key={title} className="flex gap-3 px-4 py-4 transition-colors hover:bg-paper">
                  <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent">
                    <NotificationIcon aria-hidden="true" className="size-4" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-sm font-medium">{t(title)}</p>
                      <span className="size-2 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-muted">
                      {t(message)}
                    </p>
                    <p className="mt-2 text-[11px] text-muted2">
                      {t(time)}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </PopoverContent>
        </Popover>
        {actions}
      </div>
    </header>
  );
}
