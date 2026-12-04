"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { animate, createTimeline, stagger, svg } from "animejs";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  MapPin,
  Phone,
  Sparkles,
} from "lucide-react";
import type { Division } from "@/data/mentorix-content";
import { SITE_CONFIG } from "@/data/mentorix-content";
import { getDivisionTheme } from "@/data/division-themes";
import { DivisionIcon } from "@/components/ui/DivisionIcon";

function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function DivisionDetailAnimated({
  division,
  otherDivisions,
}: {
  division: Division;
  otherDivisions: Division[];
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const [selectedProgramIdx, setSelectedProgramIdx] = useState(0);

  const theme = getDivisionTheme(division.number);
  const selectedProgram = division.flagshipPrograms[selectedProgramIdx];

  useEffect(() => {
    const el = rootRef.current;
    if (!el || prefersReducedMotion()) return;

    const tl = createTimeline({
      defaults: { ease: "outCubic" },
    });

    const heroItems = el.querySelectorAll("[data-div-hero]");
    if (heroItems.length) {
      tl.add(heroItems, {
        opacity: [0, 1],
        y: [20, 0],
        duration: 560,
        delay: stagger(75),
      });
    }

    const archPaths = el.querySelectorAll("[data-div-arch]");
    if (archPaths.length) {
      tl.add(
        svg.createDrawable(archPaths),
        {
          draw: ["0 0", "0 1"],
          duration: 1200,
          delay: stagger(160),
          ease: "inOutQuart",
        },
        100
      );
    }

    const progCards = el.querySelectorAll("[data-prog-card]");
    if (progCards.length) {
      animate(progCards, {
        opacity: [0, 1],
        y: [18, 0],
        scale: [0.98, 1],
        duration: 520,
        delay: stagger(90, { start: 220 }),
        ease: "outCubic",
      });
    }

    return () => {
      tl.pause();
    };
  }, [division.slug]);

  useEffect(() => {
    const panel = previewRef.current;
    if (!panel || prefersReducedMotion()) return;
    const anim = animate(panel, {
      opacity: [0, 1],
      y: [8, 0],
      duration: 300,
      ease: "outCubic",
    });
    return () => {
      anim.pause();
    };
  }, [selectedProgramIdx]);

  return (
    <div ref={rootRef}>
      {/* Animated Color-Themed Hero */}
      <section
        className={`relative overflow-hidden border-b border-border-subtle py-12 sm:py-18 ${theme.cardTint}`}
      >
        <div
          className={`absolute left-0 right-0 top-0 h-1.5 ${theme.topBar}`}
          aria-hidden="true"
        />

        {/* Animated Mentorix Two-Arch SVG Backdrop */}
        <svg
          aria-hidden="true"
          viewBox="0 0 520 340"
          fill="none"
          className="pointer-events-none absolute -right-8 top-4 hidden h-[340px] w-[520px] opacity-25 lg:block"
        >
          <path
            data-div-arch
            d="M60 240 L145 155 Q185 115 225 155 L255 185 L255 300"
            stroke="#69BAF7"
            strokeWidth="30"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            data-div-arch
            d="M235 190 L295 130 Q335 90 375 130 L405 160 L405 300"
            stroke="#20354E"
            strokeWidth="30"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" data-div-hero className="mb-6">
            <ol className="flex flex-wrap items-center gap-2 text-xs font-semibold text-text-muted">
              <li>
                <Link href="/" className="hover:text-brand-navy">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/divisions" className="hover:text-brand-navy">
                  Divisions
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-brand-navy" aria-current="page">
                {division.number}. {division.shortTitle}
              </li>
            </ol>
          </nav>

          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <div
                data-div-hero
                className={`inline-flex items-center gap-2.5 rounded-full border px-4 py-1.5 text-xs font-bold uppercase tracking-wider ${theme.pillClass}`}
              >
                <DivisionIcon number={division.number} className="h-4 w-4" />
                Division {division.number} · {division.audience}
              </div>

              <h1
                data-div-hero
                className="font-heading mt-4 text-3xl font-bold tracking-tight text-brand-navy sm:text-5xl"
              >
                {division.title}
              </h1>

              <p
                data-div-hero
                className={`mt-3 text-lg font-bold ${theme.accentText}`}
              >
                {division.headline}
              </p>

              <p
                data-div-hero
                className="mt-5 max-w-3xl text-base leading-relaxed text-text-muted sm:text-lg"
              >
                {division.summary}
              </p>

              <div data-div-hero className="mt-6 flex flex-wrap gap-2">
                {division.highlights.map((tag) => (
                  <span
                    key={tag}
                    className={`rounded-full border px-3.5 py-1 text-xs font-semibold ${theme.pillClass}`}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div data-div-hero className="lg:col-span-4">
              <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#152436] via-[#20354E] to-[#1E1B4B] p-6 text-white shadow-xl">
                <div
                  className={`absolute left-0 right-0 top-0 h-1 ${theme.topBar}`}
                  aria-hidden="true"
                />
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-sky-300">
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                  Personalised Roadmap
                </div>
                <h2 className="font-heading mt-2 text-xl font-bold">
                  Speak With a Division {division.number} Advisor
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-brand-ice/90">
                  Available in-centre in Dubai and live online across the UAE,
                  GCC and internationally.
                </p>

                <div className="mt-5 flex items-center gap-2 text-xs font-medium text-sky-200">
                  <MapPin className="h-4 w-4 shrink-0 text-emerald-300" aria-hidden="true" />
                  {SITE_CONFIG.location} · {SITE_CONFIG.deliveryModes.join(" & ")}
                </div>

                <div className="mt-6 space-y-3">
                  <Link
                    href={`/contact?division=${division.slug}`}
                    className={`inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold shadow-sm transition-transform hover:scale-[1.02] ${theme.gradientBg}`}
                  >
                    Enquire About Division {division.number}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <a
                    href={SITE_CONFIG.phoneHref}
                    className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full border border-white/25 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
                  >
                    <Phone className="h-4 w-4 text-sky-300" aria-hidden="true" />
                    {SITE_CONFIG.phone}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Animated Flagship Programmes */}
      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p
                className={`text-xs font-bold uppercase tracking-wider ${theme.accentText}`}
              >
                Division {division.number} Offerings
              </p>
              <h2 className="font-heading mt-2 text-2xl font-bold text-brand-navy sm:text-3xl">
                {division.flagshipTitle}
              </h2>
            </div>
            <p className="text-sm text-text-muted">
              Select a programme card below to focus its pathway details.
            </p>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {division.flagshipPrograms.map((program, idx) => {
              const isSelected = idx === selectedProgramIdx;
              return (
                <button
                  key={program.title}
                  type="button"
                  data-prog-card
                  onClick={() => setSelectedProgramIdx(idx)}
                  aria-pressed={isSelected}
                  className={`group flex cursor-pointer flex-col justify-between rounded-3xl border p-6 text-left transition-all duration-200 hover:-translate-y-1 ${
                    isSelected
                      ? `border-transparent ring-2 ring-brand-navy shadow-lg ${theme.cardTint}`
                      : "border-border-subtle bg-surface-subtle/60 hover:border-brand-sky hover:bg-white"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span
                        className={`inline-flex h-10 w-10 items-center justify-center rounded-xl transition-transform group-hover:scale-105 ${theme.gradientBg}`}
                      >
                        <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span
                        className={`rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${theme.pillClass}`}
                      >
                        0{idx + 1}
                      </span>
                    </div>
                    <h3 className="font-heading mt-4 text-lg font-bold text-brand-navy">
                      {program.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-text-muted">
                      {program.description}
                    </p>
                  </div>

                  <span
                    className={`mt-6 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider ${theme.accentText}`}
                  >
                    {isSelected ? "Selected Pathway" : "Inspect Pathway"}
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </button>
              );
            })}
          </div>

          {/* Focused Programme Action Banner */}
          {selectedProgram && (
            <div
              ref={previewRef}
              className={`mt-8 flex flex-col items-start justify-between gap-6 rounded-3xl border border-border-subtle p-6 shadow-sm sm:flex-row sm:items-center sm:p-8 ${theme.cardTint}`}
            >
              <div className="max-w-2xl">
                <span
                  className={`inline-block rounded-full border px-3 py-0.5 text-xs font-bold ${theme.pillClass}`}
                >
                  Selected {division.shortTitle} Programme
                </span>
                <h3 className="font-heading mt-2 text-xl font-bold text-brand-navy">
                  {selectedProgram.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-text-muted">
                  {selectedProgram.description}
                </p>
              </div>
              <Link
                href={`/contact?division=${division.slug}`}
                className={`inline-flex min-h-[46px] shrink-0 items-center gap-2 rounded-full px-6 py-2.5 text-sm font-bold shadow-sm transition-transform hover:scale-105 ${theme.gradientBg}`}
              >
                Enquire for This Programme
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          )}

          {/* Other Divisions */}
          <div className="mt-16 border-t border-border-subtle pt-12">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h2 className="font-heading text-xl font-bold text-brand-navy">
                Explore Other Mentorix Divisions
              </h2>
              <Link
                href="/divisions"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-sky-deep hover:underline"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                All Six Divisions
              </Link>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {otherDivisions.map((other) => {
                const otherTheme = getDivisionTheme(other.number);
                return (
                  <Link
                    key={other.slug}
                    href={`/divisions/${other.slug}`}
                    className={`group rounded-2xl border border-border-subtle p-4 transition-all hover:-translate-y-1 hover:shadow-md ${otherTheme.cardTint} ${otherTheme.borderHover}`}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className={`font-heading text-xs font-bold ${otherTheme.accentText}`}
                      >
                        DIVISION {other.number}
                      </span>
                      <ArrowRight
                        className={`h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 ${otherTheme.accentText}`}
                        aria-hidden="true"
                      />
                    </div>
                    <p className="font-heading mt-2 text-sm font-bold text-brand-navy">
                      {other.shortTitle}
                    </p>
                    <p className="mt-1 line-clamp-2 text-xs text-text-muted">
                      {other.focus}
                    </p>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
