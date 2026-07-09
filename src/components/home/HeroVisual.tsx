"use client";

import { useEffect } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1] as const;

const waveformBars = [
  0.3, 0.55, 0.4, 0.8, 0.5, 0.95, 0.6, 0.75, 0.35, 0.65, 0.45, 0.85, 0.3,
];

export default function HeroVisual() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { stiffness: 70, damping: 20, mass: 0.7 };
  const springX = useSpring(mouseX, springConfig);
  const springY = useSpring(mouseY, springConfig);

  const rotateX = useTransform(springY, [-0.5, 0.5], [6, -6]);
  const rotateY = useTransform(springX, [-0.5, 0.5], [-8, 8]);
  const translateX = useTransform(springX, [-0.5, 0.5], [-10, 10]);
  const translateY = useTransform(springY, [-0.5, 0.5], [-10, 10]);

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      mouseX.set(e.clientX / window.innerWidth - 0.5);
      mouseY.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, [mouseX, mouseY]);

  return (
    <motion.div
      style={{ rotateX, rotateY, transformPerspective: 1400 }}
      className="relative mx-auto flex h-[520px] w-full max-w-md items-center justify-center"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.2, ease: EASE, delay: 0.5 }}
    >
      {/* Concentric rings */}
      <motion.div
        style={{ x: translateX, y: translateY }}
        className="absolute inset-0 flex items-center justify-center"
      >
        {[420, 320, 220].map((size, i) => (
          <motion.div
            key={size}
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.4, ease: EASE, delay: 0.6 + i * 0.12 }}
            className="absolute rounded-full border border-white/[0.08]"
            style={{ width: size, height: size }}
          />
        ))}
      </motion.div>

      {/* Core card */}
      <motion.div
        style={{ x: translateX, y: translateY }}
        className="relative z-10 flex h-64 w-64 flex-col items-center justify-center rounded-[28px] border border-white/[0.12] bg-gradient-to-b from-white/[0.04] to-transparent backdrop-blur-sm"
      >
        <span className="text-[10px] uppercase tracking-[0.25em] text-white/30">
          Live Call
        </span>

        {/* Waveform */}
        <div className="mt-8 flex h-16 items-center gap-[3px]">
          {waveformBars.map((height, i) => (
            <motion.span
              key={i}
              className="w-[3px] rounded-full bg-white/70"
              animate={{
                height: [
                  `${height * 40}%`,
                  `${height * 100}%`,
                  `${height * 40}%`,
                ],
              }}
              transition={{
                duration: 1.6,
                repeat: Infinity,
                ease: "easeInOut",
                delay: i * 0.06,
              }}
            />
          ))}
        </div>

        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.4 }}
          className="mt-8 text-sm font-medium text-white"
        >
          00:42
        </motion.span>
        <span className="mt-1 text-[11px] text-white/30">
          answered in 1.2s
        </span>
      </motion.div>

      {/* Corner ticks — precision detail */}
      {[
        "top-6 left-6",
        "top-6 right-6",
        "bottom-6 left-6",
        "bottom-6 right-6",
      ].map((pos) => (
        <span
          key={pos}
          className={`absolute h-2 w-2 border-white/20 ${pos} ${
            pos.includes("top") ? "border-t" : "border-b"
          } ${pos.includes("left") ? "border-l" : "border-r"}`}
        />
      ))}
    </motion.div>
  );
}