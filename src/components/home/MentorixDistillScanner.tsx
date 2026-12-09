"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { DIVISIONS, type Division } from "@/data/mentorix-content";
import { getDivisionTheme } from "@/data/division-themes";
import styles from "./MentorixScanner.module.css";

interface ScannerCardMeta {
  metricBadge: string;
  targetProgress: number;
}

const DIVISION_SCANNER_META: Record<string, ScannerCardMeta> = {
  "01": { metricBadge: "20+ Countries", targetProgress: 96 },
  "02": { metricBadge: "MOE & MOFA", targetProgress: 94 },
  "03": { metricBadge: "5 Languages", targetProgress: 95 },
  "04": { metricBadge: "4 Corp Tracks", targetProgress: 92 },
  "05": { metricBadge: "CILT · APICS", targetProgress: 93 },
  "06": { metricBadge: "Grades 7–12", targetProgress: 97 },
};

const PALETTE = [
  "#FF4A12",
  "#FF5A1F",
  "#FF6B2C",
  "#FF8A3D",
  "#FFB06A",
  "#FFD9B5",
  "#FFF3E6",
];

function hash32(a: number, b: number, c: number): number {
  let h = (a * 374761393 + b * 668265263 + c * 2147483647) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177) | 0;
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

function mod(n: number, m: number): number {
  return ((n % m) + m) % m;
}

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

