"use client";

import { motion } from "framer-motion";

const services = [
  {
    number: "01",
    title: "24/7 Call Answering",
    description:
      "Every customer hears a professional voice, even after hours, on weekends, and during your busiest days.",
  },
  {
    number: "02",
    title: "Instant Appointment Booking",
    description:
      "Qualified callers are scheduled directly into your calendar without interrupting your workday.",
  },
  {
    number: "03",
    title: "Lead Qualification",
    description:
      "The AI asks intelligent follow-up questions, filters spam, and captures the information you actually need.",
  },
  {
    number: "04",
    title: "CRM & Workflow Integration",
    description:
      "Automatically send customer information into your CRM, job management software, or internal workflows.",
  },
];

export default function Services() {
  return (
    <section className="relative w-full bg-black px-6 py-40 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-24"
        >
          <p className="mb-5 text-xs uppercase tracking-[0.35em] text-white/30">
            SERVICES
          </p>

          <h2 className="max-w-5xl text-5xl font-medium leading-tight tracking-[-0.04em] text-white md:text-7xl">
            Built to replace missed
            <br />
            opportunities, not people.
          </h2>
        </motion.div>

        <div className="divide-y divide-white/10">
          {services.map((service, index) => (
            <motion.div
              key={service.number}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{
                duration: 0.7,
                delay: index * 0.08,
              }}
              className="group grid gap-10 py-12 lg:grid-cols-[120px_320px_1fr]"
            >
              <span className="text-sm text-white/20">
                {service.number}
              </span>

              <h3 className="text-3xl font-medium text-white transition-colors duration-300 group-hover:text-white/70">
                {service.title}
              </h3>

              <p className="max-w-xl text-lg leading-8 text-white/45 transition-colors duration-300 group-hover:text-white/70">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}