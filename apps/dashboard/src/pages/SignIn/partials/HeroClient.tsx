import { Avatar, AvatarFallback } from "@/components/ui/Avatar";
import Ring from "@/components/ui/Ring";
import { cn } from "@/lib/utils";

interface HeroClientProps {
  plan: string;
  className?: string;
}

export default function HeroClient({ plan, className }: HeroClientProps) {
  return (
    <div className={cn("flex items-center gap-2.5 px-3 py-3 rounded-lg border border-white/10 bg-white/[0.06] backdrop-blur-sm", className)}>
      <Avatar>
        <AvatarFallback>AH</AvatarFallback>
      </Avatar>
      <div className="flex-1 min-w-0">
        <div className="text-xs font-semibold text-white whitespace-nowrap">Ahmed Hassan</div>
        <div className="text-[10px] text-[var(--muted2)] mt-0.5">{plan}</div>
      </div>
      <Ring value={86} />
    </div>
  );
}
