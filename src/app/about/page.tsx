import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Globe2, ShieldCheck, Sparkles } from "lucide-react";
import {
  ABOUT_CONTENT,
  ADVANTAGE_PILLARS,
  SITE_CONFIG,
} from "@/data/mentorix-content";

export const metadata: Metadata = {
  title: "About Us — Vision, Mission & Commitment",
  description:
    "Learn about Mentorix Institute in Dubai: our simple belief that every learner deserves a guide, our vision, mission, principles, and six specialist services.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About Us — Vision, Mission & Commitment | Mentorix Institute",
    description:
      "Learn about Mentorix Institute in Dubai: our simple belief that every learner deserves a guide, our vision, mission, principles, and six specialist services.",
    url: "/about",
    images: ["/images/og-cover.png"],
  },
};

export default function AboutPage() {
  return (
    <>
      {/* Header */}
      <section className="border-b border-border-subtle bg-surface-subtle py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-brand-sky-deep">
            {ABOUT_CONTENT.subheading} · {SITE_CONFIG.location}
          </p>
          <h1 className="font-heading mt-2 max-w-3xl text-3xl font-bold tracking-tight text-brand-navy sm:text-5xl">
            {ABOUT_CONTENT.headline}
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-text-muted sm:text-lg">
            {ABOUT_CONTENT.lead}
          </p>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-text-muted">
            {ABOUT_CONTENT.reach}
          </p>
        </div>
      </section>

      {/* Who We Are */}
      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-wider text-brand-sky-deep">
                Who We Are
              </p>
              <h2 className="font-heading mt-2 text-3xl font-bold text-brand-navy">
                {ABOUT_CONTENT.whoWeAreHeadline}
              </h2>
              <div className="mt-5 space-y-4 text-base leading-relaxed text-text-muted">
                {ABOUT_CONTENT.whoWeAreParagraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-brand-ice bg-brand-navy p-8 text-white shadow-sm">
                <p className="text-xs font-semibold uppercase tracking-wider text-brand-sky">
                  Our Guiding Conviction
                </p>
                <p className="font-heading mt-3 text-2xl font-bold leading-snug">
                  &ldquo;{ABOUT_CONTENT.quote}&rdquo;
                </p>
                <p className="mt-5 border-t border-white/15 pt-4 text-sm text-brand-ice">
                  Established {SITE_CONFIG.established} · {SITE_CONFIG.location} ·{" "}
                  {SITE_CONFIG.tagline}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision, Mission, Principles */}
      <section className="border-y border-border-subtle bg-surface-subtle py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-brand-sky-deep">
              Vision, Mission & Commitment
            </p>
            <h2 className="font-heading mt-2 text-3xl font-bold text-brand-navy">
              {ABOUT_CONTENT.visionMissionHeadline}
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-border-subtle bg-white p-7 shadow-sm">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-ice/50 text-brand-navy">
                <Globe2 className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="font-heading mt-4 text-xl font-bold text-brand-navy">
                Our Vision
              </h3>
              <p className="mt-3 text-base leading-relaxed text-text-muted">
                {ABOUT_CONTENT.vision}
              </p>
            </div>

            <div className="rounded-2xl border border-border-subtle bg-white p-7 shadow-sm">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-sky/30 text-brand-navy">
                <Sparkles className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="font-heading mt-4 text-xl font-bold text-brand-navy">
                Our Mission
              </h3>
              <p className="mt-3 text-base leading-relaxed text-text-muted">
                {ABOUT_CONTENT.mission}
              </p>
            </div>
          </div>

          <div className="mt-6 rounded-2xl border border-border-subtle bg-white p-7 shadow-sm">
            <div className="flex flex-wrap items-center gap-3">
              <ShieldCheck
                className="h-6 w-6 text-brand-sky-deep"
                aria-hidden="true"
              />
              <h3 className="font-heading text-xl font-bold text-brand-navy">
                Our Commitment: {ABOUT_CONTENT.commitment}
              </h3>
            </div>
            <div className="mt-6 grid gap-6 sm:grid-cols-3">
              {ABOUT_CONTENT.principles.map((p) => (
                <div
                  key={p.title}
                  className="rounded-xl border border-border-subtle bg-surface-subtle p-5"
                >
                  <h4 className="font-heading text-base font-bold text-brand-navy">
                    {p.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-text-muted">
                    {p.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mentorix Advantage + Closing Statement */}
      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-3xl font-bold text-brand-navy">
            The Mentorix Advantage
          </h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {ADVANTAGE_PILLARS.map((pillar, index) => (
              <div
                key={pillar.title}
                className="rounded-2xl border border-border-subtle bg-surface-subtle/60 p-6"
              >
                <span className="font-heading text-xs font-bold text-brand-sky-deep">
                  0{index + 1}
                </span>
                <h3 className="font-heading mt-2 text-lg font-bold text-brand-navy">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-text-muted">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-14 rounded-3xl bg-brand-navy p-8 text-white sm:p-12">
            <h2 className="font-heading text-2xl font-bold sm:text-3xl">
              {ABOUT_CONTENT.closingHeadline}
            </h2>
            <div className="mt-4 max-w-3xl space-y-4 text-sm leading-relaxed text-brand-ice/90 sm:text-base">
              {ABOUT_CONTENT.closingParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <p className="font-heading mt-6 text-lg font-semibold text-brand-sky">
              {ABOUT_CONTENT.closingHighlight}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-brand-sky px-6 py-2.5 text-sm font-semibold text-brand-navy transition-colors hover:bg-brand-ice"
              >
                {SITE_CONFIG.ctaPrimary}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/services"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-white/25 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                Explore Services
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
