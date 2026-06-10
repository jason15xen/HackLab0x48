import Image from "next/image";
import Link from "next/link";
import type { CaseStudy } from "@/lib/case-studies";

interface CaseStudyDetailProps {
  study: CaseStudy;
  index: number;
  image: { src: string; alt: string; objectPosition?: string };
}

export function CaseStudyDetail({ study, index, image }: CaseStudyDetailProps) {
  return (
    <article id={study.slug} className="case-study-detail">
      <div className="case-study-detail-media">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes="(max-width: 1024px) 100vw, 380px"
          className="object-cover"
          style={image.objectPosition ? { objectPosition: image.objectPosition } : undefined}
        />
        <span className="case-study-detail-saving">{study.highlight}</span>
      </div>

      <div className="case-study-detail-body">
        <div className="case-study-detail-head">
          <span className="badge badge-indigo">{study.category}</span>
          <span className="case-study-detail-index">
            事例 {String(index + 1).padStart(2, "0")}
          </span>
        </div>

        <h2 className="case-study-detail-title">{study.title}</h2>

        <p className="case-study-detail-summary">{study.summary}</p>

        <div className="case-study-detail-metrics">
          <div className="case-study-detail-metric">
            <span className="case-study-detail-metric-label">開発期間</span>
            <span className="case-study-detail-metric-value">{study.period}</span>
          </div>
          {study.link && (
            <>
              <svg
                className="case-study-detail-arrow"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                aria-hidden
              >
                <polyline points="9 18 15 12 9 6" />
              </svg>
              <div className="case-study-detail-metric">
                <span className="case-study-detail-metric-label">公開サイト</span>
                <a
                  href={study.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="case-study-detail-metric-value case-study-detail-metric-accent link-accent"
                >
                  {new URL(study.link).hostname}
                </a>
              </div>
            </>
          )}
        </div>

        <div className="case-study-detail-grid">
          <div className="case-study-detail-cell">
            <p className="case-study-detail-label">背景・課題</p>
            <p className="case-study-detail-text">{study.challenge}</p>
          </div>
          <div className="case-study-detail-cell">
            <p className="case-study-detail-label">アプローチ・実装</p>
            <p className="case-study-detail-text">{study.solution}</p>
          </div>
          <div className="case-study-detail-cell">
            <p className="case-study-detail-label">成果・インパクト</p>
            <p className="case-study-detail-text">{study.outcome}</p>
          </div>
        </div>

        {study.features.length > 0 && (
          <div className="case-study-detail-features">
            <p className="case-study-detail-label">主な機能・対応範囲</p>
            <ul className="case-study-detail-feature-list">
              {study.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </div>
        )}

        <div className="case-study-detail-footer">
          <div className="case-study-detail-tech">
            {study.tech.map((t) => (
              <span key={t} className="case-study-detail-tag">
                {t}
              </span>
            ))}
          </div>
          <Link href="/contact" className="link-accent case-study-detail-link">
            同様の開発を相談する
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </Link>
        </div>
      </div>
    </article>
  );
}
