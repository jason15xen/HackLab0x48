import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { sectionBgClass, type SectionTone } from "@/lib/section-tones";

function SectionPhotoBg({ src, alt, tone, position }: { src: string; alt: string; tone: SectionTone; position: string }) {
  return (
    <div className="section-photo-bg" aria-hidden>
      <Image src={src} alt={alt} fill sizes="100vw" className="object-cover section-photo-img" style={{ objectPosition: position }} />
      <div className={`section-photo-scrim section-photo-scrim-${tone}`} />
    </div>
  );
}

function DissolveVisual({
  src,
  alt,
  sizes,
  wide = false,
  badge,
}: {
  src: string;
  alt: string;
  sizes: string;
  wide?: boolean;
  badge?: ReactNode;
}) {
  return (
    <div className={`inline-photo-dissolve ${wide ? "inline-photo-dissolve-wide" : ""}`}>
      <div className="inline-photo-dissolve-layer">
        <Image src={src} alt={alt} fill sizes={sizes} className="inline-photo-dissolve-img object-cover" />
      </div>
      {badge}
    </div>
  );
}

interface SectionImageStripProps {
  src: string;
  alt: string;
  label?: string;
  caption?: string;
  children: ReactNode;
  tone?: SectionTone;
  bgImage?: string;
  bgAlt?: string;
  bgPosition?: string;
}

export function SectionImageStrip({
  src,
  alt,
  label,
  caption,
  children,
  tone = "warm",
  bgImage,
  bgAlt = "",
  bgPosition = "center",
}: SectionImageStripProps) {
  const photoSrc = bgImage ?? src;
  const style = { "--section-bg-position": bgPosition } as CSSProperties;

  return (
    <section style={style} className={`section-backdrop ${sectionBgClass(tone)} section-has-image`}>
      <SectionPhotoBg src={photoSrc} alt={bgAlt || alt} tone={tone} position={bgPosition} />
      <div className="page-wrap section-pad">
        <div className="section-strip-grid">
          <div className="section-strip-content">
            {(label || caption) && (
              <div className="banner-context mb-8 max-w-fit">
                {label && <span className="banner-context-label">{label}</span>}
                {caption && <span className="banner-context-caption">{caption}</span>}
              </div>
            )}
            {children}
          </div>
          <div className="section-strip-visual">
            <DissolveVisual src={src} alt={alt} sizes="(max-width: 1024px) 100vw, 480px" wide />
          </div>
        </div>
      </div>
    </section>
  );
}
