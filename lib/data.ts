import { caseStudies } from "@/lib/case-studies";
import type { CaseStudyService } from "@/lib/case-studies";

export type { CaseStudy, CaseStudyService } from "@/lib/case-studies";
export { caseStudies };

export const company = {
  nameJP: "株式会社ハックラボ",
  nameEN: "HackLab Inc.",
  tagline: "テクノロジーで未来を創造する",
  taglineSub: "20年のソフトウェア開発実績を土台に、LLM・RAG・エージェントなど多領域のAI開発に対応しています。",
  focus: "AI開発",
  corporateNumber: "8140001033003",
  founded: "2010年",
  renamed: "2021年1月12日",
  address: {
    zip: "〒150-0002",
    full: "東京都渋谷区渋谷2丁目19番19号 ワコー宮益坂ビル5階",
    short: "東京都渋谷区渋谷2-19-19 ワコー宮益坂ビル5階",
    lat: 35.6586,
    lng: 139.703,
    /** Google Maps embed iframe — no JavaScript API key required */
    mapEmbedSrc:
      "https://maps.google.com/maps?q=35.6586,139.703&hl=ja&z=17&output=embed",
    mapLink: "https://www.google.com/maps/search/?api=1&query=35.6586,139.703",
  },
  business: ["AI開発", "システム開発・受託開発", "モバイルアプリ開発", "プログラミング教育事業", "教材開発"],
  priorName: "株式会社Re.Kayo-System",
};

export const aiApproach = {
  headline: "AIは道具。設計と品質は、人が担う。",
  summary:
    "LLM・RAG・エージェントなど、生成AIを使ったプロダクト開発を手がけています。モデル選定から設計・実装・評価まで、エンジニアが一貫して品質を担保します。",
  pillars: [
    {
      title: "要件・設計",
      description: "ユースケースとデータ源を整理し、RAG構成・エージェント設計・API設計のたたき台を素早く作成。要件に合わせて調整します。",
    },
    {
      title: "実装",
      description: "Python、TypeScript、Next.js など実績のあるスタックでAI機能を実装。生成コードは必ずレビューし、保守性の高い構成に仕上げます。",
    },
    {
      title: "評価・品質",
      description: "プロンプト評価、回答精度の検証、リグレッションテストを実施。本番運用に耐える品質基準を20年の開発実績から適用します。",
    },
    {
      title: "運用・改善",
      description: "モデル更新、ナレッジ追加、精度改善も継続対応。PoCから本番、そして改善サイクルまで同じ体制でサポートします。",
    },
  ],
};

export const techStack = [
  {
    category: "AI / 生成AI",
    items: [
      "OpenAI GPT",
      "Claude",
      "Gemini",
      "RAG",
      "LangChain",
      "LangGraph",
      "AI Agents",
      "Whisper",
      "Embeddings",
      "Prompt Engineering",
    ],
  },
  {
    category: "フロントエンド",
    items: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
  },
  {
    category: "バックエンド",
    items: ["Node.js", "TypeScript", "Python", "PostgreSQL", "Supabase", "Firebase"],
  },
  {
    category: "モバイル",
    items: ["Flutter", "Dart", "Swift", "Kotlin"],
  },
  {
    category: "インフラ / 運用",
    items: ["AWS", "Vercel", "Docker", "GitHub Actions", "LINE API"],
  },
];

export const history = [
  {
    year: "2010",
    title: "株式会社Re.Kayo-System 設立",
    location: "神戸市",
    description: "Webシステム開発、Javaサーバー、XML関連技術を中心にAndroidアプリ開発の受託開発を開始。",
  },
  {
    year: "2012",
    title: "技術書籍を執筆・出版",
    location: "",
    description: "『10日でおぼえるAndroidアプリ開発入門教室』（翔泳社）など Android関連書籍を出版。教育分野への展開を開始。",
  },
  {
    year: "2016年1月",
    title: "キッズプログラミングスクール 8x9（ハック）開校",
    location: "",
    description: "マインクラフトを活用した独自カリキュラムで子ども向けプログラミング教育事業を開始。教育システム・教材の開発に注力。",
  },
  {
    year: "2021年1月",
    title: "株式会社ハックラボに商号変更",
    location: "神戸市灘区",
    description: "事業の拡大と方向性の明確化に伴い商号を変更。神戸市灘区へ本店を移転。",
  },
  {
    year: "2024年〜",
    title: "AI開発体制へ移行",
    location: "",
    description: "生成AIを開発の中核に据え、LLMアプリ・RAG・エージェントなど多領域のAI開発サービスを本格化。",
  },
  {
    year: "2025年7月",
    title: "東京・渋谷に本店移転",
    location: "東京都渋谷区",
    description: "より大きな市場に向けた戦略的拠点として東京都渋谷区に移転。",
  },
];

