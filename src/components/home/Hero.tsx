"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import HeroVisual from "./HeroVisual";

const EASE = [0.16, 1, 0.3, 1] as const;

const headlineLines = ["Never Miss", "Another Call."];

const revealContainer = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const revealLine = {
  hidden: { y: "115%" },
  show: {
    y: "0%",
    transition: {
      duration: 1.1,
      ease: EASE,
    },
  },
};

export default function Hero() {
  return (
    <section className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden bg-black px-6 pt-40 sm:px-10 lg:px-16">
      <div className="relative z-10 grid w-full flex-1 grid-cols-1 items-center gap-20 lg:grid-cols-[1.1fr_0.9fr] lg:gap-8">
        <div className="flex flex-col">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="mb-8 flex items-center gap-3"
          >
            <span className="h-[3px] w-[3px] rounded-full bg-white/50" />

            <span className="text-[11px] font-medium uppercase tracking-[0.25em] text-white/40">
              LoudLine AI
            </span>
          </motion.div>

          <h1 className="max-w-2xl text-[3rem] font-medium leading-[1.03] tracking-[-0.03em] text-white sm:text-7xl md:text-8xl">
            {headlineLines.map((line) => (
              <span
                key={line}
                className="block overflow-hidden pb-1"
              >
                <motion.span
                  variants={revealContainer}
                  initial="hidden"
                  animate="show"
                  className="block"
                >
                  <motion.span
                    variants={revealLine}
                    className="block"
                  >
                    {line}
                  </motion.span>
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.9,
              delay: 0.75,
              ease: EASE,
            }}
            className="mt-8 max-w-md text-balance text-lg leading-relaxed text-white/45 sm:text-xl"
          >
            Every call answered, every lead qualified, every job booked.
            Quietly, reliably, around the clock.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.9,
              delay: 0.95,
              ease: EASE,
            }}
            className="mt-14 flex flex-col items-start gap-5 sm:flex-row sm:items-center"
          >
            <Link
              href="/demo"
              data-cursor-hover
              className="group inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-medium text-black transition-all duration-300 hover:scale-[1.03] hover:bg-white/90"
            >
              <span>Book Demo</span>

              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>

            <a
              href="#how-it-works"
              data-cursor-hover
              className="group inline-flex items-center gap-2 text-sm font-medium text-white/60 transition-colors duration-300 hover:text-white"
            >
              <span className="relative">
                See How It Works

                <span className="absolute -bottom-1 left-0 h-px w-0 bg-white transition-all duration-300 group-hover:w-full" />
              </span>
            </a>
          </motion.div>
        </div>

        <div className="hidden lg:block">
          <HeroVisual />
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{
          duration: 1,
          delay: 1.6,
        }}
        className="relative z-10 mb-10 flex items-center justify-between border-t border-white/10 pt-6 text-[11px] uppercase tracking-[0.2em] text-white/30"
      >
        <span>Scroll to explore</span>

        <span>001 / 004</span>
      </motion.div>
    </section>
  );
}