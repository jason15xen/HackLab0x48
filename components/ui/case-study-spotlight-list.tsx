import { CaseStudySpotlight } from "@/components/ui/case-study-spotlight";
import { Stagger, StaggerChild } from "@/components/ui/motion";
import type { CaseStudy } from "@/lib/case-studies";

export function CaseStudySpotlightList({ studies }: { studies: CaseStudy[] }) {
  return (
    <Stagger className="flex flex-col gap-6 md:gap-8">
      {studies.map((study) => (
        <StaggerChild key={study.slug}>
          <CaseStudySpotlight study={study} />
        </StaggerChild>
      ))}
    </Stagger>
  );
}
