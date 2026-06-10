import Image from "next/image";
import Link from "next/link";
import type { CaseStudy } from "@/lib/case-studies";
import { getCaseStudyImage } from "@/lib/images";

export function CaseStudyCard({ study }: { study: CaseStudy }) {
  const csImage = getCaseStudyImage(study.slug);

  return (
    <Link href={`/work#${study.slug}`} className="case-card-compact group h-full">
      <div className="case-card-media">
        <Image
          src={csImage.src}
          alt={csImage.alt}
          fill
          priority
          sizes="(max-width: 640px) 100vw, 420px"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          style={csImage.objectPosition ? { objectPosition: csImage.objectPosition } : undefined}
        />
      </div>
      <div className="case-card-body">
        <div className="case-card-meta">
          <span className="badge badge-indigo">{study.category}</span>
          <span className="badge badge-green">{study.highlight}</span>
        </div>
        <h3 className="case-card-title">{study.title}</h3>
        <p className="case-card-summary">{study.summary}</p>
        <p className="text-xs mt-1" style={{ color: "var(--fg-subtle)" }}>{study.period}</p>
      </div>
    </Link>
  );
}
