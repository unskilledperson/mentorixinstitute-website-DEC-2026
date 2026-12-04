"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { animate } from "animejs";
import { ArrowRight, Compass, Globe2, ShieldCheck, Sparkles } from "lucide-react";
import { ABOUT_CONTENT } from "@/data/mentorix-content";

type PillarKey = "vision" | "mission" | "commitment";

const TABS: { key: PillarKey; label: string }[] = [
  { key: "vision", label: "Our Vision" },
  { key: "mission", label: "Our Mission" },
  { key: "commitment", label: "Our Commitment" },
];

const PRINCIPLE_ACCENTS = [
  "from-sky-400 to-indigo-400",
  "from-emerald-400 to-teal-400",
  "from-amber-400 to-rose-400",
];

function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return true;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function JourneyAndMission() {
  const [activeTab, setActiveTab] = useState<PillarKey>("vision");
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = panelRef.current;
    if (!el || prefersReducedMotion()) return;
    const anim = animate(el, {
      opacity: [0, 1],
      y: [10, 0],
      duration: 340,
      ease: "outCubic",
    });
    return () => {
      anim.pause();
    };
  }, [activeTab]);

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#152436] via-[#20354E] to-[#2E1065] py-16 text-white sm:py-24">
      <div
        className="dark-grid-pattern pointer-events-none absolute inset-0 opacity-60"
        aria-hidden="true"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-12 h-80 w-80 rounded-full bg-sky-500/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 h-96 w-96 rounded-full bg-fuchsia-500/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-1/3 top-0 h-64 w-64 rounded-full bg-emerald-400/15 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Narrative */}
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-sky-300">
              {ABOUT_CONTENT.subheading} · Dubai Hub
            </span>
            <h2 className="font-heading mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {ABOUT_CONTENT.headline}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-sky-100/90">
              {ABOUT_CONTENT.lead}
            </p>
            <p className="mt-4 text-base leading-relaxed text-sky-100/80">
              {ABOUT_CONTENT.reach}
            </p>

            <blockquote className="mt-6 rounded-2xl border border-white/20 bg-white/10 p-5 backdrop-blur-md">
              <p className="font-heading text-lg font-semibold text-white">
                &ldquo;{ABOUT_CONTENT.quote}&rdquo;
              </p>
              <footer className="mt-2 text-xs font-bold uppercase tracking-wider text-sky-300">
                {ABOUT_CONTENT.whoWeAreHeadline}
              </footer>
            </blockquote>

            <div className="mt-6">
              <Link
                href="/about"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-gradient-to-r from-[#69BAF7] to-[#A78BFA] px-6 py-2.5 text-sm font-bold text-[#152436] shadow-lg shadow-sky-500/20 transition-transform hover:-translate-y-0.5"
              >
                Read Full Story & Commitment
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Right Glassmorphic Switcher + Principles */}
          <div className="space-y-6 lg:col-span-7">
            <div className="rounded-3xl border border-white/20 bg-white/10 p-6 shadow-2xl backdrop-blur-xl sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/15 pb-5">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-sky-300">
                    Purpose, Direction and Promise
                  </p>
                  <h3 className="font-heading mt-1 text-xl font-bold text-white">
                    What Guides Mentorix Institute
                  </h3>
                </div>

                <div
                  role="tablist"
                  aria-label="Vision, Mission, and Commitment"
                  className="inline-flex rounded-full border border-white/15 bg-black/25 p-1"
                >
                  {TABS.map((tab) => {
                    const selected = activeTab === tab.key;
                    return (
                      <button
                        key={tab.key}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        onClick={() => setActiveTab(tab.key)}
                        className={`min-h-[38px] cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all sm:text-sm ${
                          selected
                            ? "bg-gradient-to-r from-sky-400 to-indigo-400 text-[#152436] shadow-sm"
                            : "text-sky-100 hover:text-white"
                        }`}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div ref={panelRef} role="tabpanel" className="mt-6">
                {activeTab === "vision" && (
                  <div className="flex items-start gap-4">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-400 to-indigo-500 text-white shadow-md">
                      <Globe2 className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <div>
                      <h4 className="font-heading text-lg font-bold text-white">
                        Our Vision
                      </h4>
                      <p className="mt-2 text-base leading-relaxed text-sky-100/90">
                        {ABOUT_CONTENT.vision}
                      </p>
                    </div>
                  </div>
                )}

                {activeTab === "mission" && (
                  <div className="flex items-start gap-4">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-400 to-fuchsia-500 text-white shadow-md">
                      <Sparkles className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <div>
                      <h4 className="font-heading text-lg font-bold text-white">
                        Our Mission
                      </h4>
                      <p className="mt-2 text-base leading-relaxed text-sky-100/90">
                        {ABOUT_CONTENT.mission}
                      </p>
                    </div>
                  </div>
                )}

                {activeTab === "commitment" && (
                  <div className="flex items-start gap-4">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-400 to-teal-500 text-white shadow-md">
                      <Compass className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <div>
                      <h4 className="font-heading text-lg font-bold text-white">
                        Our Commitment
                      </h4>
                      <p className="font-heading mt-2 text-xl font-bold text-emerald-300">
                        {ABOUT_CONTENT.commitment}
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-sky-100/85">
                        Every student, professional, and corporate client
                        receives transparent advice tailored to their academic
                        background, timeline, and budget.
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* 3 Colorful Principle Cards */}
            <div className="rounded-3xl border border-white/15 bg-black/20 p-6 backdrop-blur-md sm:p-7">
              <div className="flex items-center justify-between gap-2 border-b border-white/15 pb-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-emerald-300">
                    Our Principles
                  </p>
                  <p className="font-heading mt-1 text-lg font-bold text-white">
                    {ABOUT_CONTENT.commitment}
                  </p>
                </div>
                <ShieldCheck
                  className="h-7 w-7 shrink-0 text-emerald-300"
                  aria-hidden="true"
                />
              </div>

              <div className="mt-5 grid gap-4 sm:grid-cols-3">
                {ABOUT_CONTENT.principles.map((principle, idx) => (
                  <div
                    key={principle.title}
                    className="rounded-2xl border border-white/15 bg-white/8 p-4 transition-all hover:-translate-y-0.5 hover:border-white/35 hover:bg-white/12"
                  >
                    <span
                      className={`inline-block rounded-full bg-gradient-to-r px-2.5 py-0.5 text-[11px] font-bold text-[#152436] ${
                        PRINCIPLE_ACCENTS[idx % PRINCIPLE_ACCENTS.length]
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    <h4 className="font-heading mt-2.5 text-sm font-bold text-white">
                      {principle.title}
                    </h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-sky-100/85">
                      {principle.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
