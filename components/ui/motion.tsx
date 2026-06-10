"use client";

import { motion, AnimatePresence, useInView } from "framer-motion";
import { useRef, type ReactNode } from "react";

const EASE = [0.25, 0.1, 0.25, 1] as const;
const SPRING = { type: "spring" as const, stiffness: 120, damping: 18 };
const VIEWPORT = { once: true, amount: 0.15 as const };

interface AnimProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  once?: boolean;
}

export function FadeUp({ children, delay = 0, className, once = true }: AnimProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount: 0.12 }}
      transition={{ duration: 0.6, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

export function FadeIn({ children, delay = 0, className, once = true }: AnimProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once, amount: 0.1 }}
      transition={{ duration: 0.6, ease: "easeOut", delay }}
    >
      {children}
    </motion.div>
  );
}

export function ScaleIn({ children, delay = 0, className, once = true }: AnimProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once, amount: 0.12 }}
      transition={{ ...SPRING, delay }}
    >
      {children}
    </motion.div>
  );
}

export function SlideLeft({ children, delay = 0, className, once = true }: AnimProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, x: -40 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once, amount: 0.12 }}
      transition={{ duration: 0.6, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

interface StaggerProps {
  children: ReactNode;
  className?: string;
  once?: boolean;
  stagger?: number;
}

export function Stagger({ children, className, once = true, stagger = 0.1 }: StaggerProps) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount: 0.08 }}
      variants={{ hidden: {}, visible: { transition: { staggerChildren: stagger } } }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerChild({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 28, scale: 0.96 },
        visible: { opacity: 1, y: 0, scale: 1, transition: { ...SPRING } },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function HoverLift({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.div
      whileHover={{ y: -6, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={SPRING}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export { motion, AnimatePresence };
export { CountUp } from "@/components/ui/count-up";