export const services = [
  {
    slug: "ai-development",
    titleJP: "AI開発",
    titleEN: "AI Development",
    tagline: "LLMからプロダクトまで。",
    description: "RAG・チャットボット・AIエージェント・業務自動化など、生成AIを活用したプロダクト開発。PoCから本番運用まで、幅広い領域に対応します。",
    primary: true,
    stats: [
      { label: "対応領域", value: "8+" },
      { label: "主要LLM", value: "マルチ対応" },
      { label: "PoC目安", value: "2〜4週" },
    ],
  },
  {
    slug: "mobile",
    titleJP: "モバイルアプリ開発",
    titleEN: "Mobile App Development",
    tagline: "Android黎明期から培った技術力。",
    description: "Android黎明期から培った深い知識と技術力。現在はFlutterを活用し、iOS・Android両プラットフォームに対応したクロスプラットフォーム開発を提供。",
    stats: [
      { label: "対応プラットフォーム", value: "iOS + Android" },
      { label: "フレームワーク", value: "Flutter" },
      { label: "経験年数", value: "15年以上" },
    ],
  },
  {
    slug: "minecraft",
    titleJP: "マインクラフト開発",
    titleEN: "Minecraft Development",
    tagline: "教育とエンターテインメントの融合。",
    description: "プログラミングスクールでの長年の経験を活かし、マインクラフトのMod・プラグイン開発や教材開発を得意としています。教育機関からゲームスタジオまで幅広く対応。",
    stats: [
      { label: "対応範囲", value: "Mod / Plugin" },
      { label: "活用実績", value: "教育 + エンタメ" },
      { label: "スクール運営", value: "2016年〜" },
    ],
  },
];

