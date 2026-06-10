import Link from "next/link";

interface SectionHeaderProps {
  label: string;
  title: string;
  titleAccent?: string;
  href?: string;
  linkText?: string;
}

export function SectionHeader({ label, title, titleAccent, href, linkText }: SectionHeaderProps) {
  return (
    <div className="section-header">
      <div>
        <p className="text-label">{label}</p>
        <h2 className="section-title">
          {title}
          {titleAccent && <span className="gradient-text"> {titleAccent}</span>}
        </h2>
      </div>
      {href && linkText && (
        <Link href={href} className="section-header-link">
          {linkText}
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <polyline points="9 18 15 12 9 6" />
          </svg>
        </Link>
      )}
    </div>
  );
}
