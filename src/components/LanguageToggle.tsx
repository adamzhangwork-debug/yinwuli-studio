"use client";

import { useLocale } from "next-intl";
import { useRouter, usePathname } from "@/i18n/routing";

export default function LanguageToggle() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const switchLocale = (newLocale: "zh" | "en") => {
    router.replace(pathname, { locale: newLocale });
  };

  return (
    <div className="flex items-center rounded-full bg-accent-purple-light p-0.5">
      <button
        onClick={() => switchLocale("zh")}
        className={`rounded-full px-3 py-1 text-xs font-medium transition-all duration-300 ${
          locale === "zh"
            ? "bg-accent-purple text-white"
            : "text-text-body hover:text-text-primary"
        }`}
        aria-label="切换到中文"
      >
        中
      </button>
      <button
        onClick={() => switchLocale("en")}
        className={`rounded-full px-3 py-1 text-xs font-medium transition-all duration-300 ${
          locale === "en"
            ? "bg-accent-purple text-white"
            : "text-text-body hover:text-text-primary"
        }`}
        aria-label="Switch to English"
      >
        EN
      </button>
    </div>
  );
}
