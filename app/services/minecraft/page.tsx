import type { Metadata } from "next";
import Link from "next/link";
import { FadeUp, FadeIn, Stagger, StaggerChild } from "@/components/ui/motion";
import { PageBanner } from "@/components/ui/page-banner";
import { SectionShell } from "@/components/ui/section-shell";
import { minecraftSectionBg, shellBg } from "@/lib/section-backgrounds";
import { CaseStudyCarousel } from "@/components/ui/case-study-carousel";
import { getCaseStudiesByService } from "@/lib/data";
import { serviceBreadcrumb } from "@/lib/site-content";
import { Breadcrumb } from "@/components/ui/breadcrumb";

export const metadata: Metadata = {
  title: "マインクラフト開発",
  description: "Mod・プラグイン開発、教育カリキュラム開発。教育とエンターテインメントを融合したマインクラフト開発。",
};

const deliverables = [
  { title: "Mod 開発", description: "Minecraft Java Edition 向けのカスタムMod開発。ゲームプレイの拡張、新アイテム・ブロック・メカニクスの追加など。" },
  { title: "プラグイン開発", description: "Bukkit / Spigot / Paper ベースのサーバープラグイン開発。マルチプレイヤー環境での独自ゲームモードや管理機能を実装。" },
  { title: "教育カリキュラム開発", description: "プログラミング学習を目的としたマインクラフトカリキュラムの設計・開発。8x9スクールでの実績をベースに構築。" },
  { title: "ワールド・マップ制作", description: "教育目的・エンターテインメント目的のカスタムワールド制作。アドベンチャーマップ、脱出ゲームなど。" },
  { title: "教育機関向けセットアップ", description: "学校・塾・学童向けのMinecraftサーバー構築、アカウント管理、安全な学習環境の整備。" },
  { title: "コンテンツ企画", description: "マインクラフトを活用したイベント・ワークショップの企画・運営サポート。" },
];

const whoFor = [
  { title: "学校・教育機関", desc: "プログラミング教育の教材・カリキュラムとして活用したい学校・塾" },
  { title: "EdTech企業", desc: "マインクラフトを活用した教育サービスを開発したい企業" },
  { title: "ゲームスタジオ", desc: "カスタムMod・プラグインで独自体験を構築したいゲーム会社" },
  { title: "自治体・NPO", desc: "子ども向けプログラミング体験イベントを企画している団体" },
];

const featuredCases = getCaseStudiesByService("minecraft");

export default function Minecraft() {
  return (
    <>
      <PageBanner banner="minecraft" compact>
        <FadeIn>
          <Breadcrumb {...serviceBreadcrumb("マインクラフト開発")} />
        </FadeIn>
        <FadeUp delay={0.04}>
          <h1 className="banner-title font-bold mb-4" style={{ color: "var(--fg)" }}>マインクラフト開発</h1>
        </FadeUp>
        <FadeUp delay={0.09}>
          <p className="banner-lead mb-5" style={{ color: "var(--fg-muted)" }}>
            2016年のスクール開校以来積み上げてきた教育×エンターテインメントのノウハウ。Mod・プラグイン開発から教育カリキュラムまで、マインクラフトを使ったあらゆる開発に対応します。
          </p>
        </FadeUp>
        <FadeUp delay={0.13}>
          <div className="flex flex-wrap gap-3">
            <Link href="/contact" className="btn-primary inline-flex items-center gap-2 px-6 py-3 rounded-lg text-sm font-medium">
              相談する <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="9 18 15 12 9 6" /></svg>
            </Link>
            <Link href="/school" className="btn-outline inline-flex items-center gap-2 px-6 py-3 rounded-lg text-sm font-medium">スクールを見る</Link>
          </div>
        </FadeUp>
      </PageBanner>

      <SectionShell tone="warm" {...shellBg(minecraftSectionBg.intro)}>
        <div className="page-wrap py-14">
          <FadeUp>
            <p className="text-sm max-w-2xl glass-card p-6" style={{ color: "var(--fg-muted)", lineHeight: 1.9 }}>
              「マインクラフトを使った教育」は多くの企業が謳いますが、実際に2016年から継続的にスクールを運営し、独自カリキュラムを開発・改善してきた企業は多くありません。私たちはその実績を持っています。
            </p>
            <p className="text-xs mt-3" style={{ color: "var(--muted)" }}>——  株式会社ビヨンドとの共同出資で運営するキッズプログラミングスクール 8x9（ハック）より</p>
          </FadeUp>
        </div>
      </SectionShell>

      <SectionShell tone="teal" {...shellBg(minecraftSectionBg.deliverables)}>
        <div className="page-wrap section-pad">
          <FadeUp><h2 className="text-2xl font-bold mb-10" style={{ color: "var(--fg)" }}>提供内容</h2></FadeUp>
          <Stagger className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {deliverables.map((d) => (
              <StaggerChild key={d.title}>
                <div className="p-6 rounded-xl glass-card">
                  <h3 className="font-semibold mb-2" style={{ color: "var(--fg)" }}>{d.title}</h3>
                  <p className="text-sm" style={{ color: "var(--muted)", lineHeight: 1.8 }}>{d.description}</p>
                </div>
              </StaggerChild>
            ))}
          </Stagger>
        </div>
      </SectionShell>

      <SectionShell tone="indigo" {...shellBg(minecraftSectionBg.whoFor)}>
        <div className="page-wrap py-16">
          <FadeUp><h2 className="text-2xl font-bold mb-8" style={{ color: "var(--fg)" }}>こんな方に</h2></FadeUp>
          <Stagger className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {whoFor.map((w) => (
              <StaggerChild key={w.title}>
                <div className="flex gap-4 p-5 rounded-xl glass-card">
                  <div className="w-2 h-2 rounded-full mt-2 shrink-0" style={{ background: "var(--accent)" }} />
                  <div>
                    <h3 className="font-semibold mb-1" style={{ color: "var(--fg)" }}>{w.title}</h3>
                    <p className="text-sm" style={{ color: "var(--muted)", lineHeight: 1.7 }}>{w.desc}</p>
                  </div>
                </div>
              </StaggerChild>
            ))}
          </Stagger>
        </div>
      </SectionShell>

      <SectionShell tone="white" {...shellBg(minecraftSectionBg.deliverables)}>
        <div className="page-wrap section-pad">
          <FadeUp>
            <p className="text-label mb-3">開発実績</p>
            <h2 className="text-2xl font-bold mb-8" style={{ color: "var(--fg)" }}>開発実績</h2>
          </FadeUp>
          <FadeUp delay={0.06}>
            <CaseStudyCarousel studies={featuredCases} variant="spotlight" ariaLabel="マインクラフト開発の実績" />
          </FadeUp>
        </div>
      </SectionShell>

      <SectionShell tone="glow" className="text-center" {...shellBg(minecraftSectionBg.cta)}>
        <div className="page-wrap py-12 sm:py-16">
          <FadeUp>
            <h2 className="text-2xl font-bold mb-4" style={{ color: "var(--fg)" }}>マインクラフト開発のご相談を</h2>
            <p className="text-sm mb-6" style={{ color: "var(--muted)" }}>教育・エンタメ問わずお気軽に。</p>
            <Link href="/contact" className="btn-primary inline-flex items-center gap-2 px-6 py-3 rounded-lg text-sm font-medium">
              お問い合わせ <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="9 18 15 12 9 6" /></svg>
            </Link>
          </FadeUp>
        </div>
      </SectionShell>
    </>
  );
}
