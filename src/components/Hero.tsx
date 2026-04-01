"use client";

import { useTranslations, useLocale } from "next-intl";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import Image from "next/image";
import FogEffect from "./FogEffect";

export default function Hero() {
  const t = useTranslations("hero");
  const locale = useLocale();
  const isZh = locale === "zh";

  return (
    <section className="relative flex h-screen items-center justify-center overflow-hidden">
      {/* Background image */}
      <Image
        src="/images/photo4.jpg"
        alt=""
        fill
        sizes="100vw"
        className="object-cover opacity-[0.07]"
        priority
      />

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-bg-alt via-bg-primary/95 to-accent-purple-light/80" />

      {/* Background effects */}
      <FogEffect />

      {/* Wave SVG decoration */}
      <svg
        className="pointer-events-none absolute bottom-0 left-0 w-full animate-wave-breathe opacity-30"
        viewBox="0 0 1440 120"
        fill="none"
        preserveAspectRatio="none"
      >
        <path
          d="M0 80 Q 180 20, 360 60 T 720 50 T 1080 70 T 1440 40 L1440 120 L0 120Z"
          fill="url(#heroWaveGrad)"
        />
        <defs>
          <linearGradient id="heroWaveGrad" x1="0" y1="0" x2="1440" y2="0">
            <stop offset="0%" stopColor="#9B8EC4" stopOpacity="0.1" />
            <stop offset="50%" stopColor="#E8E3F3" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#E8A849" stopOpacity="0.05" />
          </linearGradient>
        </defs>
      </svg>

      {/* Content */}
      <div className="relative z-10 text-center px-6">
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="mx-auto mb-6"
        >
          <Image
            src="/images/音雾里logo.png"
            alt="音雾里 Lost in Music Studio"
            width={200}
            height={160}
            className="mx-auto h-32 w-auto md:h-40 lg:h-48"
            priority
          />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className={`mb-10 text-lg text-text-body md:text-xl ${
            isZh ? "font-sans-cn" : "font-sans-en"
          }`}
        >
          {t("subtitle")}
        </motion.p>

        <motion.a
          href="#services"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="inline-block rounded-full bg-accent-purple px-8 py-3 text-sm font-medium text-white transition-all hover:bg-accent-purple-deep hover:shadow-lg hover:shadow-accent-purple/20"
        >
          {t("cta")}
        </motion.a>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce-slow">
        <ChevronDown size={28} className="text-text-secondary" />
      </div>
    </section>
  );
}
