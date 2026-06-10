"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { motion } from "framer-motion";

const DEFAULT_AUTO_PLAY_MS = 3000;

type CarouselProps = {
  itemCount: number;
  children: ReactNode;
  ariaLabel: string;
  className?: string;
  index?: number;
  defaultIndex?: number;
  onIndexChange?: (index: number) => void;
  autoPlay?: boolean;
  autoPlayInterval?: number;
  loop?: boolean;
};

export function Carousel({
  itemCount,
  children,
  ariaLabel,
  className = "",
  index: controlledIndex,
  defaultIndex = 0,
  onIndexChange,
  autoPlay = true,
  autoPlayInterval = DEFAULT_AUTO_PLAY_MS,
  loop = true,
}: CarouselProps) {
  const [internalIndex, setInternalIndex] = useState(defaultIndex);
  const [paused, setPaused] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const index = controlledIndex ?? internalIndex;
  const resumeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const goTo = useCallback(
    (next: number) => {
      const clamped = loop
        ? ((next % itemCount) + itemCount) % itemCount
        : Math.max(0, Math.min(itemCount - 1, next));
      if (controlledIndex === undefined) setInternalIndex(clamped);
      onIndexChange?.(clamped);
    },
    [controlledIndex, itemCount, loop, onIndexChange]
  );

  const prev = useCallback(() => goTo(index - 1), [goTo, index]);
  const next = useCallback(() => goTo(index + 1), [goTo, index]);

  const pauseBriefly = useCallback(() => {
    setPaused(true);
    if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    resumeTimerRef.current = setTimeout(() => setPaused(false), autoPlayInterval * 2);
  }, [autoPlayInterval]);

  const handlePrev = () => {
    pauseBriefly();
    prev();
  };

  const handleNext = () => {
    pauseBriefly();
    next();
  };

  const handleDot = (i: number) => {
    pauseBriefly();
    goTo(i);
  };

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduceMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        pauseBriefly();
        prev();
      }
      if (e.key === "ArrowRight") {
        pauseBriefly();
        next();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, pauseBriefly, prev]);

  useEffect(() => {
    if (!autoPlay || paused || reduceMotion || itemCount <= 1) return;

    const timer = setInterval(() => {
      next();
    }, autoPlayInterval);

    return () => clearInterval(timer);
  }, [autoPlay, autoPlayInterval, itemCount, next, paused, reduceMotion]);

  useEffect(() => {
    return () => {
      if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    };
  }, []);

  if (itemCount === 0) return null;

  const atStart = index === 0;
  const atEnd = index === itemCount - 1;

  return (
    <div
      className={`carousel ${className}`.trim()}
      role="region"
      aria-label={ariaLabel}
      aria-roledescription="carousel"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setPaused(false);
      }}
    >
      <div className="carousel-viewport">
        <motion.div
          className="carousel-track"
          animate={{ x: `-${index * 100}%` }}
          transition={{ type: "spring", stiffness: 380, damping: 36 }}
        >
          {children}
        </motion.div>
      </div>

      {itemCount > 1 && (
        <div className="carousel-controls">
          <button
            type="button"
            className="carousel-btn"
            onClick={handlePrev}
            disabled={!loop && atStart}
            aria-label="前のスライド"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>

          <div className="carousel-dots" role="tablist" aria-label="スライド選択">
            {Array.from({ length: itemCount }, (_, i) => (
              <button
                key={i}
                type="button"
                role="tab"
                className={`carousel-dot${i === index ? " carousel-dot-active" : ""}`}
                aria-selected={i === index}
                aria-label={`スライド ${i + 1}`}
                onClick={() => handleDot(i)}
              />
            ))}
          </div>

          <button
            type="button"
            className="carousel-btn"
            onClick={handleNext}
            disabled={!loop && atEnd}
            aria-label="次のスライド"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        </div>
      )}

      <p className="carousel-counter" aria-live="polite">
        <span className="sr-only">現在のスライド: </span>
        {index + 1} / {itemCount}
        {autoPlay && !reduceMotion && itemCount > 1 && (
          <span className="carousel-autoplay-hint" aria-hidden>
            {" "}· 自動再生
          </span>
        )}
      </p>
    </div>
  );
}
