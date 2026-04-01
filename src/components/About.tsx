"use client";

import { useTranslations, useLocale } from "next-intl";
import { motion } from "framer-motion";
import Image from "next/image";

const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-100px" },
  transition: { duration: 0.6 },
};

export default function About() {
  const t = useTranslations("about");
  const locale = useLocale();
  const isZh = locale === "zh";

  const stats = [
    { num: t("stats.teachersNum"), label: t("stats.teachers") },
    { num: t("stats.servicesNum"), label: t("stats.services") },
    { num: t("stats.studentsNum"), label: t("stats.students") },
  ];

  return (
    <section id="about" className="relative bg-bg-alt py-24 md:py-32">
      <div className="mx-auto max-w-content px-6">
        <div className="grid gap-12 md:grid-cols-2 md:gap-16 items-center">
          {/* Text */}
          <motion.div {...fadeInUp}>
            <span className="section-label mb-4 text-accent-purple">{t("label")}</span>
            <h2
              className={`mt-4 mb-6 text-3xl font-bold text-text-primary md:text-4xl ${
                isZh ? "font-serif-cn" : "font-serif-en"
              }`}
            >
              {t("title")}
            </h2>
            <div className="space-y-4 text-text-body leading-relaxed">
              <p>{t("p1")}</p>
              <p>{t("p2")}</p>
              <p>{t("p3")}</p>
            </div>
          </motion.div>

          {/* Studio photo */}
          <motion.div
            {...fadeInUp}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-border-subtle shadow-sm">
              <Image
                src="/images/photo1.jpg"
                alt={t("photoAlt")}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </motion.div>
        </div>

        {/* Stats */}
        <motion.div
          {...fadeInUp}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 grid grid-cols-3 gap-8 border-t border-border-subtle pt-12"
        >
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl font-bold text-accent-amber-deep md:text-4xl">
                {stat.num}
              </div>
              <div className="mt-2 text-sm text-text-secondary">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
