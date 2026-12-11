import { useState } from "react";
import type { ZodSchema } from "zod";
import { useNavigate } from "react-router";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import useFormManager from "@/hooks/useFormManager";
import { cn } from "@/lib/utils";
import { signInSchema } from "@/validations/signInSchema";
import { signUpSchema, type SignUpData } from "@/validations/signUpSchema";
import { useAuth } from "@dashboard/auth/AuthProvider"
import { ApiError } from "@dashboard/lib/api";
import AuthFields from "./AuthFields";

export default function AuthForm() {
  const { t } = useTranslation();
  const { signIn, signUp } = useAuth();
  const navigate = useNavigate();
  const [screen, setScreen] = useState<"signin" | "signup">("signin");
  const isSignup = screen === "signup";

  console.log(isSignup);

  const {
    formData,
    handleChange,
    errors,
    handleSubmit,
    loading
  } = useFormManager<SignUpData>({
    initialData: {
      email: "",
      name: "",
      password: ""
    },
    schema: (isSignup ? signUpSchema : signInSchema) as unknown as ZodSchema<SignUpData>,
    onSubmit: async (data) => {
      try {
        const { home } = isSignup
          ? await signUp(data.email, data.name, data.password)
          : await signIn(data.email, data.password);
        navigate(home, { replace: true });
      } catch (error) {
        toast.error(error instanceof ApiError ? error.message : t("auth.errors.generic"));
      }
    },
  });

  return (
    <div className="flex-1 overflow-y-auto flex flex-col">
      <div className="m-auto w-full max-w-[440px] px-6 py-10 md:px-10">
        <div className={cn("text-[13px] text-muted", isSignup ? "mb-10" : "flex justify-end mb-6")}>
          {isSignup ? t("auth.signup.alreadyMember") : t("auth.login.newHere")}{" "}
          <button
            type="button"
            onClick={() => setScreen(isSignup ? "signin" : "signup")}
            className="text-accent font-semibold cursor-pointer p-0"
          >
            {isSignup ? t("auth.signup.signIn") : t("auth.login.createAccount")}
          </button>
        </div>

        {isSignup && <div className="fs-eyebrow text-accent mb-2.5">{t("auth.signup.eyebrow")}</div>}
        <h1 className="text-[30px] font-bold tracking-[-0.02em] m-0 leading-tight">
          {isSignup ? t("auth.signup.title") : t("auth.login.title")}
        </h1>
        <p className="text-[13px] text-muted mt-2 mb-6 leading-relaxed">
          {isSignup ? t("auth.signup.description") : t("auth.login.description")}
        </p>

        <AuthFields
          data={formData}
          errors={errors}
          isSignup={isSignup}
          loading={loading}
          onChange={handleChange}
          onSubmit={handleSubmit}
        />
      </div>
    </div>
  );
}
