"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { animate, stagger } from "animejs";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { DIVISIONS, SITE_CONFIG } from "@/data/mentorix-content";
import { getDivisionTheme } from "@/data/division-themes";
import { DivisionIcon } from "@/components/ui/DivisionIcon";

type FilterKey = "all" | "academic" | "global" | "career";

const FILTERS: { key: FilterKey; label: string; slugs?: string[] }[] = [
  { key: "all", label: "All Six Divisions" },
  {
    key: "academic",
    label: "School & University",
    slugs: [
      "school-tuition-support",
      "university-admissions-distance-education",
    ],
  },
  {
    key: "global",
    label: "Languages & Attestation",
    slugs: [
      "language-training-study-abroad",
      "attestation-equivalency-services",
    ],
  },
  {
    key: "career",
    label: "Corporate & Logistics",
    slugs: [
      "professional-corporate-courses",
      "logistics-supply-chain-training",
    ],
  },
];

function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function DivisionsIndexAnimated() {
  const [filter, setFilter] = useState<FilterKey>("all");
  const listRef = useRef<HTMLDivElement>(null);

  const activeFilterObj = FILTERS.find((f) => f.key === filter);
  const visibleDivisions =
    filter === "all" || !activeFilterObj?.slugs
      ? DIVISIONS
      : DIVISIONS.filter((d) => activeFilterObj.slugs!.includes(d.slug));

  useEffect(() => {
    const el = listRef.current;
    if (!el || prefersReducedMotion()) return;
    const cards = el.querySelectorAll("[data-div-index-card]");
    if (!cards.length) return;

    const anim = animate(cards, {
      opacity: [0, 1],
      y: [20, 0],
      duration: 480,
      delay: stagger(80),
      ease: "outCubic",
    });

    return () => {
      anim.pause();
    };
  }, [filter]);

  return (
    <>
      <section className="relative overflow-hidden border-b border-border-subtle bg-gradient-to-br from-[#F0F9FF] via-white to-[#FDF4FF] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <span className="inline-flex rounded-full bg-gradient-to-r from-sky-100 via-violet-100 to-rose-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-navy">
                Our Six Divisions of Excellence
              </span>
              <h1 className="font-heading mt-3 max-w-3xl text-3xl font-bold tracking-tight text-brand-navy sm:text-5xl">
                A Complete Pathway,{" "}
                <span className="bg-gradient-to-r from-[#0C66A8] via-[#7C3AED] to-[#EC4899] bg-clip-text text-transparent">
                  Under One Institution
                </span>
              </h1>
              <p className="mt-4 max-w-3xl text-base leading-relaxed text-text-muted sm:text-lg">
                From school tuition to international university admission,
                credential attestation, language training, professional
                certification and corporate development, each division has its
                own dedicated specialists and roadmap.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Filter Divisions"
              className="flex flex-wrap gap-2"
            >
              {FILTERS.map((item) => {
                const active = filter === item.key;
                return (
                  <button
                    key={item.key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(item.key)}
                    className={`min-h-[42px] cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                      active
                        ? "bg-gradient-to-r from-[#20354E] via-[#0C66A8] to-[#6366F1] text-white shadow-md"
                        : "border border-border-subtle bg-white text-brand-navy hover:border-indigo-300"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-20">
        <div
          ref={listRef}
          className="mx-auto max-w-7xl space-y-8 px-4 sm:px-6 lg:px-8"
        >
          {visibleDivisions.map((division) => {
            const theme = getDivisionTheme(division.number);
            return (
              <article
                key={division.slug}
                data-div-index-card
                className={`relative overflow-hidden rounded-3xl border border-border-subtle p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-xl sm:p-8 lg:p-10 ${theme.cardTint} ${theme.borderHover}`}
              >
                <div
                  className={`absolute left-0 right-0 top-0 h-1.5 ${theme.topBar}`}
                  aria-hidden="true"
                />
                <div className="grid gap-8 pt-1 lg:grid-cols-12">
                  <div className="lg:col-span-7">
                    <div className="flex flex-wrap items-center gap-3">
                      <span
                        className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl shadow-sm ${theme.gradientBg}`}
                      >
                        <DivisionIcon
                          number={division.number}
                          className="h-5 w-5"
                        />
                      </span>
                      <span
                        className={`rounded-full border px-3 py-1 text-xs font-bold tracking-wider ${theme.pillClass}`}
                      >
                        DIVISION {division.number}
                      </span>
                      <span className={`text-xs font-bold ${theme.accentText}`}>
                        {division.audience}
                      </span>
                    </div>

                    <h2 className="font-heading mt-4 text-2xl font-bold text-brand-navy sm:text-3xl">
                      {division.title}
                    </h2>
                    <p className={`mt-1.5 text-sm font-bold ${theme.accentText}`}>
                      {division.headline}
                    </p>
                    <p className="mt-4 text-base leading-relaxed text-text-muted">
                      {division.summary}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {division.highlights.map((item) => (
                        <span
                          key={item}
                          className={`rounded-full border px-3 py-1 text-xs font-semibold ${theme.pillClass}`}
                        >
                          {item}
                        </span>
                      ))}
                    </div>

                    <div className="mt-7 flex flex-wrap gap-3">
                      <Link
                        href={`/divisions/${division.slug}`}
                        className={`inline-flex min-h-[44px] items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold shadow-sm transition-transform hover:scale-105 ${theme.gradientBg}`}
                      >
                        Open Division Page
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                      <Link
                        href={`/contact?division=${division.slug}`}
                        className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-brand-navy/20 bg-white px-6 py-2.5 text-sm font-semibold text-brand-navy transition-colors hover:bg-surface-subtle"
                      >
                        {SITE_CONFIG.ctaPrimary}
                      </Link>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-white/80 bg-white/90 p-6 shadow-xs lg:col-span-5">
                    <h3
                      className={`font-heading text-sm font-bold uppercase tracking-wider ${theme.accentText}`}
                    >
                      {division.flagshipTitle}
                    </h3>
                    <ul className="mt-4 space-y-4">
                      {division.flagshipPrograms.map((prog) => (
                        <li key={prog.title} className="flex items-start gap-3">
                          <CheckCircle2
                            className={`mt-0.5 h-5 w-5 shrink-0 ${theme.accentText}`}
                            aria-hidden="true"
                          />
                          <div>
                            <p className="text-sm font-bold text-brand-navy">
                              {prog.title}
                            </p>
                            <p className="mt-0.5 text-xs leading-relaxed text-text-muted">
                              {prog.description}
                            </p>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </>
  );
}
