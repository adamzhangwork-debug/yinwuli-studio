"use client";

import { useTranslations } from "next-intl";
import { MessageCircle, BookOpen } from "lucide-react";
import Image from "next/image";

export default function Footer() {
  const t = useTranslations("footer");
  const tNav = useTranslations("nav");

  const navLinks = [
    { href: "#about", label: tNav("about") },
    { href: "#services", label: tNav("services") },
    { href: "#team", label: tNav("team") },
    { href: "#contact", label: tNav("contact") },
  ];

  return (
    <footer className="border-t border-border-subtle bg-bg-footer">
      <div className="mx-auto max-w-content px-6 py-12">
        <div className="grid gap-10 md:grid-cols-3">
          {/* Brand */}
          <div>
            <Image
              src="/images/音雾里logo.png"
              alt="音雾里 Lost in Music Studio"
              width={100}
              height={40}
              className="h-10 w-auto brightness-0 invert opacity-90"
            />
            <p className="mt-3 text-sm text-text-footer">{t("slogan")}</p>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="mb-4 text-sm font-semibold text-white uppercase tracking-wider">
              {t("quickLinks")}
            </h4>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-text-footer transition-colors hover:text-accent-amber"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="mb-4 text-sm font-semibold text-white uppercase tracking-wider">
              {t("social")}
            </h4>
            <div className="flex gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-full border border-text-footer/30 transition-colors hover:border-accent-amber/50 hover:bg-accent-amber/10">
                <MessageCircle size={16} className="text-text-footer" />
              </div>
              <div className="flex h-9 w-9 items-center justify-center rounded-full border border-text-footer/30 transition-colors hover:border-accent-amber/50 hover:bg-accent-amber/10">
                <BookOpen size={16} className="text-text-footer" />
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-10 border-t border-white/10 pt-6 text-center">
          <p className="text-xs text-text-muted">{t("copyright")}</p>
        </div>
      </div>
    </footer>
  );
}
