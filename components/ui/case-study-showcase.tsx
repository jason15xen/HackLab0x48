"use client";

import { useState } from "react";
import Link from "next/link";
import { CaseStudyCarousel } from "@/components/ui/case-study-carousel";
import { caseStudyGroups, getCaseStudiesByService } from "@/lib/data";
import type { CaseStudyService } from "@/lib/case-studies";

export function CaseStudyShowcase() {
  const [activeService, setActiveService] = useState<CaseStudyService>("ai-development");
  const studies = getCaseStudiesByService(activeService);
  const activeGroup = caseStudyGroups.find((g) => g.service === activeService)!;

  return (
    <div className="case-study-showcase">
      <div className="case-study-showcase-tabs" role="tablist" aria-label="実績カテゴリ">
        {caseStudyGroups.map((group) => (
          <button
            key={group.service}
            type="button"
            role="tab"
            className={`case-study-showcase-tab${group.service === activeService ? " case-study-showcase-tab-active" : ""}`}
            aria-selected={group.service === activeService}
            onClick={() => setActiveService(group.service)}
          >
            {group.label}
            <span className="case-study-showcase-tab-count">
              {getCaseStudiesByService(group.service).length}
            </span>
          </button>
        ))}
      </div>

      <CaseStudyCarousel
        key={activeService}
        studies={studies}
        variant="compact"
        ariaLabel={`${activeGroup.label}の開発実績`}
      />

      <div className="case-study-showcase-footer">
        <Link href={`/work#${activeService}`} className="link-accent text-sm font-medium">
          {activeGroup.label}の実績をすべて見る
        </Link>
      </div>
    </div>
  );
}
