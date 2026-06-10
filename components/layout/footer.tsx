import Link from "next/link";
import { company } from "@/lib/data";
import { footerNav } from "@/lib/site-content";
import { BrandLogo } from "@/components/ui/brand-logo";

export function Footer() {
  return (
    <footer className="section-alt" style={{ color: "var(--fg-muted)", borderTop: "1px solid var(--border)" }}>
      <div className="page-wrap py-10 sm:py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-10">
          <div className="col-span-2 md:col-span-1">
            <div className="mb-3">
              <BrandLogo href="/" height={28} />
            </div>
            <p className="text-xs leading-relaxed" style={{ color: "var(--muted)" }}>
              {company.address.zip}
              <br />
              {company.address.full}
            </p>
          </div>

          {Object.entries(footerNav).map(([category, links]) => (
            <div key={category}>
              <p className="text-xs font-semibold mb-3" style={{ color: "var(--accent)" }}>
                {category}
              </p>
              <ul className="flex flex-col gap-2">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="link-muted text-sm">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div
          className="flex flex-col md:flex-row justify-between items-start md:items-center gap-3 pt-6"
          style={{ borderTop: "1px solid var(--border)" }}
        >
          <p className="text-xs" style={{ color: "var(--muted)" }}>
            © 2025 {company.nameJP}
          </p>
          <p className="text-xs" style={{ color: "var(--muted)" }}>
            法人番号 {company.corporateNumber}
          </p>
        </div>
      </div>
    </footer>
  );
}
