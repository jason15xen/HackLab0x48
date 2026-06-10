import { images } from "@/lib/images";

export type TileSize = "sm" | "md" | "lg" | "wide";

export type TileLayout = "capabilities" | "cta";

export type ImageTileData = {
  id: string;
  href: string;
  src: string;
  alt: string;
  title: string;
  /** Short category line — keep Japanese for consistency */
  label: string;
  size?: TileSize;
  objectPosition?: string;
};

function tile(
  id: string,
  href: string,
  src: string,
  alt: string,
  title: string,
  label: string,
  extra?: Pick<ImageTileData, "objectPosition">
): ImageTileData {
  return { id, href, src, alt, title, label, ...extra };
}

/** What we build — 3 main development fields */
export const capabilityTiles: ImageTileData[] = [
  tile(
    "cap-ai",
    "/services/ai-development",
    images.services["ai-development"].src,
    images.services["ai-development"].alt,
    "AI開発",
    "LLM · RAG · エージェント",
    { objectPosition: "center 30%" }
  ),
  tile(
    "cap-mobile",
    "/services/mobile",
    images.services.mobile.src,
    images.services.mobile.alt,
    "モバイル開発",
    "Flutter · iOS · Android"
  ),
  tile(
    "cap-minecraft",
    "/services/minecraft",
    images.services.minecraft.src,
    images.services.minecraft.alt,
    "マインクラフト",
    "Mod · プラグイン · 教材"
  ),
];

export const ctaTiles: ImageTileData[] = [
  tile("cta-contact", "/contact", images.hero.src, images.hero.alt, "無料相談する", "お問い合わせ"),
  tile("cta-work", "/work", images.banners.work.src, images.banners.work.alt, "実績を見る", "開発実績"),
  tile("cta-school", "/school", images.sections.kidsCoding.src, images.sections.kidsCoding.alt, "スクール 8x9", "教育"),
  tile("cta-about", "/about", images.banners.default.src, images.banners.default.alt, "会社を知る", "会社概要"),
];

/** Assign grid sizes from layout — avoids manual size scattered in data */
export function layoutTiles(tiles: ImageTileData[], layout: TileLayout): ImageTileData[] {
  return tiles.map((tileData, index) => ({
    ...tileData,
    size: tileData.size ?? defaultSize(layout, index),
  }));
}

function defaultSize(layout: TileLayout, index: number): TileSize {
  switch (layout) {
    case "capabilities":
      return "md";
    case "cta":
      return "md";
    default:
      return "md";
  }
}
