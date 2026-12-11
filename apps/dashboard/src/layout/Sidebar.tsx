import { Link } from "@/i18n/navigation";
import Icon from "@/components/ui/Icon";
import { CONFIG, pick, type Role } from "@/constants/navigation";
import { cn } from "@/lib/utils";
import { useAuth } from "@dashboard/auth/AuthProvider";

interface SidebarProps {
  active?: string;
  role?: Role;
  locale?: string;
  isOpen?: boolean;
  onClose?: () => void;
}

function CloseButton({ onClose }: { onClose: () => void }) {
  return (
    <button
      type="button"
      aria-label="Close sidebar"
      onClick={onClose}
      className="flex h-6 w-6 items-center justify-center rounded opacity-60 hover:opacity-100 lg:hidden"
    >
      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
        <path d="M1 1l10 10M11 1L1 11" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    </button>
  );
}

export default function Sidebar({
  active = "dashboard",
  role = "admin",
  locale,
  isOpen = false,
  onClose,
}: SidebarProps) {
  const isRtl = locale?.startsWith("ar") ?? false;
  const cfg = CONFIG[role];
  const brandColor = role === "superadmin" ? "var(--ink)" : "#fff";
  const brandBackground = role === "superadmin" ? "#fff" : "var(--accent)";

  const { user } = useAuth()

  console.log(user)

  return (
    <aside
      className={cn(
        "w-[220px] h-full shrink-0",
        "flex flex-col gap-6 px-3 py-5",
        "bg-[var(--ink)] text-[#C7CDD9]",
        "lg:relative lg:translate-x-0",
        "fixed inset-y-0 start-0 z-50",
        isOpen ? "translate-x-0" : isRtl ? "translate-x-full" : "-translate-x-full",
        "transition-transform duration-250 ease-in-out",
        !isOpen && "max-lg:pointer-events-none",
      )}
    >
      <div className="flex items-center gap-2.5 px-2 py-1">
        <div
          className="w-7 h-7 rounded-[6px] flex items-center justify-center shrink-0"
          style={{ background: brandBackground }}
        >
          <Icon name="logo" size={18} color={brandColor} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="text-[13px] font-bold text-white tracking-[-0.01em]">{pick(cfg.brand, isRtl)}</div>
          {/* <div className="text-[10px] text-[#9AA1AE]">{pick(cfg.subtitle, isRtl)}</div> */}
        </div>
        {onClose && <CloseButton onClose={onClose} />}
      </div>

      <div className="flex flex-col gap-0.5">
        {cfg.items.map(({ href, icon, label }) => (
          <Link
            key={href}
            href={href}
            onClick={onClose}
            className={cn("fs-nav", active === href && "active")}
          >
            <Icon name={icon} size={15} />
            <span>{pick(label, isRtl)}</span>
          </Link>
        ))}
      </div>

      <div className="mt-auto flex items-center gap-2.5 px-2 py-3 border-t border-white/[0.08]">
        <div className="fs-av w-8 h-8 text-xs shrink-0">
          {/* {profile.charAt(0)} */}
        </div>
        <div className="min-w-0 flex-1">
          {/* <div className="text-xs font-semibold text-white">{profile}</div> */}
          {/* <div className="text-[10px] text-[#9AA1AE]">{pick(cfg.profileRole, isRtl)}</div> */}
        </div>
        <Icon name="more" size={14} color="#9AA1AE" />
      </div>
    </aside>
  );
}
