"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export default function ContactCTA() {
  return (
    <section
      id="contact"
      className="bg-black px-6 py-40 sm:px-10 lg:px-16"
    >
      <div className="mx-auto max-w-7xl rounded-[40px] border border-white/10 bg-white/[0.03] p-10 md:p-20">

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-6 text-xs uppercase tracking-[0.35em] text-white/30"
        >
          READY TO STOP MISSING CALLS?
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl text-5xl font-medium leading-tight tracking-[-0.04em] text-white md:text-7xl"
        >
          Every missed call is
          <br />
          revenue walking away.
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mt-8 max-w-2xl text-lg leading-8 text-white/50"
        >
          Let LoudLine answer every call, qualify every lead, and book more
          jobs while you stay focused on the work.
        </motion.p>

        <form
          id="get-started"
          className="mt-16 grid gap-6 md:grid-cols-2"
        >
          <input
            type="text"
            placeholder="Your Name"
            className="rounded-2xl border border-white/10 bg-black px-6 py-5 text-white outline-none transition focus:border-white/30"
          />

          <input
            type="email"
            placeholder="Email"
            className="rounded-2xl border border-white/10 bg-black px-6 py-5 text-white outline-none transition focus:border-white/30"
          />

          <input
            type="text"
            placeholder="Company"
            className="rounded-2xl border border-white/10 bg-black px-6 py-5 text-white outline-none transition focus:border-white/30"
          />

          <input
            type="tel"
            placeholder="Phone Number"
            className="rounded-2xl border border-white/10 bg-black px-6 py-5 text-white outline-none transition focus:border-white/30"
          />

          <textarea
            rows={5}
            placeholder="Tell us about your business..."
            className="md:col-span-2 rounded-2xl border border-white/10 bg-black px-6 py-5 text-white outline-none transition focus:border-white/30"
          />

          <button
            type="submit"
            className="group inline-flex w-fit items-center gap-2 rounded-full bg-white px-8 py-4 font-medium text-black transition hover:scale-105"
          >
            Book a Demo

            <ArrowUpRight className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
          </button>
        </form>

      </div>
    </section>
  );
}