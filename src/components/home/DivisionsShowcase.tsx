"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ChevronDown } from "lucide-react";
import {
  DIVISIONS,
  SERVICE_FILTERS,
  type ServiceFilterKey,
} from "@/data/mentorix-content";
import { getDivisionTheme } from "@/data/division-themes";
import { DivisionIcon } from "@/components/ui/DivisionIcon";
import { animateStaggerElements, prefersReducedMotion } from "@/lib/motion";

export function DivisionsShowcase() {
  const [filter, setFilter] = useState<ServiceFilterKey>("all");
  const [expandedSlug, setExpandedSlug] = useState<string | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const didMountRef = useRef(false);
  const canTiltRef = useRef(false);
  const tiltRafRef = useRef(0);

  const activeFilterObj = SERVICE_FILTERS.find((f) => f.key === filter);
  const visibleDivisions =
    filter === "all" || !activeFilterObj?.slugs
      ? DIVISIONS
      : DIVISIONS.filter((d) => activeFilterObj.slugs!.includes(d.slug));

  useEffect(() => {
    canTiltRef.current =
      typeof window !== "undefined" &&
      !prefersReducedMotion() &&
      window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    return () => {
      if (tiltRafRef.current) window.cancelAnimationFrame(tiltRafRef.current);
    };
  }, []);

  useEffect(() => {
    if (!didMountRef.current) {
      didMountRef.current = true;
      return;
    }
    const grid = gridRef.current;
    if (!grid) return;
    const cards = grid.querySelectorAll<HTMLElement>("[data-division-card]");
    const anims = animateStaggerElements(cards, {
      y: 20,
      scale: 0.96,
      duration: 440,
      staggerMs: 55,
    });
    return () => {
      anims.forEach((a) => a.cancel());
    };
  }, [filter]);

  return (
    <section
      id="services"
      className="relative bg-gradient-to-b from-white via-[#F6F8FC] to-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-sky-100 via-violet-100 to-rose-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-navy">
              Our Six Core Services
            </span>
            <h2 className="font-heading mt-3 text-3xl font-bold tracking-tight text-brand-navy sm:text-4xl">
              A Complete Pathway,{" "}
              <span className="bg-gradient-to-r from-[#0C66A8] via-[#7C3AED] to-[#E11D48] bg-clip-text text-transparent">
                Under One Institution
              </span>
            </h2>
            <p className="mt-3 text-base leading-relaxed text-text-muted sm:text-lg">
              Filter by your goal, preview flagship programmes inline, or open
              each service&rsquo;s dedicated page.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter Mentorix Services"
            className="flex flex-wrap gap-2"
          >
            {SERVICE_FILTERS.map((item) => {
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
          className="mt-12 grid gap-7 md:grid-cols-2 lg:grid-cols-3"
        >
          {visibleDivisions.map((division) => {
            const theme = getDivisionTheme(division.number);
            const isExpanded = expandedSlug === division.slug;
            return (
              <div
                key={division.slug}
                data-division-card
                onMouseMove={(e) => {
                  if (!canTiltRef.current) return;
                  const el = e.currentTarget;
                  const clientX = e.clientX;
                  const clientY = e.clientY;
                  if (tiltRafRef.current) {
                    window.cancelAnimationFrame(tiltRafRef.current);
                  }
                  tiltRafRef.current = window.requestAnimationFrame(() => {
                    const rect = el.getBoundingClientRect();
                    const px = (clientX - rect.left) / rect.width;
                    const py = (clientY - rect.top) / rect.height;
                    el.style.setProperty("--mx", `${clientX - rect.left}px`);
                    el.style.setProperty("--my", `${clientY - rect.top}px`);
                    const rx = (0.5 - py) * 5.5;
                    const ry = (px - 0.5) * 6.5;
                    el.style.transform = `perspective(950px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-4px)`;
                  });
                }}
                onMouseLeave={(e) => {
                  if (!canTiltRef.current) return;
                  if (tiltRafRef.current) {
                    window.cancelAnimationFrame(tiltRafRef.current);
                    tiltRafRef.current = 0;
                  }
                  e.currentTarget.style.transform =
                    "perspective(950px) rotateX(0deg) rotateY(0deg) translateY(0px)";
                }}
                className="group relative rounded-[1.75rem] bg-gradient-to-br from-slate-200/80 via-white to-slate-200/80 p-[1.5px] shadow-[0_10px_30px_rgba(32,53,78,0.06)] transition-all duration-300 ease-out hover:shadow-[0_24px_54px_rgba(32,53,78,0.14)]"
              >
                {/* Animated gradient border reveal on hover */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 rounded-[1.75rem] opacity-0 transition-opacity duration-300 group-hover:opacity-100 ${theme.topBar}`}
                />

                <article
                  className={`relative flex h-full flex-col justify-between overflow-hidden rounded-[calc(1.75rem-1.5px)] p-6 sm:p-7 ${theme.cardTint}`}
                  style={{
                    backgroundImage:
                      "radial-gradient(380px circle at var(--mx, 50%) var(--my, 0%), var(--spot, rgba(105, 186, 247, 0.2)), transparent 70%)",
                  }}
                >
                  {/* Translucent watermark numeral */}
                  <span
                    aria-hidden="true"
                    className={`font-heading pointer-events-none absolute -right-2 -top-4 select-none text-[6.2rem] font-bold leading-none opacity-[0.06] transition-transform duration-300 group-hover:scale-110 ${theme.accentText}`}
                  >
                    {division.number}
                  </span>

                  {/* Hover diagonal gloss sweep */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-full bg-gradient-to-r from-transparent via-white/40 to-transparent opacity-0 transition-all duration-700 group-hover:translate-x-full group-hover:opacity-100"
                    style={{ transform: "skewX(-20deg) translateX(-80%)" }}
                  />

                  <div className="relative z-10">
                    <div className="flex items-center justify-between">
                      <span
                        className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl shadow-md transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3 ${theme.gradientBg}`}
                      >
                        <DivisionIcon
                          number={division.number}
                          className="h-5 w-5"
                        />
                      </span>
                      <span
                        className={`font-heading rounded-full border px-3 py-1 text-xs font-bold tracking-wider backdrop-blur-sm ${theme.pillClass}`}
                      >
                        SERVICE {division.number}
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
                          className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold backdrop-blur-xs ${theme.pillClass}`}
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
                        <ul className="mt-3 space-y-2 rounded-2xl border border-white/90 bg-white/95 p-3.5 shadow-sm">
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

                  <div className="relative z-10 mt-6 flex items-center justify-between border-t border-border-subtle/80 pt-4">
                    <Link
                      href={`/services/${division.slug}`}
                      className={`inline-flex items-center gap-1.5 text-sm font-bold transition-colors ${theme.accentText} hover:underline`}
                    >
                      Open Service {division.number}
                      <ArrowRight
                        className="h-4 w-4 transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                    <Link
                      href={`/contact?service=${division.slug}`}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-bold shadow-xs transition-transform hover:scale-105 ${theme.gradientBg}`}
                    >
                      Enquire
                    </Link>
                  </div>
                </article>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
