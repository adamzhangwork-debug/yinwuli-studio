"use client";

import { useTranslations, useLocale } from "next-intl";
import { motion } from "framer-motion";
import {
  Music,
  Mic,
  Users,
  Sparkles,
  Radio,
  PenTool,
  ShoppingBag,
} from "lucide-react";

const serviceKeys = [
  { key: "instrument", icon: Music },
  { key: "vocal", icon: Mic },
  { key: "band", icon: Users },
  { key: "performance", icon: Sparkles },
  { key: "recording", icon: Radio },
  { key: "songwriting", icon: PenTool },
  { key: "procurement", icon: ShoppingBag },
] as const;

export default function Services() {
  const t = useTranslations("services");
  const locale = useLocale();
  const isZh = locale === "zh";

  return (
    <section id="services" className="relative py-24 md:py-32">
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

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {serviceKeys.map(({ key, icon: Icon }, i) => (
            <motion.div
              key={key}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="card-glow group rounded-2xl border border-border-subtle bg-white p-6"
              style={{ boxShadow: "0 2px 16px rgba(155, 142, 196, 0.08)" }}
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-accent-purple-light">
                <Icon size={22} className="text-accent-purple" />
              </div>
              <h3 className="mb-2 text-lg font-semibold text-text-primary">
                {t(`items.${key}.title`)}
              </h3>
              <p className="text-sm leading-relaxed text-text-body">
                {t(`items.${key}.desc`)}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
