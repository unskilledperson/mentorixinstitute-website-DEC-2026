import Link from "next/link";
import Image from "next/image";
import { Mail, MapPin, Phone, Globe } from "lucide-react";
import { DIVISIONS, SITE_CONFIG } from "@/data/mentorix-content";
import { getDivisionTheme } from "@/data/division-themes";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-gradient-to-br from-[#152436] via-[#20354E] to-[#1E1B4B] text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <Image
                src="/images/mentorix-icon.png"
                alt="Mentorix Institute Emblem"
                width={44}
                height={44}
                sizes="44px"
                className="h-11 w-11 shrink-0 object-contain"
              />
              <div>
                <span className="font-heading block text-lg font-bold tracking-wide text-white">
                  MENTORIX INSTITUTE
                </span>
                <span className="block text-xs font-medium tracking-wide text-brand-ice">
                  {SITE_CONFIG.tagline}
                </span>
              </div>
            </Link>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-brand-ice/90">
              {SITE_CONFIG.heroIntro}
            </p>

            <div className="mt-6 space-y-2.5 text-sm text-brand-ice/90">
              <div className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-brand-sky" aria-hidden="true" />
                <span>{SITE_CONFIG.location} · Serving UAE, GCC & Beyond</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-brand-sky" aria-hidden="true" />
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="transition-colors hover:text-white"
                >
                  {SITE_CONFIG.phone}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-brand-sky" aria-hidden="true" />
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="transition-colors hover:text-white"
                >
                  {SITE_CONFIG.email}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Globe className="h-4 w-4 shrink-0 text-brand-sky" aria-hidden="true" />
                <span>{SITE_CONFIG.brochureDomain}</span>
              </div>
            </div>
          </div>

          {/* Six Services Links */}
          <div className="lg:col-span-5">
            <h2 className="font-heading text-sm font-semibold uppercase tracking-wider text-brand-sky">
              Six Core Services
            </h2>
            <ul className="mt-4 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
              {DIVISIONS.map((division) => {
                const theme = getDivisionTheme(division.number);
                return (
                  <li key={division.slug}>
                    <Link
                      href={`/services/${division.slug}`}
                      className="inline-flex items-center gap-2.5 text-sm text-brand-ice/90 transition-colors hover:text-white"
                    >
                      <span
                        className={`h-2 w-2 shrink-0 rounded-full ${theme.dotColor}`}
                        aria-hidden="true"
                      />
                      <span className="font-mono text-xs font-semibold text-brand-sky">
                        {division.number}
                      </span>
                      <span>{division.title}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Quick Navigation & CTA */}
          <div className="lg:col-span-3">
            <h2 className="font-heading text-sm font-semibold uppercase tracking-wider text-brand-sky">
              Institution
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-brand-ice/90">
              <li>
                <Link href="/" className="transition-colors hover:text-white">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="transition-colors hover:text-white"
                >
                  All Services
                </Link>
              </li>
              <li>
                <Link href="/about" className="transition-colors hover:text-white">
                  About Us & Vision
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="transition-colors hover:text-white"
                >
                  Contact & Enquire Today
                </Link>
              </li>
            </ul>

            <div className="mt-6 rounded-2xl border border-white/15 bg-white/5 p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-brand-sky">
                In-Centre & Online
              </p>
              <p className="mt-1 text-sm text-brand-ice/90">
                Speak with our advisors for a personalised education or training roadmap.
              </p>
              <Link
                href="/contact"
                className="mt-3 inline-flex min-h-[44px] w-full items-center justify-center rounded-full bg-brand-sky px-4 py-2 text-sm font-semibold text-brand-navy transition-colors hover:bg-brand-ice"
              >
                {SITE_CONFIG.ctaPrimary}
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/15 pt-6 text-xs text-brand-ice/75 sm:flex-row sm:items-center">
          <p>
            © {SITE_CONFIG.established} {SITE_CONFIG.brandName}. All rights reserved.{" "}
            {SITE_CONFIG.location}.
          </p>
          <p className="font-medium text-brand-ice">{SITE_CONFIG.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
