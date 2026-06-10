import Image from "next/image";
import type { ReactNode } from "react";

interface ProfileCardProps {
  nameJP: string;
  nameEN: string;
  title: string;
  photoSrc: string;
  photoAlt: string;
  children: ReactNode;
  /** Larger portrait layout for CEO / featured profiles */
  featured?: boolean;
}

export function ProfileCard({
  nameJP,
  nameEN,
  title,
  photoSrc,
  photoAlt,
  children,
  featured = false,
}: ProfileCardProps) {
  return (
    <article className={`profile-card uniform-card glass-card${featured ? " profile-card-featured" : ""}`}>
      <div className="profile-card-inner">
        <div className={`profile-card-avatar${featured ? " profile-card-avatar-featured" : ""}`}>
          <Image
            src={photoSrc}
            alt={photoAlt}
            fill
            priority={featured}
            quality={100}
            unoptimized={featured}
            sizes={featured ? "240px" : "(max-width: 640px) 88px, 112px"}
            className={featured ? "profile-card-photo-featured" : "object-cover object-top"}
          />
        </div>
        <div className="profile-card-content">
          <div className="profile-card-header">
            <h3 className="font-bold text-base" style={{ color: "var(--fg)" }}>{nameJP}</h3>
            <p className="text-xs text-body mt-0.5">{nameEN}</p>
            <p className="text-xs font-semibold mt-1" style={{ color: "var(--accent)" }}>{title}</p>
          </div>
          <div className="profile-card-body text-sm text-body">{children}</div>
        </div>
      </div>
    </article>
  );
}
