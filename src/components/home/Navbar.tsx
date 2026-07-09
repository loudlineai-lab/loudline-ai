"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function Navbar() {
  return (
    <motion.header
      initial={{ opacity: 0, y: -25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="fixed left-1/2 top-6 z-50 -translate-x-1/2"
    >
      <div className="flex items-center gap-12 rounded-full border border-white/10 bg-white/5 px-7 py-4 backdrop-blur-xl">

        <Link
          href="/"
          className="text-sm font-semibold tracking-[0.25em] text-white transition-opacity hover:opacity-70"
        >
          LOUDLINE
        </Link>

        <nav className="hidden items-center gap-8 text-sm md:flex">

          <a
            href="#how-it-works"
            className="text-white/60 transition-colors hover:text-white"
          >
            How It Works
          </a>

          <Link
            href="/pricing"
            className="text-white/60 transition-colors hover:text-white"
          >
            Pricing
          </Link>

          <Link
            href="/about"
            className="text-white/60 transition-colors hover:text-white"
          >
            About
          </Link>

          <Link
            href="/contact"
            className="text-white/60 transition-colors hover:text-white"
          >
            Contact
          </Link>

        </nav>

        <Link
          href="/demo"
          className="rounded-full bg-white px-5 py-2 text-sm font-medium text-black transition-all duration-300 hover:scale-105 hover:bg-white/90"
        >
          Book Demo
        </Link>

      </div>
    </motion.header>
  );
}