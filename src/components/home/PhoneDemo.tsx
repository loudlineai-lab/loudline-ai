"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Check } from "lucide-react";

const transcript = [
  "Hi! Thanks for calling LoudLine AI.",
  "I'd be happy to help today.",
  "What service are you looking for?",
  "Perfect. Is this an emergency?",
  "Great, I've got everything I need.",
];

const checklist = [
  "Customer identified",
  "Service selected",
  "Lead qualified",
  "Appointment booked",
];

export default function PhoneDemo() {
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const phoneY = useTransform(scrollYProgress, [0, 1], [120, -120]);
  const phoneRotate = useTransform(scrollYProgress, [0, 1], [8, -8]);
  const opacity = useTransform(scrollYProgress, [0.05, 0.2], [0, 1]);

  return (
    <section
      ref={ref}
      className="relative min-h-[200vh] bg-black"
    >
      <div className="sticky top-0 flex h-screen items-center justify-center overflow-hidden">

        <motion.div
          style={{ opacity }}
          className="absolute h-[900px] w-[900px] rounded-full border border-white/5"
        />

        <motion.div
          style={{ opacity }}
          className="absolute h-[650px] w-[650px] rounded-full border border-white/5"
        />

        <motion.div
          style={{ opacity }}
          className="absolute left-20 top-1/2 hidden -translate-y-1/2 lg:block"
        >
          <h2 className="mb-10 max-w-sm text-6xl font-medium leading-none tracking-[-0.05em]">
            Watch every
            <br />
            call become
            <br />
            a customer.
          </h2>

          <div className="space-y-5">
            {checklist.map((item, i) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{
                  delay: i * 0.3,
                }}
                viewport={{ once: true }}
                className="flex items-center gap-3 text-white/70"
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/5">
                  <Check size={16} />
                </div>

                <span>{item}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          style={{
            y: phoneY,
            rotate: phoneRotate,
          }}
          className="relative h-[730px] w-[360px] rounded-[56px] border border-white/10 bg-[#090909] shadow-[0_0_120px_rgba(255,255,255,0.04)]"
        >
          <div className="absolute left-1/2 top-4 h-6 w-32 -translate-x-1/2 rounded-full bg-black" />

          <div className="flex h-full flex-col px-8 pt-20 pb-8">

            <p className="text-center text-xs tracking-[0.35em] text-white/30">
              LIVE CALL
            </p>

            <div className="mt-8 flex justify-center">
              <div className="flex h-28 w-28 items-center justify-center rounded-full border border-white/10">

                <div className="flex items-end gap-1">

                  {[22, 34, 54, 72, 54, 34, 22].map((h, i) => (
                    <motion.div
                      key={i}
                      animate={{
                        height: [h * 0.4, h, h * 0.5],
                      }}
                      transition={{
                        repeat: Infinity,
                        duration: 0.8,
                        delay: i * 0.08,
                      }}
                      className="w-[4px] rounded-full bg-white"
                    />
                  ))}

                </div>
              </div>
            </div>

            <div className="mt-10 space-y-4">

              {transcript.map((line, i) => (
                <motion.div
                  key={line}
                  initial={{
                    opacity: 0,
                    x: -30,
                  }}
                  whileInView={{
                    opacity: 1,
                    x: 0,
                  }}
                  transition={{
                    delay: i * 0.25,
                  }}
                  viewport={{ once: true }}
                  className="rounded-2xl border border-white/5 bg-white/[0.03] p-4 text-sm text-white/80"
                >
                  {line}
                </motion.div>
              ))}

            </div>

            <motion.div
              initial={{
                opacity: 0,
                scale: 0.9,
              }}
              whileInView={{
                opacity: 1,
                scale: 1,
              }}
              transition={{
                delay: 1.4,
              }}
              viewport={{ once: true }}
              className="mt-auto rounded-3xl bg-white px-6 py-5 text-center text-black"
            >
              <div className="text-lg font-semibold">
                ✓ Appointment Booked
              </div>

              <div className="mt-2 text-sm opacity-70">
                Today • 3:30 PM
              </div>
            </motion.div>

          </div>
        </motion.div>

      </div>
    </section>
  );
}