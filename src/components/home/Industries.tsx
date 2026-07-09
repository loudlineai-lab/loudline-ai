"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const industries = [
  "Plumbing",
  "HVAC",
  "Roofing",
  "Electrical",
  "Landscaping",
  "Cleaning",
  "Painting",
  "General Contractors",
];

export default function Industries() {
  return (
    <section className="relative bg-black px-6 py-40 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-24"
        >
          <p className="mb-5 text-xs uppercase tracking-[0.35em] text-white/30">
            INDUSTRIES
          </p>

          <h2 className="max-w-5xl text-5xl font-medium leading-tight tracking-[-0.04em] text-white md:text-7xl">
            Built for local service
            <br />
            businesses.
          </h2>
        </motion.div>

        <div className="divide-y divide-white/10">
          {industries.map((industry, index) => (
            <motion.div
              key={industry}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.7,
                delay: index * 0.05,
              }}
              className="group flex cursor-pointer items-center justify-between py-10"
            >
              <h3 className="text-3xl font-medium tracking-[-0.03em] text-white transition-all duration-300 group-hover:translate-x-2 group-hover:text-white/70 md:text-5xl">
                {industry}
              </h3>

              <ArrowUpRight
                size={32}
                className="text-white/20 transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-white"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}