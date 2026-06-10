import type { Metadata } from "next";
import Link from "next/link";
import { FadeUp, FadeIn, Stagger, StaggerChild } from "@/components/ui/motion";
import { PageBanner } from "@/components/ui/page-banner";
import { SectionShell } from "@/components/ui/section-shell";
import { SectionImageStrip } from "@/components/ui/section-backdrop";
import { schoolSectionBg, shellBg } from "@/lib/section-backgrounds";
import { images } from "@/lib/images";
import { pageLabels } from "@/lib/site-content";

export const metadata: Metadata = {
  title: "スクール",
  description: "キッズプログラミングスクール 8x9（ハック）。マインクラフトを活用した独自カリキュラム。",
};

const curriculum = [
  { level: "レベル 1", title: "マイクラで遊ぼう", desc: "マインクラフトに慣れながら、コンピュータの基礎概念を楽しく学習。" },
  { level: "レベル 2", title: "コマンドブロック", desc: "コマンドブロックを使ってゲーム内のオブジェクトを操作。プログラミング的思考の入門。" },
  { level: "レベル 3", title: "Mod作成入門", desc: "実際にJavaを使ってMinecraft Modの作成に挑戦。本物のプログラミングを体験。" },
  { level: "レベル 4", title: "オリジナルゲーム制作", desc: "学んだ技術を活かして、自分だけのマインクラフトゲームを作り上げる集大成。" },
];

