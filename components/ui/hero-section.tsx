import Image from "next/image";
import type { ReactNode } from "react";
import { images } from "@/lib/images";

interface HeroSectionProps {
  children: ReactNode;
}

export function HeroSection({ children }: HeroSectionProps) {
  return (
    <section className="hero-section section-bg-mesh">
      <div className="atmosphere-photo" aria-hidden>
        <Image
          src={images.hero.src}
          alt=""
          fill
          priority
          sizes="100vw"
          className="atmosphere-photo-img object-cover"
        />
      </div>
      <div className="page-wrap hero-pad relative z-[1]">
        <div className="hero-grid">
          <div className="hero-content">{children}</div>
        </div>
      </div>
    </section>
  );
}
