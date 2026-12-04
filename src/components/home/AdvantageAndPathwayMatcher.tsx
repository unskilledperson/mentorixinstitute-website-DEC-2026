"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { animate } from "animejs";
import { ArrowRight, Check, Compass, MapPin } from "lucide-react";
import { ADVANTAGE_PILLARS, DIVISIONS } from "@/data/mentorix-content";
import { getDivisionTheme } from "@/data/division-themes";
import { StaggerReveal } from "@/components/animations/AnimeMotion";

interface PersonaOption {
  id: string;
  label: string;
  subtitle: string;
  recommendedSlugs: string[];
  note: string;
  badgeGradient: string;
}

const PERSONAS: PersonaOption[] = [
  {
    id: "school",
    label: "School Student (Grades 7–12)",
    subtitle: "British, IB, American, CBSE or ICSE",
    recommendedSlugs: [
      "school-tuition-support",
      "university-admissions-distance-education",
    ],
    note: "Build subject mastery now and connect seamlessly into university applications.",
    badgeGradient: "from-rose-500 to-pink-600",
  },
  {
    id: "abroad",
    label: "University & Study Abroad",
    subtitle: "Admissions, IELTS & Student Visas",
    recommendedSlugs: [
      "university-admissions-distance-education",
      "language-training-study-abroad",
    ],
    note: "Shortlist universities across UAE, UK, USA, Canada, Australia & Europe alongside IELTS/TOEFL coaching.",
    badgeGradient: "from-sky-500 to-indigo-600",
  },
  {
    id: "attestation",
    label: "Credential Verification",
    subtitle: "UAE MOE, MOFA & Embassies",
    recommendedSlugs: ["attestation-equivalency-services"],
    note: "Accurate document attestation and degree equivalency for UAE & GCC employment or study.",
    badgeGradient: "from-emerald-500 to-teal-600",
  },
  {
    id: "corporate",
    label: "Professional / Corporate Team",
    subtitle: "AI Tools, Leadership & Logistics",
    recommendedSlugs: [
      "professional-corporate-courses",
      "logistics-supply-chain-training",
    ],
    note: "Flexible on-site, live online, or blended upskilling in Digital Marketing, AI, Leadership, and Supply Chain.",
    badgeGradient: "from-violet-600 to-fuchsia-600",
  },
];

const PILLAR_THEMES = [
  {
    badge: "bg-gradient-to-br from-sky-500 to-indigo-600",
    card: "from-sky-50/80 to-white border-sky-200/80",
  },
  {
    badge: "bg-gradient-to-br from-violet-500 to-fuchsia-600",
    card: "from-violet-50/80 to-white border-violet-200/80",
  },
  {
    badge: "bg-gradient-to-br from-emerald-500 to-teal-600",
    card: "from-emerald-50/80 to-white border-emerald-200/80",
  },
  {
    badge: "bg-gradient-to-br from-orange-500 to-rose-500",
    card: "from-orange-50/80 to-white border-orange-200/80",
  },
  {
    badge: "bg-gradient-to-br from-cyan-600 to-blue-600",
    card: "from-cyan-50/80 to-white border-cyan-200/80",
  },
];

