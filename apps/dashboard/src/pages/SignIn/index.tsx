import AuthForm from "./partials/AuthForm";
import DesktopHero from "./partials/DesktopHero";
import MobileHero from "./partials/MobileHero";

export default function SignIn() {
  return (
    <div className="flex flex-col lg:flex-row min-h-screen w-full bg-[#FAFAF7] text-[var(--ink)] font-sans overflow-x-hidden">
      <MobileHero />
      <DesktopHero />
      <AuthForm />
    </div>
  );
}
