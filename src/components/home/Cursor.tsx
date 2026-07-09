"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function Cursor() {
  const [isPointer, setIsPointer] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);

  const dotSpring = useSpring(x, { stiffness: 1000, damping: 60, mass: 0.2 });
  const dotSpringY = useSpring(y, { stiffness: 1000, damping: 60, mass: 0.2 });

  const ringSpring = useSpring(x, { stiffness: 260, damping: 30, mass: 0.5 });
  const ringSpringY = useSpring(y, { stiffness: 260, damping: 30, mass: 0.5 });

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      if (!isVisible) setIsVisible(true);

      const target = e.target as HTMLElement;
      const interactive = target.closest(
        "a, button, [data-cursor-hover]"
      );
      setIsPointer(Boolean(interactive));
    };

    const handleLeave = () => setIsVisible(false);

    window.addEventListener("mousemove", handleMove);
    document.documentElement.addEventListener("mouseleave", handleLeave);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      document.documentElement.removeEventListener("mouseleave", handleLeave);
    };
  }, [x, y, isVisible]);

  return (
    <div
      className={`pointer-events-none fixed inset-0 z-[9999] hidden mix-blend-difference lg:block transition-opacity duration-500 ${
        isVisible ? "opacity-100" : "opacity-0"
      }`}
      aria-hidden="true"
    >
      <motion.div
        className="absolute left-0 top-0 rounded-full bg-white"
        style={{
          x: dotSpring,
          y: dotSpringY,
          translateX: "-50%",
          translateY: "-50%",
          width: 6,
          height: 6,
        }}
      />
      <motion.div
        className="absolute left-0 top-0 rounded-full border border-white"
        style={{
          x: ringSpring,
          y: ringSpringY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          width: isPointer ? 56 : 30,
          height: isPointer ? 56 : 30,
          opacity: isPointer ? 0.9 : 0.4,
        }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      />
    </div>
  );
}