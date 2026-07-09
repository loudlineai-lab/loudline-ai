"use client";

import { motion } from "framer-motion";
import ScrollReveal from "./ScrollReveal";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
}: SectionHeadingProps) {
  const alignment =
    align === "center"
      ? "items-center text-center"
      : "items-start text-left";

  return (
    <ScrollReveal>
      <div
        className={`mx-auto flex max-w-3xl flex-col ${alignment}`}
      >
        {eyebrow && (
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.15 }}
            className="mb-4 text-xs uppercase tracking-[0.35em] text-white/35"
          >
            {eyebrow}
          </motion.span>
        )}

        <h2 className="max-w-4xl text-4xl font-medium tracking-[-0.04em] text-white sm:text-5xl lg:text-6xl">
          {title}
        </h2>

        {description && (
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/50">
            {description}
          </p>
        )}
      </div>
    </ScrollReveal>
  );
}