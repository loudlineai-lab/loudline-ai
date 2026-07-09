"use client";

import { motion } from "framer-motion";

const testimonials = [
  {
    quote:
      "We stopped losing jobs simply because nobody could answer the phone. LoudLine paid for itself in the first week.",
    name: "Mike Anderson",
    company: "Anderson Plumbing",
  },
  {
    quote:
      "Customers genuinely think they're talking to our receptionist. It's honestly unbelievable.",
    name: "Sarah Mitchell",
    company: "SM HVAC",
  },
  {
    quote:
      "I can finally work without checking my phone every five minutes. Every lead is handled automatically.",
    name: "David Brooks",
    company: "Brooks Roofing",
  },
];

export default function Testimonials() {
  return (
    <section className="relative bg-black px-6 py-40 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-7xl">

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-24"
        >
          <p className="mb-5 text-xs uppercase tracking-[0.35em] text-white/30">
            TESTIMONIALS
          </p>

          <h2 className="max-w-5xl text-5xl font-medium leading-tight tracking-[-0.04em] text-white md:text-7xl">
            Trusted by businesses
            <br />
            that can't afford
            <br />
            to miss calls.
          </h2>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-3">

          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{
                opacity: 0,
                y: 40,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
                amount: 0.2,
              }}
              transition={{
                duration: 0.8,
                delay: index * 0.1,
              }}
              className="group rounded-[32px] border border-white/10 bg-white/[0.02] p-10 transition-all duration-500 hover:-translate-y-2 hover:border-white/20 hover:bg-white/[0.04]"
            >
              <p className="text-xl leading-9 text-white/80">
                "{testimonial.quote}"
              </p>

              <div className="mt-12 border-t border-white/10 pt-6">
                <p className="font-medium text-white">
                  {testimonial.name}
                </p>

                <p className="mt-1 text-sm text-white/40">
                  {testimonial.company}
                </p>
              </div>
            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}