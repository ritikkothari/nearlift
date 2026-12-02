"use client";

import { motion, type HTMLMotionProps, type Variants } from "motion/react";
import type { ReactNode } from "react";

const VIEWPORT = { once: true, margin: "0px 0px -12% 0px" } as const;

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

interface RevealProps extends HTMLMotionProps<"div"> {
  delay?: number;
  children: ReactNode;
}

/** Fades and lifts its children into place when they scroll into view. */
export function Reveal({ delay = 0, children, ...props }: RevealProps) {
  return (
    <motion.div initial="hidden" whileInView="visible" viewport={VIEWPORT} variants={fadeUp} transition={{ delay }} {...props}>
      {children}
    </motion.div>
  );
}

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

/** Reveals its <StaggerItem> children one after another. */
export function Stagger({ children, ...props }: HTMLMotionProps<"div">) {
  return (
    <motion.div initial="hidden" whileInView="visible" viewport={VIEWPORT} variants={container} {...props}>
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, ...props }: HTMLMotionProps<"div">) {
  return (
    <motion.div variants={fadeUp} {...props}>
      {children}
    </motion.div>
  );
}
