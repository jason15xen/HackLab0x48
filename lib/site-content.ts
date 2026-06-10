/** Shared Japanese labels — single source for banners, breadcrumbs, footer */

export const pageLabels = {
  about: "会社情報",
  services: "サービス",
  work: "開発実績",
  contact: "お問い合わせ",
  school: "スクール",
  aiDevelopment: "AI開発",
  mobile: "モバイル開発",
  minecraft: "マインクラフト開発",
} as const;

export const footerNav = {
  "会社": [
    { href: "/about", label: "会社概要" },
    { href: "/about#history", label: "沿革" },
    { href: "/school", label: "スクール 8x9" },
  ],
  "サービス": [
    { href: "/services", label: "サービス一覧" },
    { href: "/services/ai-development", label: "AI開発" },
    { href: "/services/mobile", label: "モバイル開発" },
    { href: "/services/minecraft", label: "マインクラフト開発" },
  ],
  "実績・相談": [
    { href: "/work", label: "開発実績" },
    { href: "/contact", label: "無料相談" },
  ],
} as const;

export function serviceBreadcrumb(current: string) {
  return { parent: pageLabels.services, parentHref: "/services", current };
}
