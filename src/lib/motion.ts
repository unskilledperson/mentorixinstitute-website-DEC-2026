/**
 * Shared reduced-motion check and lightweight Web Animations API helpers.
 * Uses native browser compositor animations (zero bundle overhead).
 */

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return true;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

const OUT_CUBIC = "cubic-bezier(0.22, 1, 0.36, 1)";
const IN_OUT_QUART = "cubic-bezier(0.76, 0, 0.24, 1)";

export function animateFadeSlide(
  el: HTMLElement | null,
  options: { y?: number; duration?: number; scale?: number; delay?: number } = {}
): Animation | null {
  if (!el || prefersReducedMotion() || typeof el.animate !== "function") {
    return null;
  }
  const { y = 10, duration = 320, scale = 1, delay = 0 } = options;
  return el.animate(
    [
      {
        opacity: 0,
        transform: `translate3d(0, ${y}px, 0)${scale !== 1 ? ` scale(${scale})` : ""}`,
      },
      {
        opacity: 1,
        transform: "translate3d(0, 0, 0) scale(1)",
      },
    ],
    {
      duration,
      delay,
      easing: OUT_CUBIC,
      fill: "both",
    }
  );
}

export function animateStaggerElements(
  elements: Iterable<HTMLElement>,
  options: {
    y?: number;
    duration?: number;
    staggerMs?: number;
    startDelay?: number;
    scale?: number;
  } = {}
): Animation[] {
  if (prefersReducedMotion()) return [];
  const {
    y = 18,
    duration = 480,
    staggerMs = 65,
    startDelay = 0,
    scale = 1,
  } = options;

  const animations: Animation[] = [];
  let index = 0;
  for (const el of elements) {
    if (typeof el.animate !== "function") continue;
    const anim = el.animate(
      [
        {
          opacity: 0,
          transform: `translate3d(0, ${y}px, 0)${scale !== 1 ? ` scale(${scale})` : ""}`,
        },
        {
          opacity: 1,
          transform: "translate3d(0, 0, 0) scale(1)",
        },
      ],
      {
        duration,
        delay: startDelay + index * staggerMs,
        easing: OUT_CUBIC,
        fill: "both",
      }
    );
    animations.push(anim);
    index++;
  }
  return animations;
}

export function animateSvgPaths(
  paths: Iterable<SVGGeometryElement>,
  options: { duration?: number; staggerMs?: number; startDelay?: number } = {}
): Animation[] {
  if (prefersReducedMotion()) return [];
  const { duration = 1200, staggerMs = 160, startDelay = 100 } = options;
  const animations: Animation[] = [];
  let index = 0;

  for (const path of paths) {
    if (
      typeof path.getTotalLength !== "function" ||
      typeof path.animate !== "function"
    ) {
      continue;
    }
    const len = path.getTotalLength();
    path.style.strokeDasharray = `${len}`;
    path.style.strokeDashoffset = `${len}`;
    const anim = path.animate(
      [{ strokeDashoffset: len }, { strokeDashoffset: 0 }],
      {
        duration,
        delay: startDelay + index * staggerMs,
        easing: IN_OUT_QUART,
        fill: "forwards",
      }
    );
    animations.push(anim);
    index++;
  }
  return animations;
}