export const aiDev = {
  bannerLead:
    "LLM・RAG・エージェント・業務自動化——生成AIを核にしたプロダクト開発を、PoCから本番運用まで一貫して支援します。業界・用途を問わず、要件に合わせたAIシステムを設計・実装します。",
  stats: [
    { value: "8+領域", label: "開発フィールド" },
    { value: "マルチLLM", label: "OpenAI · Claude · Gemini" },
    { value: "2〜4週", label: "PoC目安" },
  ],
  capabilities: [
    {
      title: "RAG・ナレッジ検索",
      description: "社内文書・マニュアル・FAQを横断検索。pgvector / Pinecone などで、根拠付きの回答を返すナレッジベースを構築します。",
    },
    {
      title: "チャットボット・対話AI",
      description: "カスタマーサポート、社内ヘルプデスク、LINE連携ボット。コンテキストを保持した自然な対話UIを設計・実装します。",
    },
    {
      title: "AIエージェント・自動化",
      description: "ツール呼び出し、ワークフロー連携、多段階タスクの自動実行。調査・入力・通知までをエージェントで代行します。",
    },
    {
      title: "ドキュメントAI",
      description: "PDF・議事録・契約書の要約・分類・抽出。OCRとLLMを組み合わせ、非構造データを業務で使える形に変換します。",
    },
    {
      title: "レコメンド・予測分析",
      description: "行動ログやトランザクションからレコメンド・需要予測・異常検知。ルールベースとML/LLMを組み合わせた分析基盤を構築します。",
    },
    {
      title: "音声・画像AI",
      description: "Whisper による文字起こし、画像分類・検査、マルチモーダル入力。現場の音声・画像データをAIパイプラインに載せます。",
    },
    {
      title: "カスタムLLM連携",
      description: "OpenAI / Claude / Gemini / Azure OpenAI / Bedrock など、要件に応じたモデル選定とAPI統合。プロンプト設計・評価も含めて対応します。",
    },
    {
      title: "業務システム×AI",
      description: "CRM・予約・在庫管理など既存業務アプリにAI機能を組み込み。Next.js + Python によるフルスタック開発も可能です。",
    },
  ],
  techStack: [
    { name: "OpenAI GPT", desc: "LLM API" },
    { name: "Claude", desc: "LLM API" },
    { name: "Gemini", desc: "LLM API" },
    { name: "Azure OpenAI", desc: "Enterprise LLM" },
    { name: "AWS Bedrock", desc: "Enterprise LLM" },
    { name: "RAG", desc: "Knowledge search" },
    { name: "LangChain", desc: "Orchestration" },
    { name: "LangGraph", desc: "Agent workflow" },
    { name: "Embeddings", desc: "Vector search" },
    { name: "pgvector", desc: "Vector DB" },
    { name: "Pinecone", desc: "Vector DB" },
    { name: "Whisper", desc: "Speech-to-text" },
    { name: "Vercel AI SDK", desc: "AI integration" },
    { name: "Python", desc: "AI / ML" },
    { name: "FastAPI", desc: "API server" },
    { name: "Next.js", desc: "Frontend" },
    { name: "TypeScript", desc: "Language" },
    { name: "PostgreSQL", desc: "Database" },
    { name: "Supabase", desc: "BaaS" },
    { name: "AWS", desc: "Infra" },
    { name: "Docker", desc: "Container" },
  ],
  cta: {
    headline: "AI開発のご相談を",
    body: "まずはお気軽にご連絡ください。",
  },
  problems: [
    {
      title: "PoCで止まってしまった",
      description: "社内で試作はできたが、精度・セキュリティ・運用設計が不足し、本番化に至らなかった。",
    },
    {
      title: "汎用ツールでは要件に合わない",
      description: "ChatGPTやノーコードだけでは、社内データ連携・権限管理・業務フローに対応できなかった。",
    },
    {
      title: "モデル選定と評価が進まない",
      description: "どのLLMを使うべきか、RAGが必要か、精度をどう測るか——着手前の設計でつまずいている。",
    },
  ],
  valueProps: [
    {
      title: "8+の開発領域",
      description: "RAG、チャットボット、エージェント、ドキュメントAI、音声・画像AIなど、用途に応じた構成を提案します。",
    },
    {
      title: "PoCから本番まで",
      description: "2〜4週間のPoCで仮説検証し、本番運用・改善まで一貫して支援。小さく始めて確実に育てます。",
    },
    {
      title: "マルチLLM対応",
      description: "OpenAI、Claude、Gemini、Azure OpenAI、Bedrock など、要件とコストに合わせて最適なモデルを選定します。",
    },
  ],
  comparison: [
    { dimension: "PoC期間", traditional: "2〜3ヶ月", hacklab: "2〜4週間", note: "迅速な仮説検証" },
    { dimension: "本番化", traditional: "PoCで終了しがち", hacklab: "同体制で引き継ぎ", note: "運用設計込み" },
    { dimension: "柔軟性", traditional: "単一モデル固定", hacklab: "マルチLLM・差し替え可", note: "将来の変更に強い" },
    { dimension: "品質", traditional: "デモ品質止まり", hacklab: "評価・レビュー体制", note: "20年の開発実績" },
  ],
  pricingTiers: [
    {
      name: "RAG・ナレッジ検索",
      price: "要見積",
      features: ["社内文書検索", "FAQボット", "根拠付き回答"],
    },
    {
      name: "チャットボット・エージェント",
      price: "要見積",
      features: ["対話UI", "ツール連携", "業務自動化"],
    },
    {
      name: "業務システム×AI",
      price: "要見積",
      features: ["CRM/予約へのAI組込", "ダッシュボード", "API連携"],
    },
  ],
  process: [
    { step: 1, title: "ヒアリング", description: "ユースケース、データ、制約条件を整理。オンライン30分程度。" },
    { step: 2, title: "設計・PoC提案", description: "構成案・精度目標・スケジュールを提示。ここまで無料です。" },
    { step: 3, title: "PoC / 開発", description: "RAG・エージェント・APIを実装。評価指標に沿って検証します。" },
    { step: 4, title: "本番化・改善", description: "運用設計・監視・ナレッジ更新まで。継続的な精度改善も対応します。" },
  ],
  faq: [
    {
      q: "どんなAI開発に対応していますか？",
      a: "RAG・ナレッジ検索、チャットボット、AIエージェント、ドキュメントAI、レコメンド、音声・画像AI、業務システムへのAI組込など、8以上の領域に対応しています。",
    },
    {
      q: "PoCだけ依頼できますか？",
      a: "はい、可能です。2〜4週間程度のPoCで精度と構成を検証し、結果を踏まえて本番開発に進むか判断いただけます。",
    },
    {
      q: "どのLLMを使えますか？",
      a: "OpenAI GPT、Claude、Gemini、Azure OpenAI、AWS Bedrock など、要件・セキュリティ・コストに応じて選定します。",
    },
    {
      q: "社内データを安全に使えますか？",
      a: "データの取り扱い範囲、ベクトルDB、API経路を設計段階で整理します。閉域・VPC等の要件にも応じて構成を検討します。",
    },
    {
      q: "本番運用後の改善は可能ですか？",
      a: "はい。プロンプト調整、ナレッジ追加、モデル変更、機能拡張など、運用フェーズの改善も継続して支援します。",
    },
    {
      q: "どんな開発分野に対応していますか？",
      a: "AI開発（LLM・RAG・エージェント）、モバイルアプリ（Flutter / iOS / Android）、マインクラフト（Mod・プラグイン・教材）を主要分野としています。",
    },
  ],
};

