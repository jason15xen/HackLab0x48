import type { Metadata } from "next";
import Link from "next/link";
import { FadeUp, FadeIn, Stagger, StaggerChild } from "@/components/ui/motion";
import { PageBanner } from "@/components/ui/page-banner";
import { TechStackGrid } from "@/components/ui/tech-stack-grid";
import { SectionShell } from "@/components/ui/section-shell";
import { servicesSectionBg, shellBg } from "@/lib/section-backgrounds";
import { services, aiDev, company, aiApproach } from "@/lib/data";
import { pageLabels } from "@/lib/site-content";

export const metadata: Metadata = {
  title: "サービス",
  description: "AI開発、モバイルアプリ開発、マインクラフト開発。HackLabのサービス一覧。",
};

export default function Services() {
  return (
    <>
      <PageBanner banner="default">
        <FadeIn>
          <p className="text-label mb-4">{pageLabels.services}</p>
        </FadeIn>
        <FadeUp delay={0.05}>
          <h1 className="banner-title font-bold mb-4" style={{ color: "var(--fg)" }}>提供サービス</h1>
        </FadeUp>
        <FadeUp delay={0.1}>
          <p className="banner-lead" style={{ color: "var(--fg-muted)" }}>
            {company.nameJP}は2010年からソフトウェア開発を続けてきた会社です。
            現在は{company.focus}を中核に、LLM・RAG・エージェントなど
            多領域のAIプロダクトと、モバイル・教育コンテンツまで幅広く対応しています。
          </p>
        </FadeUp>
      </PageBanner>

      <SectionShell tone="white" pad={false} {...shellBg(servicesSectionBg.list)}>
        <Stagger className="page-wrap py-12 sm:py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {services.map((svc, i) => {
            const isPrimary = "primary" in svc && svc.primary;
            return (
              <StaggerChild key={svc.slug}>
                <Link
                  href={`/services/${svc.slug}`}
                  className="card-interactive group flex flex-col rounded-xl p-7 h-full glass-card"
                  style={{
                    border: isPrimary ? "1px solid var(--border-bright)" : "1px solid var(--border)",
                  }}
                >
                  <div className="flex items-center gap-2 mb-6">
                    <span className="text-xs font-mono px-2 py-1 rounded" style={{ background: "var(--surface-muted)", color: "var(--muted)" }}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {isPrimary && (
                      <span className="text-xs font-medium px-2 py-0.5 rounded" style={{ background: "var(--accent-soft)", color: "var(--accent)" }}>
                        主力
                      </span>
                    )}
                    <svg className="group-arrow ml-auto shrink-0" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ color: "var(--muted)" }}>
                      <polyline points="9 18 15 12 9 6" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <h2 className="text-xl font-bold mb-3" style={{ color: "var(--fg)" }}>{svc.titleJP}</h2>
                    <p className="text-sm mb-5" style={{ color: "var(--muted)", lineHeight: 1.8 }}>{svc.description}</p>
                  </div>
                  <div className="pt-5" style={{ borderTop: "1px solid var(--border)" }}>
                    {svc.stats.map((s) => (
                      <div key={s.label} className="flex justify-between py-2">
                        <p className="text-xs" style={{ color: "var(--muted)" }}>{s.label}</p>
                        <p className="text-xs font-semibold font-display" style={{ color: "var(--fg)" }}>{s.value}</p>
                      </div>
                    ))}
                  </div>
                </Link>
              </StaggerChild>
            );
          })}
        </Stagger>
      </SectionShell>

      <SectionShell tone="teal" {...shellBg(servicesSectionBg.approach)}>
        <div className="page-wrap section-pad">
          <FadeUp>
            <h2 className="text-2xl font-bold mb-2" style={{ color: "var(--fg)" }}>{aiApproach.headline}</h2>
            <p className="text-sm mb-10 max-w-2xl" style={{ color: "var(--muted)", lineHeight: 1.8 }}>{aiApproach.summary}</p>
          </FadeUp>
          <div className="grid-equal grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
            {aiApproach.pillars.map((pillar, i) => (
              <FadeUp key={pillar.title} delay={i * 0.06} className="h-full">
                <div className="p-5 rounded-xl uniform-card glass-card">
                  <h3 className="font-semibold mb-2 text-sm" style={{ color: "var(--fg)" }}>{pillar.title}</h3>
                  <p className="text-xs" style={{ color: "var(--muted)", lineHeight: 1.7 }}>{pillar.description}</p>
                </div>
              </FadeUp>
            ))}
          </div>
          <FadeUp>
            <h3 className="text-lg font-bold mb-6" style={{ color: "var(--fg)" }}>技術スタック</h3>
          </FadeUp>
          <TechStackGrid />
        </div>
      </SectionShell>

      <SectionShell tone="indigo" {...shellBg(servicesSectionBg.process)}>
        <div className="page-wrap section-pad">
          <FadeUp>
            <h2 className="text-2xl font-bold mb-2" style={{ color: "var(--fg)" }}>導入の流れ</h2>
            <p className="text-sm mb-10" style={{ color: "var(--muted)" }}>PoCから本番運用まで。①②は無料です。</p>
          </FadeUp>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {aiDev.process.map((step, i) => (
              <FadeUp key={step.step} delay={i * 0.07}>
                <div className="p-6 rounded-xl h-full glass-card">
                  <div className="w-9 h-9 rounded-lg flex items-center justify-center text-sm font-bold text-white mb-4 font-display" style={{ background: "var(--accent)" }}>
                    {step.step}
                  </div>
                  <h3 className="font-semibold mb-2" style={{ color: "var(--fg)" }}>{step.title}</h3>
                  <p className="text-sm" style={{ color: "var(--muted)", lineHeight: 1.7 }}>{step.description}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </SectionShell>

      <SectionShell tone="warm" className="text-center" {...shellBg(servicesSectionBg.cta)}>
        <div className="page-wrap section-pad">
          <FadeUp>
            <h2 className="text-2xl font-bold mb-4" style={{ color: "var(--fg)" }}>まずは無料でご相談ください</h2>
            <p className="text-sm mb-6" style={{ color: "var(--muted)" }}>どのサービスが適しているか分からない場合も、お気軽にご相談ください。</p>
            <Link href="/contact" className="btn-primary inline-flex items-center gap-2 px-6 py-3 rounded-lg text-sm font-medium">
              無料相談する
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </Link>
          </FadeUp>
        </div>
      </SectionShell>
    </>
  );
}
