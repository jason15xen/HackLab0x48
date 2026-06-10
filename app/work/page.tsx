import type { Metadata } from "next";
import Link from "next/link";
import { FadeUp, Stagger, StaggerChild } from "@/components/ui/motion";
import { PageBanner } from "@/components/ui/page-banner";
import { SectionShell } from "@/components/ui/section-shell";
import { CaseStudyDetail } from "@/components/ui/case-study-detail";
import { shellBg, workSectionBg } from "@/lib/section-backgrounds";
import { caseStudyGroups, getCaseStudiesByService, workPage } from "@/lib/data";
import { images } from "@/lib/images";

export const metadata: Metadata = {
  title: "開発実績",
  description: "HackLabの開発実績。AI開発、モバイルアプリ、マインクラフトの代表事例。",
};

const heroStats = workPage.heroStats;

export default function Work() {
  return (
    <>
      <PageBanner banner="work" compact>
        <FadeUp delay={0.04}>
          <h1 className="banner-title font-bold mb-3" style={{ color: "var(--fg)" }}>
            開発実績
          </h1>
          <p className="banner-lead mb-4" style={{ color: "var(--fg-muted)" }}>
            {workPage.bannerLead}
          </p>
          <div className="banner-stat-row">
            {heroStats.map((s) => (
              <div key={s.label} className="banner-stat-pill">
                <strong>{s.value}</strong>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </FadeUp>
      </PageBanner>

      <SectionShell tone="white" {...shellBg(workSectionBg.cases)}>
        <div className="page-wrap py-12 md:py-14 flex flex-col gap-14 md:gap-16">
          {caseStudyGroups.map((group) => {
            const studies = getCaseStudiesByService(group.service);
            return (
              <section key={group.service} id={group.service} className="work-case-section">
                <FadeUp>
                  <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-8">
                    <div>
                      <p className="text-label mb-2">{group.label}</p>
                      <h2 className="text-2xl md:text-3xl font-bold" style={{ color: "var(--fg)" }}>
                        {group.label}の開発実績
                      </h2>
                    </div>
                    <Link href={group.href} className="link-accent text-sm font-medium">
                      {group.label}サービスを見る
                    </Link>
                  </div>
                </FadeUp>
                <Stagger className="flex flex-col gap-6 md:gap-8">
                  {studies.map((cs, i) => {
                    const csImage = images.caseStudies[cs.slug as keyof typeof images.caseStudies];
                    return (
                      <StaggerChild key={cs.slug}>
                        <CaseStudyDetail study={cs} index={i} image={csImage} />
                      </StaggerChild>
                    );
                  })}
                </Stagger>
              </section>
            );
          })}
        </div>
      </SectionShell>

      <SectionShell tone="glow" {...shellBg(workSectionBg.stats)}>
        <div className="page-wrap py-16 md:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <FadeUp>
              <h2 className="text-2xl md:text-3xl font-bold mb-4" style={{ color: "var(--fg)" }}>
                掲載以外にも、数百件の実績があります。
              </h2>
              <p className="text-sm mb-6" style={{ color: "var(--muted)", lineHeight: 1.8 }}>
                {workPage.footerBody}
              </p>
              <Link href="/contact" className="btn-primary inline-flex items-center gap-2 px-6 py-3 rounded-lg text-sm font-medium">
                実績について相談する
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </Link>
            </FadeUp>
            <Stagger className="grid grid-cols-2 gap-4">
              {workPage.footerStats.map((s) => (
                <StaggerChild key={s.label}>
                  <div className="p-5 rounded-xl glass-card">
                    <p className="font-bold font-display mb-1" style={{ fontSize: "clamp(1.2rem, 2.5vw, 1.8rem)", color: "var(--fg)" }}>
                      {s.value}
                    </p>
                    <p className="text-xs" style={{ color: "var(--muted)" }}>{s.label}</p>
                  </div>
                </StaggerChild>
              ))}
            </Stagger>
          </div>
        </div>
      </SectionShell>
    </>
  );
}
