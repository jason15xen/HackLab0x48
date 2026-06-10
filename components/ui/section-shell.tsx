import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { sectionBgClass, type SectionTone } from "@/lib/section-tones";

interface SectionShellProps {
  tone?: SectionTone;
  id?: string;
  className?: string;
  pad?: boolean;
  bgImage?: string;
  bgAlt?: string;
  bgPosition?: string;
  children: ReactNode;
}

export function SectionShell({
  tone = "base",
  id,
  className = "",
  pad = true,
  bgImage,
  bgAlt = "",
  bgPosition = "center",
  children,
}: SectionShellProps) {
  const style = bgImage
    ? ({ "--section-bg-position": bgPosition } as CSSProperties)
    : undefined;

  return (
    <section
      id={id}
      style={style}
      className={`${sectionBgClass(tone)}${bgImage ? " section-has-image" : ""}${pad ? " section-pad" : ""}${className ? ` ${className}` : ""}`}
    >
      {bgImage && (
        <div className="section-photo-bg" aria-hidden>
          <Image
            src={bgImage}
            alt={bgAlt}
            fill
            sizes="100vw"
            className="object-cover section-photo-img"
            style={{ objectPosition: bgPosition }}
          />
          <div className={`section-photo-scrim section-photo-scrim-${tone}`} />
        </div>
      )}
      {children}
    </section>
  );
}
