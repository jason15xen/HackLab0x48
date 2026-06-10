import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "お問い合わせ",
  description: "AI開発・システム開発・モバイルアプリ・教育関連のご相談は無料。2営業日以内に返信します。",
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
