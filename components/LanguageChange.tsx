"use client"

import { useCallback } from "react";
import { useTranslation } from "react-i18next";
import { Button } from "./ui/button";

interface LanguageChangeProps {
    noButton?: boolean;
    children?: React.ReactNode;
}

const LanguageChange = ({ noButton, children }: LanguageChangeProps) => {
    const { t, i18n } = useTranslation(undefined, { keyPrefix: "common" });
    const otherLocale = i18n.language === "ar" ? "en" : "ar";

    const handleChangeLanguage = useCallback(() => {
        void i18n.changeLanguage(otherLocale);
    }, [i18n, otherLocale])

    return (
        noButton ?
            <>
                <span onClick={handleChangeLanguage}>
                    {children}
                </span>
            </>
            :
            <Button
                onClick={handleChangeLanguage}
                size="xs"
                variant="link"
            >
                {t("langToggle")}
            </Button>
    )
}

export default LanguageChange