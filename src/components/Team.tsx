"use client";

import { useTranslations, useLocale } from "next-intl";
import { motion } from "framer-motion";

const members = [
  { key: "jeffrey", initials: "J", from: "#9B8EC4", to: "#B8AED6" },
  { key: "frank", initials: "F", from: "#E8A849", to: "#F0C47A" },
  { key: "miki", initials: "M", from: "#D4A0A0", to: "#E6C4C4" },
  { key: "adam", initials: "A", from: "#8BA4B8", to: "#B0C5D4" },
  { key: "cathy", initials: "C", from: "#8DBFA8", to: "#B5D9C8" },
] as const;

function TeamCard({
  memberKey,
  initials,
  from,
  to,
  index,
  t,
}: {
  memberKey: string;
  initials: string;
  from: string;
  to: string;
  index: number;
  t: (key: string) => string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group rounded-2xl border border-border-subtle bg-white p-6 text-center transition-all duration-300 hover:scale-[1.02] hover:shadow-lg"
      style={{ boxShadow: "0 2px 16px rgba(155, 142, 196, 0.08)" }}
    >
      <div
        className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full"
        style={{ background: `linear-gradient(135deg, ${from}, ${to})` }}
      >
        <span className="text-2xl font-bold text-white">{initials}</span>
      </div>
      <h3 className="text-lg font-semibold text-text-primary">
        {t(`members.${memberKey}.name`)}
      </h3>
      <p className="mt-1 text-sm text-accent-purple">
        {t(`members.${memberKey}.role`)}
      </p>
      <p className="mt-3 text-sm italic text-text-body">
        &ldquo;{t(`members.${memberKey}.quote`)}&rdquo;
      </p>
    </motion.div>
  );
}

export default function Team() {
  const t = useTranslations("team");
  const locale = useLocale();
  const isZh = locale === "zh";

  return (
    <section id="team" className="relative bg-bg-alt py-24 md:py-32">
      <div className="mx-auto max-w-content px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <span className="section-label justify-center text-accent-purple">
            {t("label")}
          </span>
          <h2
            className={`mt-4 text-3xl font-bold text-text-primary md:text-4xl ${
              isZh ? "font-serif-cn" : "font-serif-en"
            }`}
          >
            {t("title")}
          </h2>
        </motion.div>

        {/* Staggered layout: row of 3 + row of 2 centered */}
        <div className="flex flex-col items-center gap-6">
          {/* First row - 3 cards */}
          <div className="grid w-full gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {members.slice(0, 3).map(({ key, initials, from, to }, i) => (
              <TeamCard
                key={key}
                memberKey={key}
                initials={initials}
                from={from}
                to={to}
                index={i}
                t={t}
              />
            ))}
          </div>

          {/* Second row - 2 cards centered */}
          <div className="grid w-full gap-6 sm:grid-cols-2 lg:w-2/3">
            {members.slice(3).map(({ key, initials, from, to }, i) => (
              <TeamCard
                key={key}
                memberKey={key}
                initials={initials}
                from={from}
                to={to}
                index={i + 3}
                t={t}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
