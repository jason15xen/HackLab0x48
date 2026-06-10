import Image from "next/image";
import Link from "next/link";
import type { CaseStudy } from "@/lib/case-studies";
import { getCaseStudyImage } from "@/lib/images";

export function CaseStudySpotlight({ study }: { study: CaseStudy }) {
  const image = getCaseStudyImage(study.slug);

  return (
    <div className="case-study-spotlight">
      <div className="case-study-spotlight-media">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 520px"
          className="object-cover"
          style={image.objectPosition ? { objectPosition: image.objectPosition } : undefined}
        />
        <span className="case-study-spotlight-badge">{study.highlight}</span>
      </div>

      <div className="case-study-spotlight-body">
        <div className="flex flex-wrap items-center gap-2 mb-3">
          <span className="badge badge-indigo">{study.category}</span>
          <span className="text-xs" style={{ color: "var(--muted)" }}>{study.period}</span>
        </div>

        <h2 className="text-xl md:text-2xl font-bold mb-3" style={{ color: "var(--fg)" }}>
          {study.title}
        </h2>

        <p className="text-sm mb-4" style={{ color: "var(--fg-muted)", lineHeight: 1.85 }}>
          {study.summary}
        </p>

        <div className="flex flex-wrap gap-2 mb-5">
          {study.tech.slice(0, 5).map((t) => (
            <span key={t} className="case-study-detail-tag">
              {t}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap gap-4 items-center">
          <Link href={`/work#${study.slug}`} className="link-accent text-sm font-medium inline-flex items-center gap-1">
            事例の詳細を見る
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </Link>
          {study.link && (
            <a
              href={study.link}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium inline-flex items-center gap-1"
              style={{ color: "var(--muted)" }}
            >
              公開サイト
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                <polyline points="15 3 21 3 21 9" />
                <line x1="10" y1="14" x2="21" y2="3" />
              </svg>
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