export const caseStudyServices = ["ai-development", "mobile", "minecraft"] as const;

export const caseStudyGroups: { service: CaseStudyService; label: string; href: string }[] = [
  { service: "ai-development", label: "AI開発", href: "/services/ai-development" },
  { service: "mobile", label: "モバイル", href: "/services/mobile" },
  { service: "minecraft", label: "マインクラフト", href: "/services/minecraft" },
];

export function getCaseStudiesByService(service: CaseStudyService) {
  return caseStudies.filter((cs) => cs.service === service);
}

export function getFeaturedCaseStudies() {
  return caseStudyGroups.map((group) => getCaseStudiesByService(group.service)[0]);
}

export const projects = caseStudies.map((cs) => ({
  slug: cs.slug,
  title: cs.title,
  category: cs.category,
  period: cs.period,
  description: cs.summary,
  tech: cs.tech.slice(0, 4),
}));

export const stats = [
  { value: "15+", label: "Years of experience", labelJP: "年の開発実績" },
  { value: "数百件+", label: "Projects delivered", labelJP: "の開発実績" },
  { value: "2010", label: "Founded", labelJP: "年創業" },
  { value: "8+", label: "AI development domains", labelJP: "のAI開発領域" },
];

export const homepage = {
  hero: {
    label: "株式会社ハックラボ — 東京・渋谷",
    title: "ハックラボ",
    subtitle: "AI開発 × 20年の実績",
  },
  processHint: {
    accent: "PoC 2〜4週 · 本番運用まで伴走",
    muted: " — ①②は無料。左から順に進みます",
  },
} as const;

export const workPage = {
  bannerLead:
    "AI開発、モバイルアプリ、マインクラフト——3分野の開発実績をカテゴリ別にご紹介します。",
  heroStats: [
    { value: "11件", label: "掲載事例" },
    { value: "3分野", label: "AI · モバイル · MC" },
    { value: "2010年", label: "創業" },
  ],
  footerStats: [
    { value: "数百件+", label: "累計開発件数" },
    { value: "15年+", label: "モバイル実績" },
    { value: "8+領域", label: "AI開発フィールド" },
    { value: "2016年〜", label: "MC教材・スクール" },
  ],
  footerBody:
    "AI、モバイル、マインクラフトを中心に、数百件の開発実績があります。守秘義務の関係で掲載できないものも多いですが、ご要望に応じて詳しくご説明します。",
} as const;

export const aboutPage = {
  bannerTitleLines: ["テクノロジーで", "未来を創造する。"] as const,
  bannerLead:
    "2010年の創業以来、ソフトウェア開発一筋で歩んできました。Web・モバイル・業務システムなど数百件の実績があり、2016年からはプログラミング教育も展開しています。現在はAI開発を中核に、LLM・RAG・エージェントなど多領域のプロダクト開発に取り組んでいます。",
  devSection: {
    title: "開発体制について",
    body: "AI開発の技術スタックや開発領域の詳細は、サービスページでご確認いただけます。",
    linkLabel: "サービス一覧を見る",
  },
} as const;

export const ceoMessage = {
  nameJP: "寺園 聖文",
  nameEN: "Kiyofumi Terazono",
  title: "代表取締役 / CEO",
  paragraphs: [
    "私たちは2010年の創業以来、ソフトウェア開発一筋で歩んできました。Webシステム、モバイルアプリ、業務システムなど、数百件の開発実績があります。",
    "生成AIの登場により、RAG・エージェント・業務自動化など、AIプロダクト開発の可能性が大きく広がりました。しかし「AIが作ればいい」というのは間違いです。設計力と品質管理のノウハウがあるからこそ、本番運用に耐えるAI開発が実現できます。",
    "RAG、チャットボット、業務自動化など、AI開発のご相談をぜひ一度お寄せください。",
  ],
} as const;
