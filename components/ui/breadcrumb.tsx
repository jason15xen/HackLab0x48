import Link from "next/link";

interface BreadcrumbProps {
  parent: string;
  parentHref: string;
  current: string;
}

export function Breadcrumb({ parent, parentHref, current }: BreadcrumbProps) {
  return (
    <div className="flex items-center gap-2 mb-4 flex-wrap">
      <Link href={parentHref} className="link-muted text-xs">
        {parent}
      </Link>
      <span className="text-xs" style={{ color: "var(--border)" }} aria-hidden>
        /
      </span>
      <span className="text-xs" style={{ color: "var(--fg-muted)" }}>
        {current}
      </span>
    </div>
  );
}
