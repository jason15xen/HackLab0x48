"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BrandLogo } from "@/components/ui/brand-logo";

const serviceLinks = [
  { href: "/services/ai-development", label: "AI開発", sub: "LLM · RAG · エージェント" },
  { href: "/services/mobile", label: "モバイル開発", sub: "Flutter × iOS / Android" },
  { href: "/services/minecraft", label: "マインクラフト開発", sub: "教育 × エンタメ" },
];

const navLinks = [
  { href: "/work", label: "実績" },
  { href: "/school", label: "スクール" },
  { href: "/about", label: "会社" },
];

function navItemClass(active: boolean) {
  return `nav-item${active ? " nav-item-active" : ""}`;
}

function NavSchoolLink({ active }: { active: boolean }) {
  return (
    <motion.div
      className="nav-school-wrap"
      whileHover={{ y: -1 }}
      transition={{ type: "spring", stiffness: 420, damping: 28 }}
    >
      <Link
        href="/school"
        className={`nav-item nav-item-school${active ? " nav-item-school-active" : ""}`}
      >
        <span className="nav-school-aura" aria-hidden />
        <span className="nav-school-ring" aria-hidden />
        <span className="nav-school-inner">
          <span className="nav-school-text">スクール</span>
          <span className="nav-school-tag">
            <span className="nav-school-tag-shine" aria-hidden />
            8x9
          </span>
        </span>
        <span className="nav-school-track" aria-hidden>
          <span className="nav-school-track-beam" />
        </span>
      </Link>
    </motion.div>
  );
}

export function Nav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const servicesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (servicesRef.current && !servicesRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          background: scrolled ? "var(--glass)" : "rgba(255, 255, 255, 0.82)",
          backdropFilter: "blur(16px)",
          borderBottom: scrolled ? "1px solid var(--border)" : "1px solid transparent",
          boxShadow: scrolled ? "0 4px 20px rgba(26, 35, 50, 0.06)" : "none",
        }}
      >
        <nav className="page-wrap h-16 flex items-center justify-between">
          <motion.div
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 300, damping: 18 }}
          >
            <BrandLogo href="/" height={32} priority />
          </motion.div>

          <div className="hidden md:flex items-stretch gap-1">
            <div ref={servicesRef} className="relative flex items-stretch">
              <button
                type="button"
                onClick={() => setServicesOpen(!servicesOpen)}
                className={navItemClass(isActive("/services"))}
                aria-expanded={servicesOpen}
                aria-haspopup="true"
              >
                サービス
                <motion.svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="nav-item-chevron"
                  animate={{ rotate: servicesOpen ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <polyline points="6 9 12 15 18 9" />
                </motion.svg>
              </button>
              <AnimatePresence>
                {servicesOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.96 }}
                    transition={{ duration: 0.18, ease: [0.25, 0.1, 0.25, 1] }}
                    className="nav-dropdown"
                  >
                    {serviceLinks.map((link, i) => (
                      <motion.div
                        key={link.href}
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.05 }}
                      >
                        <Link
                          href={link.href}
                          className={`nav-dropdown-link${isActive(link.href) ? " nav-dropdown-link-active" : ""}`}
                        >
                          <span className="nav-dropdown-label">{link.label}</span>
                          <span className="nav-dropdown-sub">{link.sub}</span>
                        </Link>
                      </motion.div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {navLinks.map((link) =>
              link.href === "/school" ? (
                <NavSchoolLink key={link.href} active={isActive(link.href)} />
              ) : (
                <Link key={link.href} href={link.href} className={navItemClass(isActive(link.href))}>
                  {link.label}
                </Link>
              )
            )}

            <Link href="/contact" className="nav-cta btn-primary text-sm font-semibold px-4 rounded-lg">
              お問い合わせ
            </Link>
          </div>

          <button
            className="md:hidden touch-target inline-flex items-center justify-center rounded-lg"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            style={{ color: "var(--fg)", background: "var(--accent-soft)" }}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {mobileOpen ? (
                <><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></>
              ) : (
                <><line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="18" x2="21" y2="18" /></>
              )}
            </svg>
          </button>
        </nav>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              id="mobile-nav"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="md:hidden overflow-hidden max-h-[calc(100dvh-4rem)] overflow-y-auto"
              style={{ borderTop: "1px solid var(--border)", background: "var(--bg-elevated)" }}
            >
              <div className="page-wrap py-4 flex flex-col gap-1">
                <Link
                  href="/services"
                  className="touch-target flex items-center py-3 text-sm font-semibold rounded-lg px-1"
                  style={{ color: isActive("/services") ? "var(--accent)" : "var(--fg)" }}
                >
                  すべてのサービス
                </Link>
                <p className="text-xs font-semibold mb-1 uppercase tracking-wider px-1" style={{ color: "var(--fg-muted)" }}>サービス</p>
                {serviceLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`touch-target pl-3 py-3 text-sm rounded-lg${isActive(link.href) ? " nav-mobile-active" : ""}`}
                    style={{ color: isActive(link.href) ? "var(--accent)" : "var(--fg)" }}
                  >
                    {link.label}
                  </Link>
                ))}
                <div className="my-2 h-px" style={{ background: "var(--border)" }} />
                {navLinks.map((link) =>
                  link.href === "/school" ? (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={`touch-target nav-mobile-school${isActive(link.href) ? " nav-mobile-school-active" : ""}`}
                    >
                      <span className="nav-mobile-school-inner">
                        <span>{link.label}</span>
                        <span className="nav-school-tag nav-school-tag-mobile">
                          <span className="nav-school-tag-shine" aria-hidden />
                          8x9
                        </span>
                      </span>
                    </Link>
                  ) : (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="touch-target flex items-center py-3 text-sm font-medium"
                      style={{ color: isActive(link.href) ? "var(--accent)" : "var(--fg)" }}
                    >
                      {link.label}
                    </Link>
                  )
                )}
                <Link href="/contact" className="btn-primary touch-target mt-3 py-3 text-sm font-semibold text-center rounded-xl">
                  お問い合わせ
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
      <div className="h-16" />
    </>
  );
}
