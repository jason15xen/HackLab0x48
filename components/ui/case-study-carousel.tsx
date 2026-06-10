"use client";

import { useState } from "react";
import { Carousel } from "@/components/ui/carousel";
import { CaseStudyCard } from "@/components/ui/case-study-card";
import { CaseStudySpotlight } from "@/components/ui/case-study-spotlight";
import type { CaseStudy } from "@/lib/case-studies";

type CaseStudyCarouselProps = {
  studies: CaseStudy[];
  variant?: "compact" | "spotlight";
  ariaLabel?: string;
  index?: number;
  onIndexChange?: (index: number) => void;
  autoPlay?: boolean;
  autoPlayInterval?: number;
};

export function CaseStudyCarousel({
  studies,
  variant = "spotlight",
  ariaLabel = "開発実績カルーセル",
  index: controlledIndex,
  onIndexChange,
  autoPlay = true,
  autoPlayInterval,
}: CaseStudyCarouselProps) {
  const [internalIndex, setInternalIndex] = useState(0);
  const index = controlledIndex ?? internalIndex;

  const handleIndexChange = (next: number) => {
    if (controlledIndex === undefined) setInternalIndex(next);
    onIndexChange?.(next);
  };

  return (
    <Carousel
      itemCount={studies.length}
      ariaLabel={ariaLabel}
      className={variant === "compact" ? "carousel-compact" : "carousel-spotlight"}
      {...(controlledIndex !== undefined ? { index: controlledIndex } : {})}
      defaultIndex={internalIndex}
      onIndexChange={handleIndexChange}
      autoPlay={autoPlay}
      autoPlayInterval={autoPlayInterval}
    >
      {studies.map((study) => (
        <div key={study.slug} className="carousel-slide">
          {variant === "compact" ? (
            <CaseStudyCard study={study} />
          ) : (
            <CaseStudySpotlight study={study} />
          )}
        </div>
      ))}
    </Carousel>
  );
}
