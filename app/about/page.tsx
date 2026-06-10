import type { Metadata } from "next";
import Link from "next/link";
import { FadeUp, FadeIn, Stagger, StaggerChild } from "@/components/ui/motion";
import { PageBanner } from "@/components/ui/page-banner";
import { SectionShell } from "@/components/ui/section-shell";
import { ProfileCard } from "@/components/ui/team-card";
import Image from "next/image";
import { company, history, projects, aboutPage, ceoMessage } from "@/lib/data";
import { images } from "@/lib/images";
import { pageLabels } from "@/lib/site-content";
import { aboutSectionBg, shellBg } from "@/lib/section-backgrounds";
import { CompanyMap } from "@/components/ui/company-map";

export const metadata: Metadata = {
  title: "会社情報",
  description: "株式会社ハックラボについて。会社概要、設立からの沿革。",
};

export default function About() {
  return (
    <>
      <PageBanner banner="about">
        <FadeIn>
          <p className="text-label mb-4">{pageLabels.about}</p>
        </FadeIn>
        <FadeUp delay={0.05}>
          <h1 className="banner-title font-bold mb-4" style={{ color: "var(--fg)" }}>
            {aboutPage.bannerTitleLines[0]}<br />{aboutPage.bannerTitleLines[1]}
          </h1>
        </FadeUp>
        <FadeUp delay={0.1}>
          <p className="banner-lead" style={{ color: "var(--fg-muted)" }}>
            {aboutPage.bannerLead}
          </p>
        </FadeUp>
      </PageBanner>

      <SectionShell id="profile" tone="white" {...shellBg(aboutSectionBg.profile)}>
        <div className="page-wrap section-pad">
          <div className="mx-auto w-full max-w-3xl">
            <FadeUp>
              <h2 className="text-2xl font-bold mb-10 text-center" style={{ color: "var(--fg)" }}>会社概要</h2>
            </FadeUp>
            <div className="mx-auto w-full max-w-2xl">
              {[
                { label: "会社名", value: company.nameJP },
                { label: "英文社名", value: company.nameEN },
                { label: "法人番号", value: company.corporateNumber },
                { label: "設立", value: `${company.founded}（${company.renamed} 商号変更）` },
                { label: "旧商号", value: company.priorName },
                { label: "所在地", value: `${company.address.zip} ${company.address.full}` },
                { label: "事業内容", value: company.business.join("、") },
              ].map((row, i) => (
                <FadeUp key={row.label} delay={i * 0.03}>
                  <div className="flex flex-col sm:flex-row py-4 gap-2 sm:gap-8" style={{ borderBottom: "1px solid var(--border)" }}>
                    <p className="text-sm font-medium w-28 shrink-0" style={{ color: "var(--muted)" }}>{row.label}</p>
                    <p className="text-sm" style={{ color: "var(--fg)", lineHeight: 1.8 }}>{row.value}</p>
                  </div>
                </FadeUp>
              ))}
            </div>

            <FadeUp delay={0.12}>
              <div className="mt-12">
                <h3 className="text-lg font-bold mb-2 text-center" style={{ color: "var(--fg)" }}>アクセス</h3>
                <p className="text-sm mb-4 text-center" style={{ color: "var(--muted)", lineHeight: 1.8 }}>
                  {company.address.zip} {company.address.full}
                </p>
                <CompanyMap />
              </div>
            </FadeUp>
          </div>
        </div>
      </SectionShell>

      <SectionShell tone="indigo" {...shellBg(aboutSectionBg.dev)}>
        <div className="page-wrap section-pad">
          <FadeUp>
            <h2 className="text-2xl font-bold mb-2" style={{ color: "var(--fg)" }}>{aboutPage.devSection.title}</h2>
            <p className="text-sm mb-6 max-w-2xl" style={{ color: "var(--muted)", lineHeight: 1.8 }}>
              {aboutPage.devSection.body}
            </p>
            <Link href="/services" className="btn-outline inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium">
              {aboutPage.devSection.linkLabel}
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </Link>
          </FadeUp>
        </div>
      </SectionShell>

      <SectionShell tone="mesh" className="page-wrap" {...shellBg(aboutSectionBg.projects)}>
        <FadeUp>
          <h2 className="text-2xl font-bold mb-10" style={{ color: "var(--fg)" }}>主なプロジェクト</h2>
        </FadeUp>
        <Stagger className="flex flex-col gap-5">
          {projects.map((project) => {
            const projectImage = images.caseStudies[project.slug as keyof typeof images.caseStudies];
            return (
              <StaggerChild key={project.slug}>
                <Link href={`/work#${project.slug}`} className="project-card-with-image group block">
                  <div className="project-card-with-image-media">
                    <Image
                      src={projectImage.src}
                      alt={projectImage.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, 200px"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="project-card-with-image-body">
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-3">
                      <div>
                        <p className="text-xs font-medium mb-1" style={{ color: "var(--accent)" }}>{project.category}</p>
                        <h3 className="font-bold text-lg" style={{ color: "var(--fg)" }}>{project.title}</h3>
                      </div>
                      <span className="text-xs font-mono shrink-0" style={{ color: "var(--muted)" }}>{project.period}</span>
                    </div>
                    <p className="text-sm mb-4" style={{ color: "var(--muted)", lineHeight: 1.8 }}>{project.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((t) => (
                        <span key={t} className="text-xs px-2 py-1 rounded-md" style={{ background: "var(--surface)", color: "var(--fg-muted)", border: "1px solid var(--border)" }}>
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </Link>
              </StaggerChild>
            );
          })}
        </Stagger>
      </SectionShell>

      <SectionShell tone="glow" {...shellBg(aboutSectionBg.ceo)}>
        <div className="page-wrap max-w-3xl">
          <FadeUp>
            <p className="text-label mb-3">代表メッセージ</p>
            <h2 className="text-2xl font-bold mb-8" style={{ color: "var(--fg)" }}>CEOメッセージ</h2>
          </FadeUp>
          <FadeUp delay={0.08}>
            <ProfileCard
              featured
              nameJP={ceoMessage.nameJP}
              nameEN={ceoMessage.nameEN}
              title={ceoMessage.title}
              photoSrc={images.team.ceo.src}
              photoAlt={images.team.ceo.alt}
            >
              {ceoMessage.paragraphs.map((p) => (
                <p key={p.slice(0, 16)}>{p}</p>
              ))}
            </ProfileCard>
          </FadeUp>
        </div>
      </SectionShell>

      <SectionShell id="history" tone="warm" {...shellBg(aboutSectionBg.history)}>
        <div className="page-wrap">
          <FadeUp>
            <h2 className="text-2xl font-bold mb-12" style={{ color: "var(--fg)" }}>沿革</h2>
          </FadeUp>
          <div className="relative max-w-2xl">
            <div className="absolute left-0 top-2 bottom-2 w-px" style={{ background: "var(--border)" }} />
            <div className="flex flex-col gap-10 pl-8">
              {history.map((item, i) => (
                <FadeUp key={item.year} delay={i * 0.06}>
                  <div className="relative">
                    <div className="absolute -left-10 top-1.5 w-3 h-3 rounded-full" style={{ background: "var(--accent)", outline: "3px solid var(--surface)" }} />
                    <p className="text-sm font-semibold mb-1 font-display" style={{ color: "var(--accent)" }}>
                      {item.year}
                      {item.location && <span className="font-normal ml-2" style={{ color: "var(--muted)" }}>· {item.location}</span>}
                    </p>
                    <h3 className="font-semibold mb-1.5" style={{ color: "var(--fg)" }}>{item.title}</h3>
                    <p className="text-sm" style={{ color: "var(--muted)", lineHeight: 1.8 }}>{item.description}</p>
                  </div>
                </FadeUp>
              ))}
            </div>
          </div>
        </div>
      </SectionShell>

      <SectionShell tone="base" className="page-wrap" {...shellBg(aboutSectionBg.book)}>
        <FadeUp>
          <div className="flex flex-col md:flex-row items-start md:items-center gap-6 p-8 rounded-xl" style={{ border: "1px solid var(--border)", background: "var(--surface)" }}>
            <div className="w-14 h-14 rounded-lg flex items-center justify-center shrink-0" style={{ background: "var(--accent)", color: "white" }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
              </svg>
            </div>
            <div>
              <p className="text-xs font-medium mb-1" style={{ color: "var(--muted)" }}>2012年 出版</p>
              <h3 className="font-semibold mb-1" style={{ color: "var(--fg)" }}>『10日でおぼえるAndroidアプリ開発入門教室』</h3>
              <p className="text-sm" style={{ color: "var(--muted)" }}>翔泳社より出版。Android黎明期から技術と教育の両面で知見を積み上げてきた実績。</p>
            </div>
          </div>
        </FadeUp>
      </SectionShell>

      <SectionShell tone="indigo" className="page-wrap text-center" {...shellBg(aboutSectionBg.cta)}>
        <FadeUp>
          <h2 className="text-2xl font-bold mb-4" style={{ color: "var(--fg)" }}>一緒に働きませんか？</h2>
          <p className="mb-6 text-sm" style={{ color: "var(--muted)" }}>プロジェクトのご相談はお気軽に。</p>
          <Link href="/contact" className="btn-primary inline-flex items-center gap-2 px-6 py-3 rounded-lg text-sm font-medium">
            お問い合わせ
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </Link>
        </FadeUp>
      </SectionShell>
    </>
  );
}
