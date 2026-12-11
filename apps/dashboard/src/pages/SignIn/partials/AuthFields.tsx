import type { ChangeEvent } from "react";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import type { SignUpData } from "@/validations/signUpSchema";

interface AuthFieldsProps {
  data: SignUpData;
  errors: Record<string, string>;
  isSignup: boolean;
  loading: boolean;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
  onSubmit: () => void;
}

export default function AuthFields({
  data,
  errors,
  isSignup,
  loading,
  onChange,
  onSubmit,
}: AuthFieldsProps) {
  const { t } = useTranslation();

  return (
    <>
      <div className="flex flex-col gap-2">
        {isSignup && (
          <Input
            value={data.name}
            onChange={onChange}
            name="name"
            label={t("auth.signup.nameLabel")}
            className="fs-input w-full h-[46px] text-[14px] rounded-lg px-4"
            error={t(errors.name || "")}
            placeholder={t("auth.signup.namePlaceholder")}
          />
        )}

        <Input
          value={data.email}
          onChange={onChange}
          name="email"
          type="email"
          label={t(isSignup ? "auth.signup.emailLabel" : "auth.login.emailLabel")}
          className="fs-input w-full h-[46px] text-[14px] rounded-lg px-4"
          error={t(errors.email || "")}
          placeholder={t(isSignup ? "auth.signup.emailPlaceholder" : "auth.login.emailPlaceholder")}
        />

        <Input
          value={data.password}
          onChange={onChange}
          name="password"
          type="password"
          label={t(isSignup ? "auth.signup.passwordLabel" : "auth.login.passwordLabel")}
          className="fs-input w-full h-[46px] text-[14px] rounded-lg px-4"
          error={t(errors.password || "")}
          placeholder={t(isSignup ? "auth.signup.passwordPlaceholder" : "auth.login.passwordPlaceholder")}
          onKeyDown={(event) => event.key === "Enter" && onSubmit()}
        />
      </div>

      {!isSignup && (
        <div className="flex justify-end mb-6">
          <Button variant="link" className="text-[12px] text-muted px-0 h-auto">
            {t("auth.login.forgotPassword")}
          </Button>
        </div>
      )}

      <Button
        onClick={onSubmit}
        isLoading={loading}
        variant="accent"
        className={cn("w-full p-3 mb-3 text-[15px]", isSignup && "mt-3")}
      >
        {isSignup ? t("auth.signup.continueBtn") : t("auth.login.signInBtn")}
      </Button>
    </>
  );
}
