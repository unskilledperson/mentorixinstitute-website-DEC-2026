"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { animate, stagger } from "animejs";
import { ArrowRight, CheckCircle2, ChevronDown } from "lucide-react";
import { DIVISIONS } from "@/data/mentorix-content";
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
  if (typeof window === "undefined") return true;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function DivisionsShowcase() {
  const [filter, setFilter] = useState<FilterKey>("all");
  const [expandedSlug, setExpandedSlug] = useState<string | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const activeFilterObj = FILTERS.find((f) => f.key === filter);
  const visibleDivisions =
    filter === "all" || !activeFilterObj?.slugs
      ? DIVISIONS
      : DIVISIONS.filter((d) => activeFilterObj.slugs!.includes(d.slug));

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid || prefersReducedMotion()) return;
    const cards = grid.querySelectorAll("[data-division-card]");
    if (!cards.length) return;

    const anim = animate(cards, {
      opacity: [0, 1],
      y: [18, 0],
      scale: [0.97, 1],
      duration: 450,
      delay: stagger(60),
      ease: "outCubic",
    });

    return () => {
      anim.pause();
    };
  }, [filter]);

  return (
    <section
      id="divisions"
      className="relative bg-gradient-to-b from-white via-[#F8FAFC] to-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-sky-100 via-violet-100 to-rose-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-navy">
              Our Six Divisions of Excellence
            </span>
            <h2 className="font-heading mt-3 text-3xl font-bold tracking-tight text-brand-navy sm:text-4xl">
              A Complete Pathway,{" "}
              <span className="bg-gradient-to-r from-[#0C66A8] via-[#7C3AED] to-[#E11D48] bg-clip-text text-transparent">
                Under One Institution
              </span>
            </h2>
            <p className="mt-3 text-base leading-relaxed text-text-muted sm:text-lg">
              Each division carries its own specialist team, global standards,
              and tailored roadmap—filter by your goal or preview programmes
              inline.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter Mentorix Divisions"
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
                      ? "bg-gradient-to-r from-[#20354E] via-[#0C66A8] to-[#6366F1] text-white shadow-md shadow-indigo-500/20"
                      : "border border-border-subtle bg-white text-brand-navy hover:border-indigo-300 hover:bg-indigo-50/50"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        <div
          ref={gridRef}
          className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {visibleDivisions.map((division) => {
            const theme = getDivisionTheme(division.number);
            const isExpanded = expandedSlug === division.slug;
            return (
              <article
                key={division.slug}
                data-division-card
                onMouseMove={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  e.currentTarget.style.setProperty(
                    "--mx",
                    `${e.clientX - rect.left}px`
                  );
                  e.currentTarget.style.setProperty(
                    "--my",
                    `${e.clientY - rect.top}px`
                  );
                  e.currentTarget.style.setProperty(
                    "--spot",
                    theme.spotlightRgba
                  );
                }}
                className={`group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-border-subtle p-6 shadow-sm transition-all duration-200 hover:-translate-y-1.5 hover:shadow-[0_20px_44px_rgba(32,53,78,0.11)] ${theme.cardTint} ${theme.borderHover}`}
                style={{
                  backgroundImage:
                    "radial-gradient(380px circle at var(--mx, 50%) var(--my, 0%), var(--spot, rgba(105, 186, 247, 0.16)), transparent 70%)",
                }}
              >
                {/* Colorful top accent bar */}
                <div
                  className={`absolute left-0 right-0 top-0 h-1.5 ${theme.topBar}`}
                  aria-hidden="true"
                />

                <div>
                  <div className="flex items-center justify-between pt-1">
                    <span
                      className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl shadow-sm transition-transform duration-200 group-hover:scale-105 ${theme.gradientBg}`}
                    >
                      <DivisionIcon
                        number={division.number}
                        className="h-5 w-5"
                      />
                    </span>
                    <span
                      className={`font-heading rounded-full border px-3 py-1 text-xs font-bold tracking-wider ${theme.pillClass}`}
                    >
                      DIVISION {division.number}
                    </span>
                  </div>

                  <h3 className="font-heading mt-5 text-xl font-bold text-brand-navy">
                    {division.title}
                  </h3>
                  <p className={`mt-1.5 text-sm font-bold ${theme.accentText}`}>
                    {division.focus}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-text-muted">
                    {division.summary}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {division.highlights.slice(0, 4).map((tag) => (
                      <span
                        key={tag}
                        className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${theme.pillClass}`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5">
                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      onClick={() =>
                        setExpandedSlug(isExpanded ? null : division.slug)
                      }
                      className={`inline-flex cursor-pointer items-center gap-1.5 text-xs font-bold uppercase tracking-wider ${theme.accentText} hover:opacity-80`}
                    >
                      {isExpanded
                        ? `Hide ${division.flagshipTitle}`
                        : `Preview ${division.flagshipPrograms.length} ${division.flagshipTitle}`}
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-200 ${
                          isExpanded ? "rotate-180" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    {isExpanded && (
                      <ul className="mt-3 space-y-2 rounded-2xl border border-white/80 bg-white/90 p-3.5 shadow-xs">
                        {division.flagshipPrograms.map((prog) => (
                          <li
                            key={prog.title}
                            className="flex items-start gap-2 text-xs text-brand-navy"
                          >
                            <CheckCircle2
                              className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${theme.accentText}`}
                              aria-hidden="true"
                            />
                            <span>
                              <strong className="font-semibold">
                                {prog.title}:
                              </strong>{" "}
                              <span className="text-text-muted">
                                {prog.description}
                              </span>
                            </span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-border-subtle/80 pt-4">
                  <Link
                    href={`/divisions/${division.slug}`}
                    className={`inline-flex items-center gap-1.5 text-sm font-bold transition-colors ${theme.accentText} hover:underline`}
                  >
                    Explore Division {division.number}
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                  <Link
                    href={`/contact?division=${division.slug}`}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-bold shadow-2xs transition-transform hover:scale-105 ${theme.gradientBg}`}
                  >
                    Enquire
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
