"use client";

import { animate, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";

interface CountUpProps {
  value: string;
  className?: string;
}

export function CountUp({ value, className }: CountUpProps) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const numericMatch = value.match(/^(\d+)/);
  const num = numericMatch ? parseInt(numericMatch[1], 10) : null;
  const suffix = num !== null ? value.slice(numericMatch![0].length) : value;
  const [display, setDisplay] = useState(num !== null ? 0 : null);

  useEffect(() => {
    if (!inView || num === null) return;
    const controls = animate(0, num, {
      duration: 1.4,
      ease: [0.25, 0.1, 0.25, 1],
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, num]);

  if (num === null) {
    return <span ref={ref} className={className}>{value}</span>;
  }

  return (
    <span ref={ref} className={className}>
      {display}{suffix}
    </span>
  );
}
