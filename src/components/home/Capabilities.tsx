"use client";

import { motion } from "framer-motion";
import { Phone, CalendarCheck2, BadgeDollarSign } from "lucide-react";

const cards = [
  {
    icon: Phone,
    title: "Answer Every Call",
    description:
      "Never let another lead hit voicemail. LoudLine responds instantly, day or night.",
  },
  {
    icon: CalendarCheck2,
    title: "Book Appointments",
    description:
      "Schedule jobs directly into your calendar while you're still on the roof, in the truck, or with another customer.",
  },
  {
    icon: BadgeDollarSign,
    title: "Qualify Leads",
    description:
      "Ask the right questions, filter spam, and collect the information you actually need.",
  },
];

export default function ScrollReveal() {
  return (
    <section className="relative bg-black px-6 py-36 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-24 text-center"
        >
          <p className="mb-4 text-xs uppercase tracking-[0.35em] text-white/30">
            CAPABILITIES
          </p>

          <h2 className="mx-auto max-w-4xl text-5xl font-medium leading-tight tracking-[-0.04em] text-white md:text-7xl">
            Everything your front desk
            <br />
            should be.
          </h2>

          <p className="mx-auto mt-8 max-w-2xl text-xl text-white/45">
            Built specifically for contractors who can't afford to miss
            opportunities.
          </p>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-3">
          {cards.map((card, index) => {
            const Icon = card.icon;

            return (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.8,
                  delay: index * 0.12,
                }}
                className="rounded-[32px] border border-white/10 bg-white/[0.02] p-10"
              >
                <div className="mb-12 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.03]">
                  <Icon className="h-6 w-6 text-white/80" />
                </div>

                <h3 className="mb-6 text-4xl font-medium text-white">
                  {card.title}
                </h3>

                <p className="text-lg leading-9 text-white/45">
                  {card.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}