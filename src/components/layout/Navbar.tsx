"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, Phone, X } from "lucide-react";
import { DIVISIONS, SITE_CONFIG } from "@/data/mentorix-content";
import { getDivisionTheme } from "@/data/division-themes";
import { DivisionIcon } from "@/components/ui/DivisionIcon";

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [divisionsOpen, setDivisionsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setDivisionsOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        setDivisionsOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 border-b border-border-subtle bg-white/95 backdrop-blur-md transition-shadow duration-200 ${
        scrolled ? "shadow-[0_6px_24px_rgba(32,53,78,0.08)]" : ""
      }`}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-brand-navy focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      {/* Top utility strip */}
      <div className="hidden border-b border-border-subtle/70 bg-surface-subtle sm:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-1.5 text-xs font-medium text-text-muted sm:px-6 lg:px-8">
          <span>
            {SITE_CONFIG.location} · {SITE_CONFIG.regionReach} ·{" "}
            {SITE_CONFIG.deliveryModes.join(" & ")}
          </span>
          <div className="flex items-center gap-5">
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="transition-colors hover:text-brand-navy"
            >
              {SITE_CONFIG.email}
            </a>
            <a
              href={SITE_CONFIG.phoneHref}
              className="inline-flex items-center gap-1.5 font-semibold text-brand-navy transition-colors hover:text-brand-sky-deep"
            >
              <Phone className="h-3.5 w-3.5 text-brand-sky-deep" aria-hidden="true" />
              {SITE_CONFIG.phone}
            </a>
          </div>
        </div>
      </div>

      {/* Main navigation bar */}
      <nav
        aria-label="Primary"
        className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8"
      >
        <Link
          href="/"
          className="inline-flex shrink-0 items-center rounded-lg focus-visible:outline-offset-4"
          aria-label="Mentorix Institute Home"
        >
          <Image
            src="/images/mentorix-logo-wide.png"
            alt="Mentorix Institute"
            width={220}
            height={51}
            priority
            className="h-9 w-auto object-contain sm:h-10"
          />
        </Link>

        {/* Desktop Links */}
        <div className="hidden items-center gap-1 lg:flex">
          <Link
            href="/"
            className={`rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors ${
              pathname === "/"
                ? "bg-surface-tint text-brand-navy"
                : "text-brand-navy/80 hover:bg-surface-subtle hover:text-brand-navy"
            }`}
          >
            Home
          </Link>

          {/* Divisions dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setDivisionsOpen(true)}
            onMouseLeave={() => setDivisionsOpen(false)}
          >
            <button
              type="button"
              aria-expanded={divisionsOpen}
              aria-haspopup="true"
              onClick={() => setDivisionsOpen((prev) => !prev)}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors ${
                pathname.startsWith("/divisions")
                  ? "bg-surface-tint text-brand-navy"
                  : "text-brand-navy/80 hover:bg-surface-subtle hover:text-brand-navy"
              }`}
            >
              Six Divisions
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${
                  divisionsOpen ? "rotate-180" : ""
                }`}
                aria-hidden="true"
              />
            </button>

            {divisionsOpen && (
              <div className="absolute left-0 top-full w-[420px] pt-2">
                <div className="rounded-2xl border border-border-subtle bg-white p-2.5 shadow-xl">
                  <div className="mb-1.5 flex items-center justify-between px-3 py-1.5">
                    <span className="text-xs font-semibold uppercase tracking-wider text-brand-sky-deep">
                      Six Divisions of Excellence
                    </span>
                    <Link
                      href="/divisions"
                      className="text-xs font-semibold text-brand-navy underline-offset-4 hover:underline"
                    >
                      View all →
                    </Link>
                  </div>
                  <div className="space-y-1">
                    {DIVISIONS.map((division) => {
                      const theme = getDivisionTheme(division.number);
                      return (
                        <Link
                          key={division.slug}
                          href={`/divisions/${division.slug}`}
                          className="flex items-start gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-surface-subtle"
                        >
                          <span
                            className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg shadow-2xs ${theme.gradientBg}`}
                          >
                            <DivisionIcon
                              number={division.number}
                              className="h-4 w-4"
                            />
                          </span>
                          <span className="min-w-0">
                            <span className="block text-sm font-semibold text-brand-navy">
                              {division.number}. {division.title}
                            </span>
                            <span className="block truncate text-xs text-text-muted">
                              {division.focus}
                            </span>
                          </span>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </div>

          <Link
            href="/about"
            className={`rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors ${
              pathname === "/about"
                ? "bg-surface-tint text-brand-navy"
                : "text-brand-navy/80 hover:bg-surface-subtle hover:text-brand-navy"
            }`}
          >
            About Us
          </Link>

          <Link
            href="/contact"
            className={`rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors ${
              pathname === "/contact"
                ? "bg-surface-tint text-brand-navy"
                : "text-brand-navy/80 hover:bg-surface-subtle hover:text-brand-navy"
            }`}
          >
            Contact
          </Link>
        </div>

        {/* Desktop CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <Link
            href="/contact"
            className="hidden min-h-[44px] items-center justify-center rounded-full bg-gradient-to-r from-[#20354E] via-[#0C66A8] to-[#6366F1] px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-indigo-500/20 transition-all hover:-translate-y-0.5 hover:shadow-md sm:inline-flex"
          >
            {SITE_CONFIG.ctaPrimary}
          </Link>

          <button
            type="button"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border border-border-subtle text-brand-navy transition-colors hover:bg-surface-subtle lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-border-subtle bg-white px-4 pb-6 pt-4 lg:hidden">
          <div className="space-y-1">
            <Link
              href="/"
              className="block rounded-xl px-3.5 py-2.5 text-base font-semibold text-brand-navy hover:bg-surface-subtle"
            >
              Home
            </Link>
            <Link
              href="/divisions"
              className="block rounded-xl px-3.5 py-2.5 text-base font-semibold text-brand-navy hover:bg-surface-subtle"
            >
              All Six Divisions
            </Link>
            <div className="ml-3 space-y-1 border-l-2 border-brand-ice pl-3">
              {DIVISIONS.map((division) => (
                <Link
                  key={division.slug}
                  href={`/divisions/${division.slug}`}
                  className="block rounded-lg px-2.5 py-2 text-sm font-medium text-text-muted hover:bg-surface-subtle hover:text-brand-navy"
                >
                  {division.number}. {division.shortTitle}
                </Link>
              ))}
            </div>
            <Link
              href="/about"
              className="block rounded-xl px-3.5 py-2.5 text-base font-semibold text-brand-navy hover:bg-surface-subtle"
            >
              About Us
            </Link>
            <Link
              href="/contact"
              className="block rounded-xl px-3.5 py-2.5 text-base font-semibold text-brand-navy hover:bg-surface-subtle"
            >
              Contact & Enquiry
            </Link>
          </div>

          <div className="mt-4 space-y-3 border-t border-border-subtle pt-4">
            <a
              href={SITE_CONFIG.phoneHref}
              className="flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-border-subtle px-4 py-2.5 text-sm font-semibold text-brand-navy"
            >
              <Phone className="h-4 w-4 text-brand-sky-deep" aria-hidden="true" />
              {SITE_CONFIG.phone}
            </a>
            <Link
              href="/contact"
              className="flex min-h-[44px] items-center justify-center rounded-full bg-brand-navy px-5 py-3 text-sm font-semibold text-white"
            >
              {SITE_CONFIG.ctaPrimary}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
