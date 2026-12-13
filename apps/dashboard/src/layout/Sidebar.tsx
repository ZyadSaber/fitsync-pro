import { Link } from "@/i18n/navigation";
import Icon from "@/components/ui/Icon";
import { GlobeIcon } from "@radix-ui/react-icons"
import {
  Sidebar as SidebarPrimitive,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import { CONFIG, pick, type Role } from "@/constants/navigation";
import { useAuth } from "@dashboard/auth/AuthProvider";
import LanguageChange from "@/components/LanguageChange";

interface SidebarProps {
  active: string;
  role: Role;
  locale: string;
}

function MobileCloseButton() {
  const { isMobile, setOpenMobile } = useSidebar();
  if (!isMobile) return null;

  return (
    <button
      type="button"
      aria-label="Close sidebar"
      onClick={() => setOpenMobile(false)}
      className="ms-auto flex size-7 items-center justify-center rounded-md text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
    >
      <span aria-hidden="true">×</span>
    </button>
  );
}

export default function Sidebar({ active, role, locale }: SidebarProps) {
  const isRtl = locale.startsWith("ar");
  const config = CONFIG[role];
  const { user } = useAuth();
  const { isMobile, setOpenMobile } = useSidebar();
  const fullName = user?.fullName
  const initials = fullName?.trim().charAt(0);

  return (
    <SidebarPrimitive side={isRtl ? "right" : "left"} collapsible="offcanvas">
      <SidebarHeader>
        <div className="flex min-w-0 items-center gap-2.5 border-b border-sidebar-border px-2 py-3">
          <div
            className="flex size-8 shrink-0 items-center justify-center rounded-md bg-accent"
          >
            <Icon
              name="logo"
              size={18}
              color={role === "superadmin" ? "var(--ink)" : "#fff"}
            />
          </div>
          <div className="min-w-0 flex-1">
            <div className="truncate text-[13px] font-bold text-white">
              Fitsync PRO
            </div>
            <div className="truncate text-[10px] text-[#9AA1AE]">
              {user?.gymName}
            </div>
          </div>
          <MobileCloseButton />
          <LanguageChange noButton>
            <GlobeIcon className="cursor-pointer" />
          </LanguageChange>
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarMenu>
            {config.items.map(({ href, icon, label }) => (
              <SidebarMenuItem key={href}>
                <SidebarMenuButton
                  asChild
                  isActive={active === href}
                  tooltip={pick(label, isRtl)}
                >
                  <Link
                    href={href}
                    onClick={() => {
                      if (isMobile) setOpenMobile(false);
                    }}
                  >
                    <Icon name={icon} size={16} />
                    <span>{pick(label, isRtl)}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter>
        <div className="flex min-w-0 items-center gap-2.5 border-t border-sidebar-border px-2 py-3">
          {user?.avatarUrl ? (
            <img
              src={user.avatarUrl}
              alt=""
              className="size-8 shrink-0 rounded-full object-cover"
            />
          ) : (
            <div className="fs-av size-8 shrink-0 text-xs">{initials}</div>
          )}
          <div className="min-w-0 flex-1">
            <div className="truncate text-xs font-semibold text-white">{fullName}</div>
            <div className="truncate text-[10px] text-[#9AA1AE]">
              {user?.email}
            </div>
          </div>
          <Icon name="more" size={14} color="#9AA1AE" />
        </div>
      </SidebarFooter>
    </SidebarPrimitive>
  );
}