export default function School() {
  return (
    <>
      <PageBanner banner="education">
        <FadeIn>
          <p className="text-label mb-4">{pageLabels.school}</p>
        </FadeIn>
        <FadeUp delay={0.05}>
          <h1 className="banner-title font-bold mb-2" style={{ color: "var(--fg)" }}>8x9 ハック</h1>
          <p className="text-lg mb-4" style={{ color: "var(--fg-muted)" }}>キッズプログラミングスクール</p>
        </FadeUp>
        <FadeUp delay={0.1}>
          <p className="banner-lead mb-6" style={{ color: "var(--fg-muted)" }}>
            2016年に開校した子ども向けプログラミングスクール。マインクラフトを活用した独自のカリキュラムで、楽しみながらプログラミングの基礎から応用まで学べます。
          </p>
        </FadeUp>
        <FadeUp delay={0.14}>
          <a href="https://8x9.jp/" target="_blank" rel="noopener noreferrer" className="btn-primary inline-flex items-center gap-2 px-6 py-3 rounded-lg text-sm font-medium">
            8x9.jp を見る
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
              <polyline points="15 3 21 3 21 9" /><line x1="10" y1="14" x2="21" y2="3" />
            </svg>
          </a>
        </FadeUp>
      </PageBanner>

      <SectionShell tone="warm" pad={false} {...shellBg(schoolSectionBg.stats)}>
        <Stagger className="page-wrap py-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { value: "2016年", label: "開校" },
            { value: "マインクラフト", label: "主要教材" },
            { value: "小学生〜", label: "対象年齢" },
            { value: "株式会社ビヨンド", label: "共同運営" },
          ].map((s) => (
            <StaggerChild key={s.label}>
              <div>
                <p className="font-bold font-display mb-1" style={{ fontSize: "clamp(1rem, 2vw, 1.4rem)", color: "var(--fg)" }}>{s.value}</p>
                <p className="text-xs" style={{ color: "var(--muted)" }}>{s.label}</p>
              </div>
            </StaggerChild>
          ))}
        </Stagger>
      </SectionShell>

      <SectionShell tone="teal" {...shellBg(schoolSectionBg.why)}>
        <div className="page-wrap section-pad">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
            <FadeUp>
              <h2 className="text-2xl font-bold mb-4" style={{ color: "var(--fg)" }}>なぜマインクラフトで学ぶの？</h2>
              <p className="text-sm mb-4" style={{ color: "var(--muted)", lineHeight: 1.9 }}>
                マインクラフトは世界中の子どもたちに愛されているゲームです。「好きなゲームでプログラミングが学べる」という動機付けが、学習の継続性を大きく高めます。
              </p>
              <p className="text-sm mb-4" style={{ color: "var(--muted)", lineHeight: 1.9 }}>
                また、マインクラフトの世界はプログラミングの概念（座標、ループ、条件分岐）と密接に結びついており、抽象的な概念を視覚的・直感的に理解することができます。
              </p>
              <p className="text-sm" style={{ color: "var(--muted)", lineHeight: 1.9 }}>
                さらに上のレベルでは実際にJavaでMod開発を行うため、「本物のプログラミング」を自然な流れで習得できます。
              </p>
            </FadeUp>
            <Stagger className="flex flex-col gap-4">
              {[
                { title: "高い学習継続率", desc: "好きなゲームが教材だから、飽きずに続けられる" },
                { title: "即座のフィードバック", desc: "コードを書いてすぐゲームで結果が確認できる" },
                { title: "本物のプログラミング", desc: "最終的にはJavaで実際のModを開発する" },
                { title: "創造力の育成", desc: "自分だけのゲームを作る体験が創造力を刺激する" },
              ].map((item) => (
                <StaggerChild key={item.title}>
                  <div className="flex gap-4 p-5 rounded-xl glass-card">
                    <span style={{ color: "var(--accent)", fontSize: 10, marginTop: 4 }}>■</span>
                    <div>
                      <p className="font-semibold mb-1 text-sm" style={{ color: "var(--fg)" }}>{item.title}</p>
                      <p className="text-sm" style={{ color: "var(--muted)" }}>{item.desc}</p>
                    </div>
                  </div>
                </StaggerChild>
              ))}
            </Stagger>
          </div>
        </div>
      </SectionShell>

      <SectionImageStrip
        src={images.sections.kidsCoding.src}
        alt={images.sections.kidsCoding.alt}
        label="カリキュラム"
        caption="マインクラフト × プログラミング — 4段階の学習ステップ"
        tone="indigo"
        {...shellBg(schoolSectionBg.curriculum)}
      >
        <FadeUp>
          <h2 className="text-2xl font-bold mb-2" style={{ color: "var(--fg)" }}>カリキュラム概要</h2>
          <p className="text-sm mb-10" style={{ color: "var(--fg-muted)" }}>詳細は 8x9.jp でご確認ください。</p>
        </FadeUp>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {curriculum.map((c, i) => (
            <FadeUp key={c.level} delay={i * 0.07}>
              <div className="p-6 rounded-xl h-full glass-card">
                <span className="text-xs font-mono" style={{ color: "var(--accent)" }}>{c.level}</span>
                <h3 className="font-semibold mt-2 mb-3" style={{ color: "var(--fg)" }}>{c.title}</h3>
                <p className="text-sm" style={{ color: "var(--fg-muted)", lineHeight: 1.7 }}>{c.desc}</p>
              </div>
            </FadeUp>
          ))}
        </div>
      </SectionImageStrip>

      <SectionShell tone="white" {...shellBg(schoolSectionBg.partner)}>
        <div className="page-wrap py-12 sm:py-16">
          <FadeUp>
            <div className="p-8 rounded-xl glass-card">
              <div className="flex flex-col md:flex-row md:items-center gap-6">
                <div className="flex-1">
                  <p className="text-xs font-medium mb-2" style={{ color: "var(--muted)" }}>共同運営</p>
                  <h3 className="font-semibold mb-2" style={{ color: "var(--fg)" }}>株式会社ビヨンド との共同出資で運営</h3>
                  <p className="text-sm" style={{ color: "var(--muted)", lineHeight: 1.8 }}>
                    8x9スクールは、HackLabと株式会社ビヨンドの共同出資によって運営されています。両社のノウハウを活かし、質の高い教育プログラムを提供しています。
                  </p>
                </div>
                <a href="https://beyondjapan.com/" target="_blank" rel="noopener noreferrer" className="btn-outline inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm whitespace-nowrap">
                  株式会社ビヨンド →
                </a>
              </div>
            </div>
          </FadeUp>
        </div>
      </SectionShell>

      <SectionShell tone="warm" className="text-center" {...shellBg(schoolSectionBg.cta)}>
        <div className="page-wrap py-12 sm:py-16">
          <FadeUp>
            <h2 className="text-2xl font-bold mb-4" style={{ color: "var(--fg)" }}>入会・体験授業のお申し込みは</h2>
            <p className="text-sm mb-6" style={{ color: "var(--muted)" }}>スクールの詳細・体験申込はスクール公式サイトから。</p>
            <a href="https://8x9.jp/" target="_blank" rel="noopener noreferrer" className="btn-primary inline-flex items-center gap-2 px-8 py-4 rounded-lg text-base font-semibold">
              8x9.jp へ
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                <polyline points="15 3 21 3 21 9" /><line x1="10" y1="14" x2="21" y2="3" />
              </svg>
            </a>
            <p className="text-xs mt-4" style={{ color: "var(--muted)" }}>
              開発・法人向けのご相談は{" "}
              <Link href="/contact" className="underline" style={{ color: "var(--accent)" }}>こちら</Link>
            </p>
          </FadeUp>
        </div>
      </SectionShell>
    </>
  );
}
