"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { animateStaggerElements, prefersReducedMotion } from "@/lib/motion";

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
    let animations: Animation[] = [];

    const runAnimation = () => {
      if (triggered) return;
      triggered = true;
      targets.forEach((node) => {
        node.style.opacity = "";
        node.style.transform = "";
      });
      animations = animateStaggerElements(targets, {
        y: 16,
        duration: 500,
        staggerMs,
      });
    };

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.95) {
      runAnimation();
      return () => {
        animations.forEach((a) => a.cancel());
      };
    }

    targets.forEach((node) => {
      node.style.opacity = "0";
      node.style.transform = "translate3d(0, 16px, 0)";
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
      animations.forEach((a) => a.cancel());
    };
  }, [itemSelector, staggerMs]);

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
}
