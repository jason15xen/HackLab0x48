import { images } from "@/lib/images";

export type SectionBg = {
  src: string;
  alt: string;
  position?: string;
};

function bg(src: string, alt: string, position = "center"): SectionBg {
  return { src, alt, position };
}

/** Homepage */
export const homeSectionBg = {
  stats: bg(images.banners.ai.src, "AI開発"),
  capabilities: bg(images.sections.technology.src, "技術"),
  process: bg(images.sections.aiWorkflow.src, "開発フロー"),
  cases: bg(images.banners.work.src, "開発実績"),
  cta: bg(images.banners.contact.src, "お問い合わせ"),
} as const;

/** About */
export const aboutSectionBg = {
  profile: bg("/images/banner-about.png", "会社概要"),
  dev: bg("/images/section-ai-workflow.png", "開発体制", "left center"),
  projects: bg("/images/section-technology.png", "プロジェクト"),
  ceo: bg("/images/ceo-cutout.png", "CEO", "top center"),
  history: bg("/images/hero-bg.png", "沿革", "center bottom"),
  book: bg("/images/banner-mobile.png", "出版"),
  cta: bg("/images/banner-tech.png", "お問い合わせ"),
} as const;

/** Services index */
export const servicesSectionBg = {
  list: bg("/images/banner-ai-dev.png", "サービス一覧"),
  approach: bg("/images/banner-ai.png", "開発体制", "right center"),
  process: bg("/images/section-ai-workflow.png", "導入の流れ"),
  cta: bg("/images/banner-tech.png", "無料相談"),
} as const;

/** Work */
export const workSectionBg = {
  cases: bg("/images/banner-business.png", "開発実績"),
  stats: bg("/images/banner-business.png", "実績", "right center"),
} as const;

/** Contact */
export const contactSectionBg = {
  form: bg("/images/hero-office.png", "お問い合わせ", "center top"),
} as const;

/** School */
export const schoolSectionBg = {
  stats: bg("/images/banner-education.png", "スクール"),
  why: bg("/images/banner-kids-coding.png", "マインクラフト教育"),
  curriculum: bg("/images/section-minecraft.png", "カリキュラム"),
  partner: bg("/images/banner-about.png", "共同運営"),
  cta: bg("/images/banner-tech.png", "申し込み"),
} as const;

/** AI Development service */
export const aiDevSectionBg = {
  stats: bg("/images/banner-ai-dev.png", "AI開発"),
  caps: bg("/images/section-ai-workflow.png", "開発領域"),
  tech: bg("/images/section-technology.png", "技術"),
  cta: bg("/images/banner-tech.png", "相談"),
} as const;

/** Mobile service */
export const mobileSectionBg = {
  stats: bg("/images/banner-mobile-dev.png", "モバイル開発"),
  caps: bg("/images/banner-mobile.png", "できること"),
  tech: bg("/images/section-technology.png", "技術"),
  cta: bg("/images/banner-tech.png", "相談"),
} as const;

/** Minecraft service */
export const minecraftSectionBg = {
  intro: bg("/images/section-minecraft.png", "マインクラフト"),
  deliverables: bg("/images/banner-minecraft.png", "提供内容"),
  whoFor: bg("/images/banner-education.png", "対象"),
  cta: bg("/images/banner-kids-coding.png", "相談"),
} as const;

/** Helper for SectionShell props */
export function shellBg(section: SectionBg) {
  return {
    bgImage: section.src,
    bgAlt: section.alt,
    bgPosition: section.position ?? "center",
  };
}
