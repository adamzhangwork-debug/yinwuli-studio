"use client";

import { useTranslations, useLocale } from "next-intl";
import { motion } from "framer-motion";
import { MessageCircle, BookOpen, Clock, MapPin } from "lucide-react";

const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-100px" },
  transition: { duration: 0.6 },
};

export default function Contact() {
  const t = useTranslations("contact");
  const locale = useLocale();
  const isZh = locale === "zh";

  const contactInfo = [
    { icon: MessageCircle, label: t("info.wechat"), value: t("info.wechatValue") },
    { icon: BookOpen, label: t("info.xiaohongshu"), value: t("info.xiaohongshuValue") },
    { icon: Clock, label: t("info.hours"), value: t("info.hoursValue") },
    { icon: MapPin, label: t("info.address"), value: t("info.addressValue") },
  ];

  return (
    <section id="contact" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-content px-6">
        <motion.div {...fadeInUp} className="mb-16 text-center">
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

        <div className="grid gap-12 md:grid-cols-2 md:gap-16">
          {/* Form */}
          <motion.div {...fadeInUp}>
            <form
              name="contact"
              method="POST"
              data-netlify="true"
              className="space-y-5"
            >
              <input type="hidden" name="form-name" value="contact" />

              <div>
                <label htmlFor="name" className="mb-2 block text-sm font-medium text-text-primary">
                  {t("form.name")}
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder={t("form.namePlaceholder")}
                  required
                  className="form-input"
                />
              </div>

              <div>
                <label htmlFor="email" className="mb-2 block text-sm font-medium text-text-primary">
                  {t("form.email")}
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder={t("form.emailPlaceholder")}
                  required
                  className="form-input"
                />
              </div>

              <div>
                <label htmlFor="type" className="mb-2 block text-sm font-medium text-text-primary">
                  {t("form.type")}
                </label>
                <select
                  id="type"
                  name="type"
                  required
                  className="form-input form-select"
                  defaultValue=""
                >
                  <option value="" disabled>
                    {t("form.typePlaceholder")}
                  </option>
                  <option value="instrument">{t("form.typeOptions.instrument")}</option>
                  <option value="vocal">{t("form.typeOptions.vocal")}</option>
                  <option value="band">{t("form.typeOptions.band")}</option>
                  <option value="performance">{t("form.typeOptions.performance")}</option>
                  <option value="recording">{t("form.typeOptions.recording")}</option>
                  <option value="other">{t("form.typeOptions.other")}</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-sm font-medium text-text-primary"
                >
                  {t("form.message")}
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  placeholder={t("form.messagePlaceholder")}
                  className="form-input resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-full bg-accent-purple px-8 py-3 text-sm font-medium text-white transition-all hover:bg-accent-purple-deep hover:shadow-lg hover:shadow-accent-purple/20"
              >
                {t("form.submit")}
              </button>
            </form>
          </motion.div>

          {/* Contact info */}
          <motion.div
            {...fadeInUp}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            {contactInfo.map(({ icon: Icon, label, value }) => (
              <div
                key={label}
                className="flex items-start gap-4 rounded-xl border border-border-subtle bg-white p-5"
                style={{ boxShadow: "0 2px 12px rgba(155, 142, 196, 0.06)" }}
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent-purple-light">
                  <Icon size={18} className="text-accent-purple" />
                </div>
                <div>
                  <p className="text-sm font-medium text-text-primary">{label}</p>
                  <p className="mt-1 text-sm text-text-body">{value}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
