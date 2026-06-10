import Image from "next/image";
import Link from "next/link";

const LOGO_WIDTH = 167;
const LOGO_HEIGHT = 48;

type BrandLogoProps = {
  href?: string;
  height?: number;
  className?: string;
  priority?: boolean;
};

export function BrandLogo({ href = "/", height = 32, className = "", priority = false }: BrandLogoProps) {
  const width = Math.round((height * LOGO_WIDTH) / LOGO_HEIGHT);

  const image = (
    <Image
      src="/logo.svg"
      alt="HackLab"
      width={width}
      height={height}
      className={className}
      priority={priority}
    />
  );

  if (!href) return image;

  return (
    <Link href={href} className="inline-flex shrink-0 items-center" aria-label="HackLab ホーム">
      {image}
    </Link>
  );
}
