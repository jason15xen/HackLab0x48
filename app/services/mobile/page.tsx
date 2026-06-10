import type { Metadata } from "next";
import Link from "next/link";
import { FadeUp, FadeIn, Stagger, StaggerChild } from "@/components/ui/motion";
import { PageBanner } from "@/components/ui/page-banner";
import { SectionShell } from "@/components/ui/section-shell";
import { mobileSectionBg, shellBg } from "@/lib/section-backgrounds";
import { CaseStudyCarousel } from "@/components/ui/case-study-carousel";
import { getCaseStudiesByService } from "@/lib/data";
import { serviceBreadcrumb } from "@/lib/site-content";
import { Breadcrumb } from "@/components/ui/breadcrumb";

export const metadata: Metadata = {
  title: "モバイルアプリ開発",
  description: "Android黎明期からFlutterまで。iOS・Android両対応のクロスプラットフォーム開発。",
};

const capabilities = [
  { title: "Flutter開発", description: "Dart / Flutterを使用したiOS・Android同時対応のクロスプラットフォーム開発。ネイティブ並みのパフォーマンスを実現。" },
  { title: "iOS / Android ネイティブ", description: "Swift / Kotlin を用いたネイティブ開発。プラットフォーム固有の機能や最高のパフォーマンスが必要な案件に対応。" },
  { title: "UI / UX 設計", description: "直感的で美しいUIの設計から実装まで。ユーザー体験を最優先に考えたプロダクト開発。" },
  { title: "API連携・バックエンド", description: "REST API、GraphQL、Firebase などとのシームレスな連携。必要に応じてバックエンドの設計・構築も対応。" },
  { title: "既存アプリの改修・移植", description: "古いネイティブアプリのFlutter移植、機能追加、パフォーマンス改善など。既存資産の活用を最大化。" },
  { title: "リリース・運用サポート", description: "App Store / Google Play へのリリース手続きから、リリース後の監視・改修まで継続的にサポート。" },
];

const techStack = [
  { name: "Flutter", desc: "Primary framework" },
  { name: "Dart", desc: "Language" },
  { name: "Swift", desc: "iOS native" },
  { name: "Kotlin", desc: "Android native" },
  { name: "Firebase", desc: "BaaS" },
  { name: "REST / GraphQL", desc: "API" },
];

const featuredCases = getCaseStudiesByService("mobile");

export default function Mobile() {
  return (
    <>
      <PageBanner banner="mobile" compact>
        <FadeIn>
          <Breadcrumb {...serviceBreadcrumb("モバイル開発")} />
        </FadeIn>
        <FadeUp delay={0.04}>
          <h1 className="banner-title font-bold mb-4" style={{ color: "var(--fg)" }}>モバイルアプリ開発</h1>
        </FadeUp>
        <FadeUp delay={0.09}>
          <p className="banner-lead mb-5" style={{ color: "var(--fg-muted)" }}>
            Android黎明期から培った15年以上の実績。現在はFlutterを主軸に、iOS・Android両プラットフォームに対応した高品質なアプリを開発します。
          </p>
        </FadeUp>
        <FadeUp delay={0.13}>
          <Link href="/contact" className="btn-primary inline-flex items-center gap-2 px-6 py-3 rounded-lg text-sm font-medium">
            相談する <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="9 18 15 12 9 6" /></svg>
          </Link>
        </FadeUp>
      </PageBanner>

      <SectionShell tone="indigo" pad={false} {...shellBg(mobileSectionBg.stats)}>
        <Stagger className="page-wrap py-10 grid grid-cols-1 sm:grid-cols-3 gap-6">
          {[
            { value: "15年以上", label: "モバイル開発経験" },
            { value: "iOS + Android", label: "対応プラットフォーム" },
            { value: "Flutter", label: "主要フレームワーク" },
          ].map((s) => (
            <StaggerChild key={s.label}>
              <div>
                <p className="font-bold font-display mb-1" style={{ fontSize: "clamp(1.2rem, 3vw, 2rem)", color: "var(--fg)" }}>{s.value}</p>
                <p className="text-sm" style={{ color: "var(--muted)" }}>{s.label}</p>
              </div>
            </StaggerChild>
          ))}
        </Stagger>
      </SectionShell>

      <SectionShell tone="teal" {...shellBg(mobileSectionBg.caps)}>
        <div className="page-wrap section-pad">
          <FadeUp><h2 className="text-2xl font-bold mb-10" style={{ color: "var(--fg)" }}>できること</h2></FadeUp>
          <Stagger className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {capabilities.map((cap) => (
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

      <SectionShell tone="glow" {...shellBg(mobileSectionBg.tech)}>
        <div className="page-wrap py-16">
          <FadeUp><h2 className="text-2xl font-bold mb-8" style={{ color: "var(--fg)" }}>使用技術</h2></FadeUp>
          <Stagger className="flex flex-wrap gap-3">
            {techStack.map((t) => (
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

      <SectionShell tone="white" {...shellBg(mobileSectionBg.caps)}>
        <div className="page-wrap section-pad">
          <FadeUp>
            <p className="text-label mb-3">開発実績</p>
            <h2 className="text-2xl font-bold mb-8" style={{ color: "var(--fg)" }}>開発実績</h2>
          </FadeUp>
          <FadeUp delay={0.06}>
            <CaseStudyCarousel studies={featuredCases} variant="spotlight" ariaLabel="モバイル開発の実績" />
          </FadeUp>
        </div>
      </SectionShell>

      <SectionShell tone="warm" className="text-center" {...shellBg(mobileSectionBg.cta)}>
        <div className="page-wrap py-12 sm:py-16">
          <FadeUp>
            <h2 className="text-2xl font-bold mb-4" style={{ color: "var(--fg)" }}>アプリ開発のご相談を</h2>
            <p className="text-sm mb-6" style={{ color: "var(--muted)" }}>まずはお気軽にご連絡ください。</p>
            <Link href="/contact" className="btn-primary inline-flex items-center gap-2 px-6 py-3 rounded-lg text-sm font-medium">
              お問い合わせ <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="9 18 15 12 9 6" /></svg>
            </Link>
          </FadeUp>
        </div>
      </SectionShell>
    </>
  );
}