function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return true;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function AdvantageAndPathwayMatcher() {
  const [selectedId, setSelectedId] = useState<string>("abroad");
  const resultRef = useRef<HTMLDivElement>(null);

  const selectedPersona =
    PERSONAS.find((p) => p.id === selectedId) ?? PERSONAS[0];
  const recommendedDivisions = DIVISIONS.filter((d) =>
    selectedPersona.recommendedSlugs.includes(d.slug)
  );

  useEffect(() => {
    const el = resultRef.current;
    if (!el || prefersReducedMotion()) return;
    const anim = animate(el, {
      opacity: [0, 1],
      y: [8, 0],
      duration: 320,
      ease: "outCubic",
    });
    return () => {
      anim.pause();
    };
  }, [selectedId]);

  return (
    <section className="bg-gradient-to-b from-white via-[#F8FAFC] to-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex rounded-full bg-gradient-to-r from-emerald-100 via-sky-100 to-violet-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-navy">
            Why Choose Mentorix Institute
          </span>
          <h2 className="font-heading mt-3 text-3xl font-bold tracking-tight text-brand-navy sm:text-4xl">
            The{" "}
            <span className="bg-gradient-to-r from-[#0C66A8] via-[#7C3AED] to-[#10B981] bg-clip-text text-transparent">
              Mentorix Advantage
            </span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-text-muted">
            Many institutions offer training and consultancy. What
            distinguishes Mentorix Institute is the care and personal attention
            with which every service is delivered.
          </p>
        </div>

        {/* Vibrant Interactive Pathway Matcher Banner */}
        <div className="relative mt-12 overflow-hidden rounded-3xl border border-indigo-200/80 bg-gradient-to-br from-sky-50 via-violet-50/70 to-rose-50/70 p-6 shadow-md sm:p-8">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-indigo-700">
                <Compass className="h-4 w-4" aria-hidden="true" />
                Instant Pathway Finder
              </div>
              <h3 className="font-heading mt-2 text-2xl font-bold text-brand-navy">
                Not sure where to start? Select your goal:
              </h3>

              <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
                {PERSONAS.map((persona) => {
                  const active = persona.id === selectedId;
                  return (
                    <button
                      key={persona.id}
                      type="button"
                      onClick={() => setSelectedId(persona.id)}
                      aria-pressed={active}
                      className={`flex min-h-[60px] cursor-pointer flex-col items-start justify-center rounded-2xl border p-3.5 text-left transition-all ${
                        active
                          ? `border-transparent bg-gradient-to-r ${persona.badgeGradient} text-white shadow-md`
                          : "border-white/90 bg-white/85 text-brand-navy hover:border-indigo-300 hover:bg-white"
                      }`}
                    >
                      <span className="font-heading text-sm font-bold">
                        {persona.label}
                      </span>
                      <span
                        className={`mt-0.5 text-xs ${
                          active ? "text-white/90" : "text-text-muted"
                        }`}
                      >
                        {persona.subtitle}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div
              ref={resultRef}
              className="rounded-2xl border border-white bg-white/95 p-5 shadow-sm backdrop-blur-md lg:col-span-6 sm:p-6"
            >
              <p className="text-xs font-bold uppercase tracking-wider text-indigo-700">
                Recommended Mentorix Pathway
              </p>
              <p className="mt-2 text-sm leading-relaxed text-text-muted">
                {selectedPersona.note}
              </p>

              <div className="mt-4 space-y-2.5">
                {recommendedDivisions.map((div) => {
                  const divTheme = getDivisionTheme(div.number);
                  return (
                    <Link
                      key={div.slug}
                      href={`/divisions/${div.slug}`}
                      className={`group flex items-center justify-between gap-3 rounded-xl border border-border-subtle p-3.5 transition-all ${divTheme.cardTint} ${divTheme.borderHover}`}
                    >
                      <div>
                        <span
                          className={`font-heading text-xs font-bold ${divTheme.accentText}`}
                        >
                          DIVISION {div.number}
                        </span>
                        <p className="font-heading text-sm font-bold text-brand-navy">
                          {div.title}
                        </p>
                      </div>
                      <ArrowRight
                        className={`h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1 ${divTheme.accentText}`}
                        aria-hidden="true"
                      />
                    </Link>
                  );
                })}
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-border-subtle pt-4">
                <span className="text-xs font-semibold text-text-muted">
                  Available in-centre (Dubai) & live online
                </span>
                <Link
                  href={`/contact?division=${recommendedDivisions[0]?.slug ?? ""}`}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-gradient-to-r from-[#20354E] via-[#0C66A8] to-[#6366F1] px-5 py-2 text-xs font-semibold text-white shadow-sm transition-transform hover:scale-105"
                >
                  Book Free Advisory Call
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Colorful 5 Pillars + Dubai Hub Bento Grid */}
        <StaggerReveal className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {ADVANTAGE_PILLARS.map((pillar, idx) => {
            const pTheme = PILLAR_THEMES[idx % PILLAR_THEMES.length];
            return (
              <div
                key={pillar.title}
                data-reveal-item
                className={`group rounded-3xl border bg-gradient-to-br p-6 shadow-xs transition-all duration-200 hover:-translate-y-1 hover:shadow-lg ${pTheme.card}`}
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-xs font-bold text-white shadow-sm ${pTheme.badge}`}
                  >
                    0{idx + 1}
                  </span>
                  <h3 className="font-heading text-lg font-bold text-brand-navy">
                    {pillar.title}
                  </h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-text-muted">
                  {pillar.description}
                </p>
              </div>
            );
          })}

          <div
            data-reveal-item
            className="flex flex-col justify-between rounded-3xl bg-gradient-to-br from-[#20354E] via-[#0C66A8] to-[#6D28D9] p-6 text-white shadow-md"
          >
            <div>
              <div className="flex items-center gap-2 text-sky-200">
                <MapPin className="h-5 w-5" aria-hidden="true" />
                <span className="text-xs font-bold uppercase tracking-wider">
                  Dubai · GCC · International
                </span>
              </div>
              <h3 className="font-heading mt-3 text-lg font-bold">
                Flexible In-Centre & Online Delivery
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-sky-100">
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 shrink-0 text-emerald-300" aria-hidden="true" />
                  Multilingual advisory & tutoring team
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 shrink-0 text-emerald-300" aria-hidden="true" />
                  Tailored to goals, timeline & budget
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 shrink-0 text-emerald-300" aria-hidden="true" />
                  One-to-one, group & corporate formats
                </li>
              </ul>
            </div>
            <Link
              href="/contact"
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-sky-200 hover:text-white"
            >
              Speak with an advisor
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </StaggerReveal>
      </div>
    </section>
  );
}
