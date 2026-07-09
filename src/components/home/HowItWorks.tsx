"use client";

import { motion } from "framer-motion";

const steps = [
  {
    number: "01",
    title: "Customer Calls",
    description:
      "Whether you're on a roof, under a sink, or driving between jobs, every call is answered instantly.",
  },
  {
    number: "02",
    title: "AI Answers Naturally",
    description:
      "Your AI receptionist speaks like a real member of your team, answering questions and creating trust immediately.",
  },
  {
    number: "03",
    title: "Lead Gets Qualified",
    description:
      "The AI asks the right questions, filters spam, and gathers everything you need before booking.",
  },
  {
    number: "04",
    title: "Appointment Booked",
    description:
      "Qualified customers are scheduled automatically so you can focus on the work instead of the phone.",
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="relative w-full bg-black px-6 py-40 sm:px-10 lg:px-16"
    >
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-28"
        >
          <p className="mb-5 text-xs uppercase tracking-[0.35em] text-white/30">
            HOW IT WORKS
          </p>

          <h2 className="max-w-4xl text-5xl font-medium leading-tight tracking-[-0.04em] text-white md:text-7xl">
            Your next customer never
            <br />
            hears voicemail again.
          </h2>
        </motion.div>

        <div className="space-y-32">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 70 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.9,
                delay: index * 0.08,
              }}
              viewport={{ once: true, amount: 0.35 }}
              className="grid gap-10 border-t border-white/10 pt-12 lg:grid-cols-[140px_1fr_1fr]"
            >
              <div className="text-sm text-white/20">
                {step.number}
              </div>

              <h3 className="text-3xl font-medium text-white md:text-5xl">
                {step.title}
              </h3>

              <p className="max-w-xl text-lg leading-8 text-white/45">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}