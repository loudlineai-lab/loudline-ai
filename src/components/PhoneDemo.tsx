"use client";

import { motion } from "framer-motion";

const messages = [
  "Hi! Thanks for calling LoudLine AI.",
  "I'd be happy to help today.",
  "What service are you looking for?",
  "Perfect. Is this an emergency?",
  "Great, I've got everything I need.",
];

export default function PhoneDemo() {
  return (
    <section
      id="demo"
      className="relative overflow-hidden bg-black px-6 py-40 sm:px-10 lg:px-16"
    >
      <div className="mx-auto max-w-7xl grid gap-20 lg:grid-cols-2 items-center">

        <div>
          <p className="mb-5 text-xs uppercase tracking-[0.35em] text-white/30">
            LIVE CALL
          </p>

          <h2 className="text-5xl md:text-7xl font-medium tracking-[-0.04em] text-white leading-tight">
            Watch every
            <br />
            call become
            <br />
            a customer.
          </h2>

          <div className="mt-14 space-y-5">
            {[
              "Customer identified",
              "Service selected",
              "Lead qualified",
              "Appointment booked",
            ].map((item, i) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, x: -25 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: i * 0.15,
                }}
                className="flex items-center gap-4 text-white/70"
              >
                <div className="h-2 w-2 rounded-full bg-green-400" />
                {item}
              </motion.div>
            ))}
          </div>
        </div>

        <div className="flex justify-center">

          <motion.div
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 1,
            }}
            className="relative h-[640px] w-[330px] rounded-[48px] border border-white/10 bg-[#070707] p-8 shadow-[0_0_80px_rgba(255,255,255,0.04)]"
          >

            <div className="mb-10 text-center">
              <p className="text-xs uppercase tracking-[0.3em] text-white/30">
                LIVE CALL
              </p>
            </div>

            <div className="space-y-5">
              {messages.map((message, i) => (
                <motion.div
                  key={message}
                  initial={{ opacity: 0, x: 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    delay: i * 0.35,
                    duration: 0.6,
                  }}
                  className="rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-white/80"
                >
                  {message}
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{
                delay: 2,
                type: "spring",
              }}
              className="absolute bottom-10 left-8 right-8 rounded-2xl bg-green-500 p-5 text-black"
            >
              <div className="text-sm font-semibold">
                ✓ Appointment Booked
              </div>

              <div className="mt-1 text-sm opacity-70">
                Today • 3:30 PM
              </div>
            </motion.div>

          </motion.div>

        </div>

      </div>
    </section>
  );
}