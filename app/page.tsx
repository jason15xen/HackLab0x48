import Link from "next/link";
import { FadeUp, Stagger, StaggerChild, CountUp } from "@/components/ui/motion";
import { HeroSection } from "@/components/ui/hero-section";
import { SectionShell } from "@/components/ui/section-shell";
import { SectionHeader } from "@/components/ui/section-header";
import { ImageTileGrid } from "@/components/ui/image-tile";
import { ProcessRail } from "@/components/ui/process-rail";
import Image from "next/image";
import { caseStudyGroups, getCaseStudiesByService, stats, homepage } from "@/lib/data";
import { images } from "@/lib/images";
import { homeSectionBg, shellBg } from "@/lib/section-backgrounds";
import { capabilityTiles, ctaTiles } from "@/lib/tiles";

export default function Home() {
  return (
    <>
      <HeroSection>
        <FadeUp delay={0.05}>
          <p className="text-label mb-5">{homepage.hero.label}</p>
          <h1 className="font-display font-bold leading-[1.05] mb-5" style={{ fontSize: "clamp(2.75rem, 8vw, 6rem)" }}>
            <span className="gradient-text">{homepage.hero.title}</span>
          </h1>
        </FadeUp>
        <FadeUp delay={0.1}>
          <p className="text-lg md:text-xl lg:text-2xl max-w-lg" style={{ color: "var(--fg-muted)" }}>
            {homepage.hero.subtitle}
          </p>
        </FadeUp>
      </HeroSection>

      <SectionShell tone="indigo" pad={false} {...shellBg(homeSectionBg.stats)}>
        <Stagger className="stats-bar">
          {stats.map((stat) => (
            <StaggerChild key={stat.labelJP}>
              <div className="stats-bar-item">
                <span className="stats-bar-value stat-value-indigo">
                  <CountUp value={stat.value} />
                </span>
                <span className="stats-bar-label">{stat.labelJP}</span>
              </div>
            </StaggerChild>
          ))}
        </Stagger>
      </SectionShell>

      <SectionShell tone="teal" {...shellBg(homeSectionBg.capabilities)}>
        <div className="page-wrap section-pad">
          <FadeUp>
            <SectionHeader label="サービス" title="作れる" titleAccent="もの" href="/services" linkText="一覧を見る" />
            <p className="section-hint">AI · モバイル · マインクラフト — タップして詳細へ</p>
          </FadeUp>
          <Stagger stagger={0.04}>
            <ImageTileGrid tiles={capabilityTiles} layout="capabilities" />
          </Stagger>
        </div>
      </SectionShell>

      <SectionShell tone="white" {...shellBg(homeSectionBg.process)}>
        <div className="page-wrap section-pad">
          <FadeUp>
            <SectionHeader label="開発の流れ" title="ヒアリングから" titleAccent="納品まで" href="/services" linkText="詳しく見る" />
            <p className="section-hint mb-10">
              <span className="font-semibold" style={{ color: "var(--accent)" }}>
                {homepage.processHint.accent}
              </span>
              <span style={{ color: "var(--fg-muted)" }}>{homepage.processHint.muted}</span>
            </p>
          </FadeUp>
          <FadeUp delay={0.06}>
            <ProcessRail />
          </FadeUp>
        </div>
      </SectionShell>

      <SectionShell tone="glow" {...shellBg(homeSectionBg.cases)}>
        <div className="page-wrap section-pad">
          <SectionHeader label="開発実績" title="カテゴリ別" titleAccent="事例" href="/work" linkText="すべて見る" />
          <div className="flex flex-col gap-10 mt-8">
            {caseStudyGroups.map((group) => {
              const studies = getCaseStudiesByService(group.service).slice(0, 2);
              return (
                <div key={group.service}>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <h3 className="text-lg font-bold" style={{ color: "var(--fg)" }}>{group.label}</h3>
                    <Link href={`/work#${group.service}`} className="text-xs link-accent font-medium">
                      すべて見る
                    </Link>
                  </div>
                  <Stagger className="grid-equal grid grid-cols-1 sm:grid-cols-2 gap-4" stagger={0.08}>
                    {studies.map((cs) => {
                      const csImage = images.caseStudies[cs.slug as keyof typeof images.caseStudies];
                      return (
                        <StaggerChild key={cs.slug} className="h-full">
                          <Link href={`/work#${cs.slug}`} className="case-card-compact group">
                            <div className="case-card-media">
                              <Image
                                src={csImage.src}
                                alt={csImage.alt}
                                fill
                                sizes="(max-width: 640px) 100vw, 380px"
                                className="object-cover transition-transform duration-500 group-hover:scale-105"
                              />
                            </div>
                            <div className="case-card-body">
                              <div className="case-card-meta">
                                <span className="badge badge-indigo">{cs.category}</span>
                                <span className="badge badge-green">{cs.highlight}</span>
                              </div>
                              <h3 className="case-card-title">{cs.title}</h3>
                              <p className="text-xs mt-2" style={{ color: "var(--muted)" }}>{cs.period}</p>
                            </div>
                          </Link>
                        </StaggerChild>
                      );
                    })}
                  </Stagger>
                </div>
              );
            })}
          </div>
        </div>
      </SectionShell>

      <SectionShell tone="warm" {...shellBg(homeSectionBg.cta)}>
        <div className="page-wrap section-pad">
          <FadeUp>
            <SectionHeader label="はじめる" title="次の" titleAccent="ステップ" />
            <p className="section-hint">まずは無料相談から — 30分のオンラインヒアリング</p>
          </FadeUp>
          <FadeUp delay={0.08}>
            <ImageTileGrid tiles={ctaTiles} layout="cta" />
          </FadeUp>
        </div>
      </SectionShell>
    </>
  );
}
