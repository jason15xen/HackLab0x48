import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Nav } from "@/components/layout/nav";
import { Footer } from "@/components/layout/footer";
import { SmartCursor } from "@/components/ui/smart-cursor";

export const metadata: Metadata = {
  title: { template: "%s | 株式会社ハックラボ", default: "株式会社ハックラボ | HackLab Inc." },
  description: "テクノロジーで未来を創造する。AI開発、モバイルアプリ開発、マインクラフト開発。東京・渋谷区。",
  openGraph: {
    siteName: "株式会社ハックラボ",
    locale: "ja_JP",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja" suppressHydrationWarning translate="no">
      <head>
        <meta name="google" content="notranslate" />
        <link rel="icon" href="/logo.svg" type="image/svg+xml" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Noto+Sans+JP:wght@400;500;600;700&family=Space+Grotesk:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body suppressHydrationWarning>
        <SmartCursor />
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
