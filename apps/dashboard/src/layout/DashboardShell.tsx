import type { CSSProperties } from "react";
import { Outlet, useLocation } from "react-router";
import { useTranslation } from "react-i18next";
import Sidebar from "./Sidebar";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { SECTION_ROLE, type SectionKey } from "@/constants/navigation";

// Re-exported for backwards compatibility — canonical source is @/constants/navigation.
export { ROLE_HOME } from "@/constants/navigation";

export default function DashboardShell({ section }: { section: SectionKey }) {
  const { pathname } = useLocation();
  const { i18n } = useTranslation();
  const role = SECTION_ROLE[section];

  return (
    <SidebarProvider
      defaultOpen
      className="h-dvh min-h-0 overflow-hidden bg-[var(--paper)]"
      style={{ "--sidebar-width": "220px" } as CSSProperties}
    >
      <Sidebar role={role} active={pathname} locale={i18n.language} />
      <SidebarInset className="min-h-0 overflow-auto bg-[var(--paper)]">
        <Outlet />
      </SidebarInset>
    </SidebarProvider>
  );
}
