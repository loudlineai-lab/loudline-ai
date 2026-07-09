"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const columns = [
  {
    title: "Product",
    links: [
      { label: "Book Demo", href: "/demo" },
      { label: "Pricing", href: "/pricing" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy", href: "/privacy" },
      { label: "Terms", href: "/terms" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black px-6 py-20 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-7xl">

        <div className="flex flex-col justify-between gap-20 lg:flex-row">

          <div className="max-w-md">

            <Link
              href="/"
              className="text-3xl font-medium tracking-[-0.04em] text-white transition-opacity hover:opacity-80"
            >
              LoudLine AI
            </Link>

            <p className="mt-6 leading-8 text-white/45">
              AI phone agents that answer every call, qualify every lead,
              and book more jobs automatically so local service businesses
              never lose another customer.
            </p>

            <Link
              href="/contact"
              className="group mt-10 inline-flex items-center gap-2 rounded-full border border-white/10 px-5 py-3 text-sm text-white transition-all duration-300 hover:border-white/30 hover:bg-white hover:text-black"
            >
              Contact Us

              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>

          </div>

          <div className="grid grid-cols-3 gap-14">

            {columns.map((column) => (
              <div key={column.title}>

                <h3 className="mb-5 text-xs uppercase tracking-[0.3em] text-white/30">
                  {column.title}
                </h3>

                <div className="space-y-4">

                  {column.links.map((link) => (
                    <Link
                      key={link.label}
                      href={link.href}
                      className="block text-white/55 transition-colors duration-300 hover:text-white"
                    >
                      {link.label}
                    </Link>
                  ))}

                </div>

              </div>
            ))}

          </div>

        </div>

        <div className="mt-20 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-sm text-white/30 sm:flex-row">

          <span>© 2026 LoudLine AI. All rights reserved.</span>

          <span>Designed for businesses that never want to miss another call.</span>

        </div>

      </div>
    </footer>
  );
}