"use client";

import type { ReactNode } from "react";

import { motion, useReducedMotion, type HTMLMotionProps } from "framer-motion";

type RevealProps = HTMLMotionProps<"div"> & {
  children: ReactNode;
  delay?: number;
  distance?: number;
  once?: boolean;
};

export function Reveal({
  children,
  delay = 0,
  distance = 24,
  once = true,
  transition,
  viewport,
  ...props
}: RevealProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={{ opacity: 0, y: reduceMotion ? 0 : distance }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount: 0.2, ...viewport }}
      transition={{
        duration: reduceMotion ? 0 : 0.6,
        ease: "easeOut",
        delay,
        ...transition,
      }}
      {...props}
    >
      {children}
    </motion.div>
  );
}

export default Reveal;
