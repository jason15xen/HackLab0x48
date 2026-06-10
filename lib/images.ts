export type BannerKey =
  | "default"
  | "about"
  | "ai"
  | "mobile"
  | "minecraft"
  | "education"
  | "work"
  | "contact";

export type ImageMeta = {
  src: string;
  label: string;
  caption: string;
  alt: string;
};

export const images = {
  logo: {
    src: "/logo.svg",
    alt: "HackLab",
    width: 167,
    height: 48,
  },
  hero: {
    src: "/images/hero-office.png",
    label: "HackLab Inc.",
    caption: "渋谷 · 2010年創業 · AI開発",
    alt: "東京オフィスで協働するソフトウェア開発チーム",
  },
  banners: {
    default: {
      src: "/images/banner-about.png",
      label: "Company",
      caption: "東京・渋谷区 — ワコー宮益坂ビル",
      alt: "渋谷のビジネス街とオフィスビル",
    },
    about: {
      src: "/images/hero-bg.png",
      label: "About",
      caption: "2010年創業 · 数百件の開発実績",
      alt: "渋谷の街並みとテクノロジー",
    },
    ai: {
      src: "/images/banner-ai-dev.png",
      label: "AI Development",
      caption: "LLM · RAG · エージェント",
      alt: "AI開発を行うエンジニアチーム",
    },
    mobile: {
      src: "/images/banner-mobile-dev.png",
      label: "Mobile Apps",
      caption: "Flutter · iOS · Android",
      alt: "モバイルアプリ開発のデスクワーク",
    },
    minecraft: {
      src: "/images/banner-minecraft.png",
      label: "Minecraft Dev",
      caption: "Mod · プラグイン · 教育カリキュラム",
      alt: "マインクラフトを使ったクリエイティブ開発",
    },
    education: {
      src: "/images/banner-education.png",
      label: "8x9 School",
      caption: "2016年開校 · 子ども向けプログラミング",
      alt: "プログラミング教育の教室風景",
    },
    work: {
      src: "/images/banner-business.png",
      label: "開発実績",
      caption: "AI · モバイル · マインクラフト",
      alt: "HackLabの開発実績",
    },
    contact: {
      src: "/images/banner-tech.png",
      label: "Contact",
      caption: "無料ヒアリング · 2営業日以内に返信",
      alt: "テクノロジーとビジネスの融合",
    },
  } satisfies Record<BannerKey, ImageMeta>,
  sections: {
    aiWorkflow: {
      src: "/images/section-ai-workflow.png",
      label: "Development Flow",
      caption: "要件整理から納品まで一気通貫",
      alt: "要件定義からシステム納品までの開発フロー",
    },
    kidsCoding: {
      src: "/images/banner-kids-coding.png",
      label: "Programming School",
      caption: "8x9（ハック）キッズスクール",
      alt: "子ども向けプログラミング教室",
    },
    technology: {
      src: "/images/banner-ai.png",
      label: "Technology Stack",
      caption: "Next.js · Flutter · AI · Cloud",
      alt: "AIとソフトウェア開発",
    },
  },
  services: {
    "ai-development": {
      src: "/images/banner-ai-dev.png",
      alt: "AI開発",
    },
    mobile: {
      src: "/images/banner-mobile-dev.png",
      alt: "モバイルアプリ開発",
    },
    minecraft: {
      src: "/images/section-minecraft.png",
      alt: "マインクラフト開発",
    },
  },
  caseStudies: {
    "ai-pose-recognition": {
      src: "/images/case-ai-pose-recognition.jpg",
      alt: "ヨガポーズをAIでリアルタイム判定するフィットネスアプリ",
    },
    "ai-3d-scan-system": {
      src: "/images/case-ai-3d-scan.jpg",
      alt: "3D Gaussian Splattingによる空間スキャン",
    },
    "ai-coding-education": {
      src: "/images/case-ai-coding-education.png",
      alt: "AIとプログラミングを学ぶ教育カリキュラム",
    },
    "payment-service-app": {
      src: "/images/case-payment-service-app.jpg",
      alt: "セキュアな決済フローを備えたモバイル決済アプリ",
    },
    "video-streaming-app": {
      src: "/images/case-video-streaming.png",
      alt: "動画ストリーミング再生のモバイルアプリ",
    },
    "iot-smart-home-app": {
      src: "/images/case-iot-smart-home.jpg",
      alt: "BLEデバイスを操作するスマートホームアプリ",
    },
    "healthcare-ble-app": {
      src: "/images/case-healthcare-ble.jpg",
      alt: "ヘルスケアデバイスと連携するBLEアプリ",
    },
    "kids-watch-app": {
      src: "/images/case-kids-watch.jpg",
      alt: "子供見守りサービスのモバイルアプリ",
    },
    "ai-education-platform": {
      src: "/images/case-ai-education-platform.jpg",
      alt: "MinecraftベースのAI教育プラットフォーム",
    },
    "minecraft-oss-plugins": {
      src: "/images/case-minecraft-plugins.jpg",
      alt: "教育向けMinecraftプラグイン開発",
    },
    "minecraft-school-curriculum": {
      src: "/images/case-minecraft-curriculum.png",
      alt: "マインクラフトを使ったプログラミング教材",
    },
  },
  team: {
    ceo: {
      src: "/images/ceo-cutout.png",
      alt: "代表取締役 寺園 聖文",
    },
  },
} as const;

export function getBanner(key: BannerKey = "default"): ImageMeta {
  return images.banners[key];
}

