"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

const INTERACTIVE = "a, button, [role='button'], input, textarea, select, label, summary, .cursor-pointer";

export function SmartCursor() {
  const [mounted, setMounted] = useState(false);
  const [active, setActive] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    setMounted(true);

    const coarse = window.matchMedia("(hover: none) and (pointer: coarse)");
    if (coarse.matches) return;

    document.body.classList.add("has-custom-cursor");
    setActive(true);

    const onMove = (e: MouseEvent) => {
      document.documentElement.style.setProperty("--cursor-x", `${e.clientX}px`);
      document.documentElement.style.setProperty("--cursor-y", `${e.clientY}px`);
      setVisible(true);
      setHovering(!!(e.target as HTMLElement)?.closest(INTERACTIVE));
    };
    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);

    document.addEventListener("mousemove", onMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);
    document.documentElement.addEventListener("mouseenter", onEnter);

    return () => {
      document.body.classList.remove("has-custom-cursor");
      document.documentElement.style.removeProperty("--cursor-x");
      document.documentElement.style.removeProperty("--cursor-y");
      document.removeEventListener("mousemove", onMove);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      document.documentElement.removeEventListener("mouseenter", onEnter);
    };
  }, []);

  if (!mounted || !active) return null;

  return createPortal(
    <div
      aria-hidden
      className={`cursor-crosshair${visible ? " cursor-crosshair-visible" : ""}${hovering ? " cursor-crosshair-hover" : ""}`}
    >
      <div className="cursor-crosshair-v" />
      <div className="cursor-crosshair-h" />
      <div className="cursor-crosshair-reticle" />
    </div>,
    document.body,
  );
}
