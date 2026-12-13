import { SidebarTrigger } from "@/components/ui/sidebar";

export default function MenuButton() {
  return (
    <SidebarTrigger
      aria-label="Open menu"
      className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-[var(--hairline)] bg-white md:hidden"
    />
  );
}
