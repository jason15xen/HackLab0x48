import Image from "next/image";
import Link from "next/link";
import type { ImageTileData, TileLayout, TileSize } from "@/lib/tiles";
import { layoutTiles } from "@/lib/tiles";

interface ImageTileProps extends ImageTileData {
  className?: string;
}

const sizeClass: Record<TileSize, string> = {
  sm: "image-tile-sm",
  md: "image-tile-md",
  lg: "image-tile-lg",
  wide: "image-tile-wide",
};

const layoutGridClass: Record<TileLayout, string> = {
  capabilities: "tile-grid tile-grid-capabilities",
  cta: "tile-grid tile-grid-cta",
};

export function ImageTile({
  href,
  src,
  alt,
  title,
  label,
  size = "md",
  objectPosition = "center",
  className = "",
}: ImageTileProps) {
  return (
    <Link href={href} className={`image-tile ${sizeClass[size]} group ${className}`}>
      <div className="image-tile-media">
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 280px"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          style={{ objectPosition }}
        />
      </div>
      <div className="image-tile-overlay">
        <span className="image-tile-label">{label}</span>
        <span className="image-tile-title">{title}</span>
        <span className="image-tile-arrow" aria-hidden>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <polyline points="9 18 15 12 9 6" />
          </svg>
        </span>
      </div>
    </Link>
  );
}

interface ImageTileGridProps {
  tiles: ImageTileData[];
  layout?: TileLayout;
  className?: string;
}

export function ImageTileGrid({ tiles, layout = "capabilities", className = "" }: ImageTileGridProps) {
  const resolved = layoutTiles(tiles, layout);

  return (
    <div className={`${layoutGridClass[layout]} ${className}`.trim()}>
      {resolved.map((tile) => (
        <ImageTile key={tile.id} {...tile} />
      ))}
    </div>
  );
}
