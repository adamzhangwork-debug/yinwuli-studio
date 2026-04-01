"use client";

import { useState, useEffect } from "react";
import { useTranslations } from "next-intl";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import LanguageToggle from "./LanguageToggle";

const navLinks = [
  { href: "#about", key: "about" },
  { href: "#services", key: "services" },
  { href: "#team", key: "team" },
  { href: "#contact", key: "contact" },
] as const;

export default function Navigation() {
  const t = useTranslations("nav");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 100);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 glass-nav ${
        scrolled ? "glass-nav-scrolled py-2" : "py-3"
      }`}
    >
      <nav className="mx-auto flex max-w-content items-center justify-between px-6">
        {/* Logo */}
        <a href="#" className="flex items-center">
          <Image
            src="/images/音雾里logo.png"
            alt="音雾里 Lost in Music Studio"
            width={120}
            height={48}
            className="h-10 w-auto md:h-12"
            priority
          />
        </a>

        {/* Desktop links */}
        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.key}
              href={link.href}
              className="text-sm text-text-body transition-colors hover:text-accent-purple"
            >
              {t(link.key)}
            </a>
          ))}
          <LanguageToggle />
        </div>

        {/* Mobile hamburger */}
        <div className="flex items-center gap-3 md:hidden">
          <LanguageToggle />
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="text-text-primary"
            aria-label={mobileOpen ? t("menuClose") : t("menuOpen")}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile fullscreen menu */}
      {mobileOpen && (
        <div className="fixed inset-0 top-0 z-40 flex flex-col items-center justify-center gap-8 bg-bg-primary/95 backdrop-blur-lg md:hidden">
          {navLinks.map((link) => (
            <a
              key={link.key}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="text-2xl text-text-primary transition-colors hover:text-accent-purple"
            >
              {t(link.key)}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