function MentorixMiniMark() {
  return (
    <svg
      viewBox="0 0 54 42"
      fill="none"
      className="h-[3.2cqw] w-[4.2cqw] shrink-0"
      aria-hidden="true"
    >
      <path
        d="M6 28 L17 15 Q22 9 27 15 L31 20 L31 35"
        stroke="currentColor"
        strokeWidth="4.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.72"
      />
      <path
        d="M25 22 L33 13 Q38 7 43 13 L48 19 L48 35"
        stroke="currentColor"
        strokeWidth="4.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  life: number;
}

export function MentorixDistillScanner() {
  const router = useRouter();
  const stageRef = useRef<HTMLElement>(null);
  const beltRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const explanationRefs = useRef<(HTMLDivElement | null)[]>([]);

  const [isDragging, setIsDragging] = useState(false);
  const [badgeState, setBadgeState] = useState({
    division: DIVISIONS[0].number,
    pct: 0,
    metric: DIVISION_SCANNER_META[DIVISIONS[0].number].metricBadge,
  });

  useEffect(() => {
    const stage = stageRef.current;
    const belt = beltRef.current;
    const canvas = canvasRef.current;
    if (!stage || !belt || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let cw = 660;
    let ch = 420;
    let gap = 68;
    let lx = window.innerWidth / 2;
    let beltWidth = belt.clientWidth;
    let beltHeight = belt.clientHeight;
    let isMobile = window.innerWidth <= 767;
    let dpr = isMobile ? 1 : Math.min(window.devicePixelRatio || 1, 2);
    let hazeGrad: CanvasGradient | null = null;

    const measure = () => {
      const firstCard = cardRefs.current[0];
      if (firstCard) {
        const rect = firstCard.getBoundingClientRect();
        cw = rect.width || 660;
        ch = rect.height || 420;
      }
      const computedGap = getComputedStyle(stage).getPropertyValue("--gap");
      if (computedGap.endsWith("vw")) {
        gap = (parseFloat(computedGap) / 100) * window.innerWidth;
      } else {
        gap = parseFloat(computedGap) || 68;
      }
      lx = window.innerWidth / 2;
      isMobile = window.innerWidth <= 767;
      beltWidth = belt.clientWidth;
      beltHeight = belt.clientHeight;
      dpr = isMobile ? 1 : Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(beltWidth * dpr));
      canvas.height = Math.max(1, Math.floor(beltHeight * dpr));
      hazeGrad = ctx.createLinearGradient(lx, 0, lx + 150, 0);
      hazeGrad.addColorStop(0, "rgba(255, 96, 40, 0.42)");
      hazeGrad.addColorStop(1, "rgba(255, 96, 40, 0)");
    };

    measure();
    window.addEventListener("resize", measure, { passive: true });

    let off = window.innerWidth / 2 - 0.62 * cw;
    const getAutoSpeed = () =>
      reducedMotion ? 0 : -0.075 * window.innerWidth;

    let vel = getAutoSpeed();
    let hover = 0;
    let isHovered = false;
    let dragging = false;
    let dragStartX = 0;
    let lastPointerX = 0;
    let lastPointerTime = 0;
    let dragTravel = 0;
    let activeCardIndex = 0;
    let shownPct = 0;
    const sparks: Spark[] = [];

    const onPointerEnter = () => {
      isHovered = true;
    };
    const onPointerLeave = () => {
      isHovered = false;
    };

    const onPointerDown = (e: PointerEvent) => {
      dragging = true;
      setIsDragging(true);
      dragStartX = e.clientX;
      lastPointerX = e.clientX;
      lastPointerTime = performance.now();
      dragTravel = 0;
      belt.setPointerCapture(e.pointerId);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!dragging) return;
      const now = performance.now();
      const dx = e.clientX - lastPointerX;
      const dtMs = Math.max(8, now - lastPointerTime);
      dragTravel += Math.abs(e.clientX - dragStartX);
      dragStartX = e.clientX;
      off += dx;
      const instantV = (dx / dtMs) * 1000;
      vel = instantV * 0.8 + vel * 0.2;
      lastPointerX = e.clientX;
      lastPointerTime = now;
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!dragging) return;
      dragging = false;
      setIsDragging(false);
      try {
        belt.releasePointerCapture(e.pointerId);
      } catch {
        // ignore if already released
      }

      if (dragTravel < 8) {
        const target = e.target as HTMLElement | null;
        const cardEl = target?.closest("[data-scanner-slug]") as HTMLElement | null;
        const slug = cardEl?.dataset.scannerSlug;
        if (slug) {
          router.push(`/services/${slug}`);
        }
      }
    };

    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
        vel += -e.deltaX * 6;
      }
    };

    belt.addEventListener("pointerenter", onPointerEnter);
    belt.addEventListener("pointerleave", onPointerLeave);
    belt.addEventListener("pointerdown", onPointerDown);
    belt.addEventListener("pointermove", onPointerMove);
    belt.addEventListener("pointerup", onPointerUp);
    belt.addEventListener("pointercancel", onPointerUp);
    belt.addEventListener("wheel", onWheel, { passive: true });

    let rafId = 0;
    let prevTime = performance.now();
    let inView = false;
    let docVisible = !document.hidden;

    const frame = (now: number) => {
      if (!inView || !docVisible) {
        rafId = 0;
        return;
      }

      const dt = Math.min(0.05, (now - prevTime) / 1000);
      prevTime = now;
      const t = now / 1000;

      const hoverTarget = isHovered ? 1 : 0;
      hover += (hoverTarget - hover) * Math.min(1, dt * 4);
      const autoSpeed = getAutoSpeed();
      const targetVel = autoSpeed * (1 - 0.65 * hover);

      if (!dragging) {
        vel += (targetVel - vel) * (1 - Math.exp(-2.2 * dt));
        off += vel * dt;
      }

      const span = cw + gap;
      const period = span * DIVISIONS.length;
      const radiusCss = isMobile ? "3.4vw" : "1.6vw";
      const gridStep = isMobile ? 5 : 3;
      const maxSparks = isMobile ? 70 : 180;
      const sparksPerCard = isMobile ? 2 : 3;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, beltWidth, beltHeight);

      let crossingFound = false;

      for (let i = 0; i < DIVISIONS.length; i++) {
        const div = DIVISIONS[i];
        const meta = DIVISION_SCANNER_META[div.number];
        const x = mod(off + i * span + span, period) - span;
        const cut = clamp(lx - x, 0, cw);

        const cardEl = cardRefs.current[i];
        const expEl = explanationRefs.current[i];

        if (cardEl) {
          cardEl.style.transform = `translate3d(${x.toFixed(2)}px, 0, 0)`;
          if (cut > 0) {
            cardEl.style.clipPath = `inset(0 0 0 ${cut.toFixed(1)}px round 0 ${radiusCss} ${radiusCss} 0)`;
            const maskGrad = `linear-gradient(90deg, transparent ${cut.toFixed(1)}px, #000 ${(cut + 26).toFixed(1)}px)`;
            cardEl.style.maskImage = maskGrad;
            cardEl.style.webkitMaskImage = maskGrad;
          } else {
            cardEl.style.clipPath = "none";
            cardEl.style.maskImage = "none";
            cardEl.style.webkitMaskImage = "none";
          }
        }

        if (expEl) {
          expEl.style.transform = `translate3d(${x.toFixed(2)}px, 0, 0)`;
          if (cut <= 0) {
            expEl.style.visibility = "hidden";
          } else {
            expEl.style.visibility = "visible";
            expEl.style.clipPath = `inset(0 ${(cw - cut).toFixed(1)}px 0 0 round ${radiusCss} 0 0 ${radiusCss})`;
          }
        }

        if (cut > 0 && cut < cw && !crossingFound) {
          crossingFound = true;
          const progress = cut / cw;
          const targetPct = Math.round(meta.targetProgress * progress);
          if (activeCardIndex !== i) {
            activeCardIndex = i;
            shownPct = targetPct;
            setBadgeState({
              division: div.number,
              pct: shownPct,
              metric: meta.metricBadge,
            });
          } else {
            shownPct += (targetPct - shownPct) * Math.min(1, dt * 14);
            const rounded = Math.round(shownPct);
            setBadgeState((prev) =>
              prev.pct === rounded ? prev : { ...prev, pct: rounded }
            );
          }
        }

        if (cut > 0 && x + cw > lx) {
          const cardTop = 70;

          const hazeW = Math.min(150, x + cw - lx);
          if (hazeW > 0 && hazeGrad) {
            ctx.fillStyle = hazeGrad;
            ctx.fillRect(lx, cardTop, hazeW, ch);
          }

          const R = 0.3 * cw;
          const startGx = Math.max(0, Math.floor((lx - x) / gridStep));
          const endGx = Math.min(
            Math.floor(cw / gridStep),
            Math.ceil((lx + R - x) / gridStep)
          );
          const rows = Math.floor(ch / gridStep);
          const twinkleBucket = Math.floor(t * 9) + 97;

          for (let gx = startGx; gx <= endGx; gx++) {
            const sx = x + gx * gridStep;
            const d = sx - lx;
            if (d < 0 || d > R) continue;
            const p = Math.pow(1 - d / R, 1.7);

            for (let row = -5; row <= rows + 5; row++) {
              if (!reducedMotion && hash32(gx, row, twinkleBucket) < 0.22) {
                continue;
              }
              const inside = row >= 0 && row < rows;
              const threshold = inside
                ? p * 0.92
                : p *
                  0.16 *
                  (1 - (inside ? 0 : (row < 0 ? -row : row - rows) / 5));

              if (hash32(gx, row, i) < threshold) {
                const h2 = hash32(row, gx, i + 31);
                const colorIdx =
                  d < 10 ? 4 + Math.floor(h2 * 3) : Math.floor(h2 * h2 * 7);
                const size = (isMobile ? 1.5 : 1.1) + h2 * 1.7;
                const jx = reducedMotion
                  ? 0
                  : (hash32(gx, row, i + 7) - 0.5) * 1.6;
                const jy = reducedMotion
                  ? 0
                  : (hash32(row, gx, i + 13) - 0.5) * 1.6;
                ctx.fillStyle = PALETTE[Math.min(6, Math.max(0, colorIdx))];
                ctx.fillRect(sx + jx, cardTop + row * gridStep + jy, size, size);
              }
            }
          }

          if (!reducedMotion) {
            for (let s = 0; s < sparksPerCard; s++) {
              if (Math.random() < 0.7 && sparks.length < maxSparks) {
                sparks.push({
                  x: lx + Math.random() * 30,
                  y: cardTop - 10 + Math.random() * (ch + 20),
                  vx: -30 + Math.random() * 70 + vel * 0.6,
                  vy: (Math.random() - 0.5) * 50,
                  size: 0.8 + Math.random() * 1.8,
                  color: PALETTE[Math.floor(Math.random() * PALETTE.length)],
                  life: 0.3 + Math.random() * 0.8,
                });
              }
            }
          }
        }
      }

      for (let s = sparks.length - 1; s >= 0; s--) {
        const sp = sparks[s];
        sp.life -= dt;
        if (sp.life <= 0) {
          sparks.splice(s, 1);
          continue;
        }
        sp.x += sp.vx * dt;
        sp.y += sp.vy * dt;
        ctx.globalAlpha = Math.min(1, sp.life * 2.2);
        ctx.fillStyle = sp.color;
        ctx.fillRect(sp.x, sp.y, sp.size, sp.size);
      }
      ctx.globalAlpha = 1;

      if (inView && docVisible) {
        rafId = requestAnimationFrame(frame);
      }
    };

    const syncPlayback = () => {
      const active = inView && docVisible;
      stage.classList.toggle(styles.stagePaused, !active);
      if (active && !rafId) {
        prevTime = performance.now();
        rafId = requestAnimationFrame(frame);
      } else if (!active && rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? false;
        syncPlayback();
      },
      { rootMargin: "200px 0px" }
    );
    observer.observe(stage);

    const onVisibilityChange = () => {
      docVisible = !document.hidden;
      syncPlayback();
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    // Position cards once immediately so static layout is accurate before scroll reaches scanner
    inView = true;
    frame(performance.now());
    inView = false;
    syncPlayback();

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("resize", measure);
      belt.removeEventListener("pointerenter", onPointerEnter);
      belt.removeEventListener("pointerleave", onPointerLeave);
      belt.removeEventListener("pointerdown", onPointerDown);
      belt.removeEventListener("pointermove", onPointerMove);
      belt.removeEventListener("pointerup", onPointerUp);
      belt.removeEventListener("pointercancel", onPointerUp);
      belt.removeEventListener("wheel", onWheel);
    };
  }, [router]);

  const renderDivisionExplanation = (division: Division) => {
    const theme = getDivisionTheme(division.number);
    return (
      <div className="relative h-full">
        <div className={`${styles.expTopBar} ${theme.topBar}`} />
        <div className={styles.explanationInner}>
          <div>
            <div className={styles.expHeader}>
              <span className={styles.expKicker}>
                SERVICE {division.number} · EXPLANATION
              </span>
              <span className={styles.expAudience}>{division.audience}</span>
            </div>

            <h3 className={styles.expTitle}>{division.title}</h3>

            <div className={styles.expBodyGrid}>
              <div>
                <p className={styles.expSummary}>{division.summary}</p>
                <div className={styles.expTags}>
                  {division.highlights.slice(0, 5).map((tag) => (
                    <span key={tag} className={styles.expTag}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className={styles.expProgramsBox}>
                <p className={styles.expProgramsHeading}>
                  {division.flagshipTitle}
                </p>
                <div className={styles.expProgramsList}>
                  {division.flagshipPrograms.slice(0, 3).map((prog) => (
                    <div key={prog.title}>
                      <p className={styles.expProgramTitle}>{prog.title}</p>
                      <p className={styles.expProgramDesc}>{prog.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className={styles.expFooter}>
            <span>In-Centre (Dubai) &amp; Live Online</span>
            <span className="text-[#d9430f]">
              Click card to open Service {division.number} →
            </span>
          </div>
        </div>
      </div>
    );
  };

  return (
    <section
      ref={stageRef}
      aria-label="Six Services Pathway Scanner"
      className={styles.stage}
    >
      {/* Top 2-Column Editorial Header */}
      <div className={styles.heroGrid}>
        <div>
          <p className={styles.eyebrow}>SIX SERVICES PATHWAY SCANNER</p>
          <h2 className={styles.headline}>
            Built for learners.
            <span className={styles.headlineItalic}>Guided to results.</span>
          </h2>
        </div>

        <div>
          <p className={styles.lead}>
            Every card represents one of Mentorix Institute&rsquo;s six
            specialist services. As each service crosses the scanner, its full
            explanation and flagship programmes reveal on the left.
          </p>
          <Link href="/services" className={styles.ctaBtn}>
            Explore All Six Services
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>

      {/* Floating Counter Pill riding on the Scanner */}
      <div className={styles.badge} aria-live="polite">
        <span className={styles.badgeLabel}>
          Service explanation · Drag or hover belt
        </span>
        <div className={styles.badgePill}>
          <span className={styles.badgeNum}>
            SVC {badgeState.division} · {badgeState.pct}%
          </span>
          <span className={styles.badgePct}>{badgeState.metric}</span>
        </div>
      </div>

      {/* Glowing Orange Vertical Scanner Line */}
      <div className={styles.scan} aria-hidden="true">
        <i className={styles.scanCore} />
        <b className={styles.scanHalo} />
      </div>

      {/* Interactive Draggable Conveyor Belt */}
      <div
        ref={beltRef}
        className={`${styles.belt} ${isDragging ? styles.beltDragging : ""}`}
      >
        {/* Layer 1: Left-of-scanner Division Explanations */}
        <div className={styles.explanations}>
          {DIVISIONS.map((division, i) => (
            <div
              key={`${division.slug}-exp`}
              ref={(el) => {
                explanationRefs.current[i] = el;
              }}
              data-scanner-slug={division.slug}
              className={styles.explanationItem}
            >
              {renderDivisionExplanation(division)}
            </div>
          ))}
        </div>

        {/* Layer 2: Right-of-scanner Stylish Animated Division Cards */}
        <div className={styles.cards}>
          {/* CARD 01: University Admissions & Distance Education */}
          <div
            ref={(el) => {
              cardRefs.current[0] = el;
            }}
            data-scanner-slug={DIVISIONS[0].slug}
            className={styles.cardItem}
            style={{
              background:
                "linear-gradient(145deg, #0D1B2A 0%, #1D3557 48%, #312E81 100%)",
            }}
          >
            <div
              className={styles.cardOrb}
              style={{
                width: "26cqw",
                height: "26cqw",
                right: "-4cqw",
                top: "-4cqw",
                background: "rgba(105, 186, 247, 0.45)",
              }}
            />
            <div
              className={styles.cardOrb}
              style={{
                width: "24cqw",
                height: "24cqw",
                left: "-5cqw",
                bottom: "-5cqw",
                background: "rgba(129, 140, 248, 0.45)",
                animationDelay: "2s",
              }}
            />
            <svg
              aria-hidden="true"
              viewBox="0 0 220 220"
              className={`${styles.cardOrbitSvg} absolute right-[3cqw] top-[16%] h-[28cqw] w-[28cqw] opacity-25`}
            >
              <circle
                cx="110"
                cy="110"
                r="92"
                stroke="#B6DDFA"
                strokeWidth="1.5"
                strokeDasharray="6 8"
                fill="none"
              />
              <circle
                cx="110"
                cy="110"
                r="62"
                stroke="#818CF8"
                strokeWidth="1.5"
                strokeDasharray="4 6"
                fill="none"
              />
            </svg>
            <div className={styles.cardSheen} />

            <div className={styles.kNav}>
              <span className={styles.kBrand}>
                <MentorixMiniMark />
                Mentorix · 01
              </span>
              <span className={styles.kMenu}>
                <span className={styles.kMenuActive}>ADMISSIONS</span>
                <span>COUNTRIES</span>
                <span>AID</span>
              </span>
            </div>

            <div className="absolute left-[4.4cqw] right-[4.4cqw] top-[21%] z-10">
              <div className="flex items-center gap-[1.2cqw]">
                <span
                  className={styles.liveDot}
                  style={{ background: "#69BAF7" }}
                />
                <span
                  className={`${styles.monoCard} text-[1.45cqw] tracking-[0.1em] text-sky-200`}
                >
                  SERVICE 01 · HIGHER EDUCATION
                </span>
              </div>
              <h3
                className={`${styles.serifCard} mt-[1.2cqw] max-w-[70cqw] text-[4.5cqw] leading-[1.05]`}
              >
                {DIVISIONS[0].title}
              </h3>
              <div className="mt-[2.2cqw] flex flex-wrap gap-[1cqw]">
                {["UAE", "UK", "USA", "Canada", "Australia", "Europe"].map(
                  (c) => (
                    <span key={c} className={styles.glassChip}>
                      {c}
                    </span>
                  )
                )}
              </div>
            </div>

            <div className="absolute bottom-[5cqw] left-[4.4cqw] right-[4.4cqw] z-10 flex items-end justify-between gap-[3cqw] rounded-[1.4cqw] border border-white/15 bg-white/10 px-[2.6cqw] py-[1.8cqw] backdrop-blur-md">
              <div className="flex items-end gap-[3.5cqw]">
                <div>
                  <div className="text-[6.2cqw] font-light leading-[0.9] tracking-[-0.04em] text-sky-300">
                    20+
                  </div>
                  <div className="mt-[0.8cqw] text-[1.6cqw] text-white/80">
                    online degree countries
                  </div>
                </div>
                <div className="h-[8cqw] w-px bg-white/25" />
                <div>
                  <div className="text-[6.2cqw] font-light leading-[0.9] tracking-[-0.04em]">
                    UG–PhD
                  </div>
                  <div className="mt-[0.8cqw] text-[1.6cqw] text-white/80">
                    SOP &amp; scholarship aid
                  </div>
                </div>
              </div>
              <span className="rounded-full bg-white px-[2cqw] py-[0.9cqw] text-[1.5cqw] font-bold text-[#152436]">
                Explore 01 →
              </span>
            </div>
          </div>

          {/* CARD 02: Attestation & Equivalency Services */}
          <div
            ref={(el) => {
              cardRefs.current[1] = el;
            }}
            data-scanner-slug={DIVISIONS[1].slug}
            className={styles.cardItem}
            style={{
              color: "#2A1406",
              background:
                "radial-gradient(125% 95% at 15% 110%, #FF6A1F 0%, #FF9A4A 32%, #F7C79A 62%, #F6E6D6 100%)",
            }}
          >
            <div
              className={styles.cardOrb}
              style={{
                width: "28cqw",
                height: "28cqw",
                right: "-6cqw",
                top: "-6cqw",
                background: "rgba(255, 255, 255, 0.55)",
              }}
            />
            <div className={styles.cardSheen} />

            <div className={styles.kNav}>
              <span className={styles.kBrand}>
                <MentorixMiniMark />
                Mentorix · 02
              </span>
              <span className={styles.kMenu}>
                <span>MOFA</span>
                <span className={styles.kMenuActive}>EQUIVALENCY</span>
                <span>GCC</span>
              </span>
            </div>

            <div className="absolute left-[4.4cqw] right-[4.4cqw] top-[20%] z-10">
              <div className="inline-flex items-center gap-[1cqw] rounded-full bg-[#2A1406]/10 px-[1.6cqw] py-[0.6cqw]">
                <span
                  className={styles.liveDot}
                  style={{ background: "#D9430F" }}
                />
                <span
                  className={`${styles.monoCard} text-[1.35cqw] font-semibold tracking-[0.08em]`}
                >
                  SERVICE 02 · CREDENTIAL VERIFICATION
                </span>
              </div>
              <h3
                className={`${styles.serifCard} mt-[1.2cqw] text-[4.4cqw] leading-[1.06]`}
              >
                {DIVISIONS[1].title}
              </h3>
            </div>

            <div className="absolute bottom-[5cqw] left-[4.4cqw] right-[4.4cqw] z-10 grid grid-cols-[1fr_1.15fr] items-end gap-[3cqw]">
              <div>
                <div className="text-[7.2cqw] font-light leading-none tracking-[-0.05em]">
                  MOE · MOFA
                </div>
                <div
                  className={`${styles.monoCard} mt-[1.4cqw] text-[1.45cqw] font-medium tracking-[0.06em] opacity-80`}
                >
                  EMBASSY LEGALISATION · UAE &amp; GCC
                </div>
                <div className="mt-[2.2cqw] inline-block rounded-full bg-[#2A1406] px-[2.4cqw] py-[1cqw] text-[1.6cqw] font-semibold text-[#F7E6D6]">
                  Verify credentials →
                </div>
              </div>

              <div className="rounded-[1.4cqw] border border-[#2A1406]/15 bg-white/55 p-[2cqw] text-[1.75cqw] backdrop-blur-md">
                <div className="flex justify-between py-[0.9cqw]">
                  <span>MOFA Attestation</span>
                  <span className="font-bold">Full Handling</span>
                </div>
                <div className="flex justify-between border-t border-[#2A1406]/15 py-[0.9cqw]">
                  <span>MOE Equivalency</span>
                  <span className="font-bold">Guided</span>
                </div>
                <div className="flex justify-between border-t border-[#2A1406]/15 py-[0.9cqw]">
                  <span>Embassy Legalisation</span>
                  <span className="font-bold">Verified</span>
                </div>
              </div>
            </div>
          </div>

          {/* CARD 03: Language Training & Study Abroad */}
          <div
            ref={(el) => {
              cardRefs.current[2] = el;
            }}
            data-scanner-slug={DIVISIONS[2].slug}
            className={styles.cardItem}
            style={{
              background:
                "linear-gradient(140deg, #1E1B4B 0%, #4338CA 45%, #C2410C 100%)",
            }}
          >
            <div
              className={styles.cardOrb}
              style={{
                width: "26cqw",
                height: "26cqw",
                left: "12cqw",
                top: "12%",
                background: "rgba(251, 146, 60, 0.45)",
              }}
            />
            <div
              className={styles.cardOrb}
              style={{
                width: "24cqw",
                height: "24cqw",
                right: "-4cqw",
                bottom: "-4cqw",
                background: "rgba(99, 102, 241, 0.5)",
                animationDelay: "1.5s",
              }}
            />
            <div className={styles.cardSheen} />

            <div className={styles.kNav}>
              <span className={styles.kBrand}>
                <MentorixMiniMark />
                Mentorix · 03
              </span>
              <span className={styles.kMenu}>
                <span>IELTS</span>
                <span className={styles.kMenuActive}>STUDY ABROAD</span>
                <span>VISAS</span>
              </span>
            </div>

            <div className="absolute left-[4.4cqw] right-[4.4cqw] top-[20%] z-10">
              <div className="flex items-center gap-[1.2cqw]">
                <span
                  className={styles.liveDot}
                  style={{ background: "#FDBA74" }}
                />
                <span
                  className={`${styles.monoCard} text-[1.45cqw] tracking-[0.1em] text-amber-200`}
                >
                  SERVICE 03 · GLOBAL COMMUNICATION
                </span>
              </div>
              <h3
                className={`${styles.serifCard} mt-[1.2cqw] max-w-[74cqw] text-[4.5cqw] leading-[1.06]`}
              >
                {DIVISIONS[2].title}
              </h3>
              <div className="mt-[2.2cqw] flex flex-wrap gap-[1cqw]">
                {["IELTS", "TOEFL", "PTE", "OET", "Arabic", "French", "German", "Spanish"].map(
                  (lang) => (
                    <span key={lang} className={styles.glassChip}>
                      {lang}
                    </span>
                  )
                )}
              </div>
            </div>

            <div className="absolute bottom-[5cqw] left-[4.4cqw] right-[4.4cqw] z-10 grid grid-cols-3 gap-[2.4cqw]">
              <div className="rounded-[1.2cqw] border border-white/20 bg-white/10 p-[1.8cqw] backdrop-blur-md">
                <div className="text-[4.8cqw] font-light leading-none">5</div>
                <div className="mt-[0.8cqw] text-[1.55cqw] text-white/85">
                  global languages
                </div>
              </div>
              <div className="rounded-[1.2cqw] border border-white/20 bg-white/10 p-[1.8cqw] backdrop-blur-md">
                <div className="text-[4.8cqw] font-light leading-none">
                  DELF+
                </div>
                <div className="mt-[0.8cqw] text-[1.55cqw] text-white/85">
                  Goethe &amp; mock tests
                </div>
              </div>
              <div className="rounded-[1.2cqw] border border-white/20 bg-white/10 p-[1.8cqw] backdrop-blur-md">
                <div className="text-[4.8cqw] font-light leading-none">
                  Visa
                </div>
                <div className="mt-[0.8cqw] text-[1.55cqw] text-white/85">
                  &amp; arrival support
                </div>
              </div>
            </div>
          </div>

          {/* CARD 04: Professional & Corporate Courses */}
          <div
            ref={(el) => {
              cardRefs.current[3] = el;
            }}
            data-scanner-slug={DIVISIONS[3].slug}
            className={styles.cardItem}
            style={{
              background:
                "linear-gradient(145deg, #140F1F 0%, #1F1638 60%, #2E1065 100%)",
            }}
          >
            <div
              className={styles.cardOrb}
              style={{
                width: "26cqw",
                height: "26cqw",
                left: "-4cqw",
                bottom: "-4cqw",
                background: "rgba(192, 132, 252, 0.35)",
              }}
            />
            <div className={styles.cardSheen} />

            <div className={styles.kNav}>
              <span className={styles.kBrand}>
                <MentorixMiniMark />
                Mentorix · 04
              </span>
              <span className={styles.kMenu}>
                <span>AI TOOLS</span>
                <span className={styles.kMenuActive}>CORPORATE</span>
                <span>LEADERSHIP</span>
              </span>
            </div>

            <div className="absolute left-[4.4cqw] right-[4.4cqw] top-[20%] z-10 grid h-[52%] grid-cols-[1fr_1fr_1.25fr] gap-[2cqw]">
              <div
                className="flex flex-col justify-between rounded-[1.4cqw] border border-white/20 p-[2.2cqw] shadow-lg"
                style={{
                  background:
                    "linear-gradient(145deg, #7C3AED 0%, #D946EF 100%)",
                }}
              >
                <span className={`${styles.monoCard} text-[1.35cqw] uppercase text-white/90`}>
                  01 · Digital
                </span>
                <div>
                  <span className="block text-[2.2cqw] font-bold leading-tight">
                    Digital Marketing &amp; AI Tools
                  </span>
                  <span className="mt-[0.6cqw] block text-[1.4cqw] text-white/85">
                    SEO · Paid Ads · AI
                  </span>
                </div>
              </div>

              <div
                className="flex flex-col justify-between rounded-[1.4cqw] border border-white/20 p-[2.2cqw] shadow-lg"
                style={{
                  background:
                    "linear-gradient(145deg, #0C66A8 0%, #38BDF8 100%)",
                }}
              >
                <span className={`${styles.monoCard} text-[1.35cqw] uppercase text-white/90`}>
                  02 · Teams
                </span>
                <div>
                  <span className="block text-[2.2cqw] font-bold leading-tight">
                    Corporate Leadership
                  </span>
                  <span className="mt-[0.6cqw] block text-[1.4cqw] text-white/85">
                    Admin · Front Desk
                  </span>
                </div>
              </div>

              <div className="flex flex-col justify-center rounded-[1.4cqw] border border-white/15 bg-white/8 p-[2.2cqw] backdrop-blur-md">
                <div className="flex items-center gap-[1cqw]">
                  <span
                    className={styles.liveDot}
                    style={{ background: "#E879F9" }}
                  />
                  <span
                    className={`${styles.monoCard} text-[1.3cqw] uppercase text-fuchsia-300`}
                  >
                    SERVICE 04
                  </span>
                </div>
                <h3
                  className={`${styles.serifCard} mt-[1cqw] text-[3.3cqw] leading-[1.1]`}
                >
                  {DIVISIONS[3].title}
                </h3>
                <p className="mt-[1.2cqw] text-[1.5cqw] text-white/80">
                  Built to be applied at work immediately.
                </p>
              </div>
            </div>

            <div className="absolute bottom-[4.5cqw] left-[4.4cqw] right-[4.4cqw] z-10 flex items-center justify-between text-[1.55cqw] text-white/80">
              <span>Office Admin · Front Desk · AI Mastery · Leadership</span>
              <span className="rounded-full border border-white/25 bg-white/10 px-[1.8cqw] py-[0.6cqw] font-semibold text-white">
                On-site · Online · Blended
              </span>
            </div>
          </div>

          {/* CARD 05: Logistics & Supply Chain Training */}
          <div
            ref={(el) => {
              cardRefs.current[4] = el;
            }}
            data-scanner-slug={DIVISIONS[4].slug}
            className={styles.cardItem}
            style={{
              background:
                "linear-gradient(150deg, #071929 0%, #0E2F49 52%, #084C61 100%)",
            }}
          >
            <div
              className={styles.cardOrb}
              style={{
                width: "26cqw",
                height: "26cqw",
                left: "8cqw",
                top: "10%",
                background: "rgba(34, 211, 238, 0.35)",
              }}
            />
            <svg
              aria-hidden="true"
              viewBox="0 0 600 180"
              className="pointer-events-none absolute bottom-[22%] left-0 right-0 w-full opacity-35"
            >
              <path
                d="M20 120 Q180 20 320 90 T580 50"
                stroke="#38BDF8"
                strokeWidth="2.5"
                strokeDasharray="8 8"
                fill="none"
              />
              <circle cx="170" cy="68" r="6" fill="#22D3EE" />
              <circle cx="320" cy="90" r="6" fill="#69BAF7" />
              <circle cx="480" cy="66" r="6" fill="#34D399" />
            </svg>
            <div className={styles.cardSheen} />

            <div className={styles.kNav}>
              <span className={styles.kBrand}>
                <MentorixMiniMark />
                Mentorix · 05
              </span>
              <span className={styles.kMenu}>
                <span>FREIGHT</span>
                <span className={styles.kMenuActive}>SUPPLY CHAIN</span>
                <span>CUSTOMS</span>
              </span>
            </div>

            <div className="absolute left-[4.4cqw] right-[4.4cqw] top-[20%] z-10">
              <div className="flex items-center gap-[1.2cqw]">
                <span
                  className={styles.liveDot}
                  style={{ background: "#22D3EE" }}
                />
                <span
                  className={`${styles.monoCard} text-[1.45cqw] tracking-[0.08em] text-cyan-300`}
                >
                  SERVICE 05 · INDUSTRY CERTIFICATION
                </span>
              </div>
              <h3
                className={`${styles.serifCard} mt-[1cqw] text-[4.3cqw] leading-[1.05]`}
              >
                {DIVISIONS[4].title}
              </h3>
            </div>

            <div
              className={`${styles.serifCard} absolute bottom-[5cqw] left-[4.4cqw] z-10 text-[4.6cqw] leading-[1.02]`}
            >
              Expertise for a
              <br />
              <em className="text-cyan-300">global trade hub.</em>
            </div>

            <div className="absolute bottom-[5cqw] right-[4.4cqw] z-10 w-[34cqw] rounded-[1.4cqw] border border-white/20 bg-white/10 p-[2cqw] text-[1.7cqw] backdrop-blur-md">
              <div className="flex justify-between py-[0.9cqw]">
                <span className="text-white/75">Certifications</span>
                <span className="font-bold text-cyan-200">
                  CILT · APICS · CSCMP
                </span>
              </div>
              <div className="flex justify-between border-t border-white/20 py-[0.9cqw]">
                <span className="text-white/75">Customs</span>
                <span className="font-bold">Incoterms &amp; UAE Trade</span>
              </div>
            </div>
          </div>

          {/* CARD 06: School Tuition Support (Grades 7–12) */}
          <div
            ref={(el) => {
              cardRefs.current[5] = el;
            }}
            data-scanner-slug={DIVISIONS[5].slug}
            className={styles.cardItem}
            style={{
              background:
                "linear-gradient(145deg, #F8FAFC 0%, #EEF2FF 55%, #FFF1F2 100%)",
              color: "#121A2A",
            }}
          >
            <div className={styles.cardSheen} />

            <div className={styles.kNav}>
              <span className={styles.kBrand}>
                <MentorixMiniMark />
                Mentorix · 06
              </span>
              <span className={styles.kMenu}>
                <span>IGCSE</span>
                <span className={styles.kMenuActive}>GRADES 7–12</span>
                <span>IB / CBSE</span>
              </span>
            </div>

            <div className="absolute left-[4.4cqw] right-[4.4cqw] top-[19%] z-10">
              <div className="flex items-center gap-[1cqw]">
                <span
                  className={styles.liveDot}
                  style={{ background: "#E11D48" }}
                />
                <span
                  className={`${styles.monoCard} text-[1.4cqw] font-semibold tracking-[0.08em] text-[#E11D48]`}
                >
                  SERVICE 06 · ACADEMIC EXCELLENCE
                </span>
              </div>
              <h3
                className={`${styles.serifCard} mt-[0.8cqw] text-[4.2cqw] leading-[1.06]`}
              >
                {DIVISIONS[5].title}
              </h3>
            </div>

            <div className="absolute bottom-[4.8cqw] left-[4.4cqw] right-[4.4cqw] z-10 grid grid-cols-3 gap-[2cqw]">
              <div className="overflow-hidden rounded-[1.4cqw] border border-rose-200/80 bg-white shadow-sm">
                <div
                  className="h-[1.2cqw] w-full"
                  style={{
                    background:
                      "linear-gradient(90deg, #F43F5E 0%, #FB7185 100%)",
                  }}
                />
                <div className="p-[1.8cqw]">
                  <div
                    className={`${styles.monoCard} text-[1.2cqw] font-bold text-rose-600`}
                  >
                    BRITISH
                  </div>
                  <div className="mt-[0.6cqw] text-[1.8cqw] font-bold leading-snug text-[#121A2A]">
                    IGCSE &amp; A-Level Prep
                  </div>
                  <div className="mt-[0.6cqw] text-[1.35cqw] text-[#4A5D73]">
                    Past papers &amp; revision
                  </div>
                </div>
              </div>

              <div className="overflow-hidden rounded-[1.4cqw] border border-sky-200/80 bg-white shadow-sm">
                <div
                  className="h-[1.2cqw] w-full"
                  style={{
                    background:
                      "linear-gradient(90deg, #20354E 0%, #69BAF7 100%)",
                  }}
                />
                <div className="p-[1.8cqw]">
                  <div
                    className={`${styles.monoCard} text-[1.2cqw] font-bold text-[#0C66A8]`}
                  >
                    IB DIPLOMA
                  </div>
                  <div className="mt-[0.6cqw] text-[1.8cqw] font-bold leading-snug text-[#121A2A]">
                    TOK, IA &amp; Extended Essay
                  </div>
                  <div className="mt-[0.6cqw] text-[1.35cqw] text-[#4A5D73]">
                    Specialist coaching
                  </div>
                </div>
              </div>

              <div className="overflow-hidden rounded-[1.4cqw] border border-violet-200/80 bg-white shadow-sm">
                <div
                  className="h-[1.2cqw] w-full"
                  style={{
                    background:
                      "linear-gradient(90deg, #7C3AED 0%, #A78BFA 100%)",
                  }}
                />
                <div className="p-[1.8cqw]">
                  <div
                    className={`${styles.monoCard} text-[1.2cqw] font-bold text-violet-700`}
                  >
                    CBSE · ICSE · US
                  </div>
                  <div className="mt-[0.6cqw] text-[1.8cqw] font-bold leading-snug text-[#121A2A]">
                    Maths, Science &amp; English
                  </div>
                  <div className="mt-[0.6cqw] text-[1.35cqw] text-[#4A5D73]">
                    1-to-1 &amp; small groups
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Layer 3: 2D Canvas Particle Dissolve Engine */}
        <canvas ref={canvasRef} className={styles.fx} aria-hidden="true" />
      </div>
    </section>
  );
}
