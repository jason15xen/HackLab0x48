import Image from "next/image";
import type { ReactNode } from "react";
import { getBanner, type BannerKey } from "@/lib/images";

interface PageBannerProps {
  banner?: BannerKey;
  src?: string;
  label?: string;
  caption?: string;
  alt?: string;
  children: ReactNode;
  className?: string;
  /** Tighter padding; hides default image context chip (use with breadcrumb) */
  compact?: boolean;
  showContext?: boolean;
}

export function PageBanner({
  banner = "default",
  src,
  label,
  caption,
  alt,
  children,
  className = "",
  compact = false,
  showContext,
}: PageBannerProps) {
  const meta = getBanner(banner);
  const imageSrc = src ?? meta.src;
  const imageAlt = alt ?? meta.alt;
  const imageLabel = label ?? meta.label;
  const imageCaption = caption ?? meta.caption;
  const contextVisible = showContext ?? !compact;

  return (
    <section className={`banner-section ${compact ? "banner-section-compact" : ""} ${className}`.trim()}>
      <div className="atmosphere-photo" aria-hidden>
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          priority
          sizes="100vw"
          className="atmosphere-photo-img object-cover"
        />
      </div>
      <div className="page-wrap banner-pad relative z-[1]">
        <div className="banner-content-block">
          {contextVisible && (
            <div className="banner-context">
              <span className="banner-context-label">{imageLabel}</span>
              <span className="banner-context-caption">{imageCaption}</span>
            </div>
          )}
          {children}
        </div>
      </div>
    </section>
  );
}
