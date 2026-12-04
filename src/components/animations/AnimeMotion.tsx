"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { animate, stagger } from "animejs";

function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return true;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function HeroEntrance({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || prefersReducedMotion()) return;

    const targets = el.querySelectorAll("[data-hero-item]");
    if (!targets.length) return;

    const anim = animate(targets, {
      opacity: [0, 1],
      y: [18, 0],
      duration: 600,
      delay: stagger(80),
      ease: "outCubic",
    });

    return () => {
      anim.pause();
    };
  }, []);

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
}

export function StaggerReveal({
  children,
  className = "",
  itemSelector = "[data-reveal-item]",
  staggerMs = 65,
}: {
  children: ReactNode;
  className?: string;
  itemSelector?: string;
  staggerMs?: number;
}) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || prefersReducedMotion()) return;

    const targets = Array.from(
      el.querySelectorAll<HTMLElement>(itemSelector)
    );
    if (!targets.length) return;

    let triggered = false;
    const runAnimation = () => {
      if (triggered) return;
      triggered = true;
      animate(targets, {
        opacity: [0, 1],
        y: [16, 0],
        duration: 520,
        delay: stagger(staggerMs),
        ease: "outCubic",
      });
    };

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.95) {
      runAnimation();
      return;
    }

    targets.forEach((node) => {
      node.style.opacity = "0";
      node.style.transform = "translateY(16px)";
    });

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            runAnimation();
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.05, rootMargin: "0px 0px 40px 0px" }
    );

    observer.observe(el);

    // Safety fallback so elements never stay hidden
    const fallbackTimer = window.setTimeout(() => {
      if (!triggered) {
        targets.forEach((node) => {
          node.style.opacity = "1";
          node.style.transform = "none";
        });
        observer.disconnect();
      }
    }, 1800);

    return () => {
      observer.disconnect();
      window.clearTimeout(fallbackTimer);
    };
  }, [itemSelector, staggerMs]);

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
}

export function FloatingBrandMotif({ className = "" }: { className?: string }) {
  const archLeftRef = useRef<HTMLDivElement>(null);
  const archRightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const left = archLeftRef.current;
    const right = archRightRef.current;
    if (!left || !right) return;

    const a1 = animate(left, {
      y: [-4, 6],
      duration: 3600,
      ease: "inOutSine",
      loop: true,
      alternate: true,
    });

    const a2 = animate(right, {
      y: [6, -4],
      duration: 4200,
      ease: "inOutSine",
      loop: true,
      alternate: true,
    });

    return () => {
      a1.pause();
      a2.pause();
    };
  }, []);

  return (
    <div
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <div
        ref={archLeftRef}
        className="absolute -top-6 right-28 h-40 w-40 rounded-full bg-brand-ice/45 blur-2xl"
      />
      <div
        ref={archRightRef}
        className="absolute top-12 right-4 h-44 w-44 rounded-full bg-brand-sky/25 blur-2xl"
      />
    </div>
  );
}
