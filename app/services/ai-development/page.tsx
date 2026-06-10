import type { Metadata } from "next";
import Link from "next/link";
import { FadeUp, FadeIn, Stagger, StaggerChild } from "@/components/ui/motion";
import { PageBanner } from "@/components/ui/page-banner";
import { SectionShell } from "@/components/ui/section-shell";
import { aiDevSectionBg, shellBg } from "@/lib/section-backgrounds";
import { CaseStudyCarousel } from "@/components/ui/case-study-carousel";
import { aiDev, getCaseStudiesByService } from "@/lib/data";
import { serviceBreadcrumb } from "@/lib/site-content";
import { Breadcrumb } from "@/components/ui/breadcrumb";

export const metadata: Metadata = {
  title: "AI開発",
  description: "LLM・RAG・エージェント・業務自動化。生成AIを活用したプロダクト開発。PoCから本番運用まで。",
};

const featuredCases = getCaseStudiesByService("ai-development");

export default function AiDevelopment() {
  return (
    <>
      <PageBanner banner="ai" compact>
        <FadeIn>
          <Breadcrumb {...serviceBreadcrumb("AI開発")} />
        </FadeIn>
        <FadeUp delay={0.04}>
          <h1 className="banner-title font-bold mb-4" style={{ color: "var(--fg)" }}>
            AI開発
          </h1>
        </FadeUp>
        <FadeUp delay={0.09}>
          <p className="banner-lead mb-5" style={{ color: "var(--fg-muted)" }}>
            {aiDev.bannerLead}
          </p>
        </FadeUp>
        <FadeUp delay={0.13}>
          <Link href="/contact" className="btn-primary inline-flex items-center gap-2 px-6 py-3 rounded-lg text-sm font-medium">
            相談する <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="9 18 15 12 9 6" /></svg>
          </Link>
        </FadeUp>
      </PageBanner>

      <SectionShell tone="indigo" pad={false} {...shellBg(aiDevSectionBg.stats)}>
        <Stagger className="page-wrap py-10 grid grid-cols-1 sm:grid-cols-3 gap-6">
          {aiDev.stats.map((s) => (
            <StaggerChild key={s.label}>
              <div>
                <p className="font-bold font-display mb-1" style={{ fontSize: "clamp(1.2rem, 3vw, 2rem)", color: "var(--fg)" }}>{s.value}</p>
                <p className="text-sm" style={{ color: "var(--muted)" }}>{s.label}</p>
              </div>
            </StaggerChild>
          ))}
        </Stagger>
      </SectionShell>

      <SectionShell tone="teal" {...shellBg(aiDevSectionBg.caps)}>
        <div className="page-wrap section-pad">
          <FadeUp><h2 className="text-2xl font-bold mb-10" style={{ color: "var(--fg)" }}>開発領域</h2></FadeUp>
          <Stagger className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {aiDev.capabilities.map((cap) => (
              <StaggerChild key={cap.title}>
                <div className="p-6 rounded-xl glass-card">
                  <h3 className="font-semibold mb-2" style={{ color: "var(--fg)" }}>{cap.title}</h3>
                  <p className="text-sm" style={{ color: "var(--muted)", lineHeight: 1.8 }}>{cap.description}</p>
                </div>
              </StaggerChild>
            ))}
          </Stagger>
        </div>
      </SectionShell>

      <SectionShell tone="glow" {...shellBg(aiDevSectionBg.tech)}>
        <div className="page-wrap py-16">
          <FadeUp><h2 className="text-2xl font-bold mb-8" style={{ color: "var(--fg)" }}>使用技術</h2></FadeUp>
          <Stagger className="flex flex-wrap gap-3">
            {aiDev.techStack.map((t) => (
              <StaggerChild key={t.name}>
                <div className="px-4 py-3 rounded-lg glass-card">
                  <p className="text-sm font-semibold" style={{ color: "var(--fg)" }}>{t.name}</p>
                  <p className="text-xs" style={{ color: "var(--muted)" }}>{t.desc}</p>
                </div>
              </StaggerChild>
            ))}
          </Stagger>
        </div>
      </SectionShell>

      <SectionShell tone="white" {...shellBg(aiDevSectionBg.caps)}>
        <div className="page-wrap section-pad">
          <FadeUp>
            <p className="text-label mb-3">開発実績</p>
            <h2 className="text-2xl font-bold mb-8" style={{ color: "var(--fg)" }}>開発実績</h2>
          </FadeUp>
          <FadeUp delay={0.06}>
            <CaseStudyCarousel studies={featuredCases} variant="spotlight" ariaLabel="AI開発の実績" />
          </FadeUp>
        </div>
      </SectionShell>

      <SectionShell tone="warm" className="text-center" {...shellBg(aiDevSectionBg.cta)}>
        <div className="page-wrap py-12 sm:py-16">
          <FadeUp>
            <h2 className="text-2xl font-bold mb-4" style={{ color: "var(--fg)" }}>{aiDev.cta.headline}</h2>
            <p className="text-sm mb-6" style={{ color: "var(--muted)" }}>{aiDev.cta.body}</p>
            <Link href="/contact" className="btn-primary inline-flex items-center gap-2 px-6 py-3 rounded-lg text-sm font-medium">
              お問い合わせ <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="9 18 15 12 9 6" /></svg>
            </Link>
          </FadeUp>
        </div>
      </SectionShell>
    </>
  );
}
