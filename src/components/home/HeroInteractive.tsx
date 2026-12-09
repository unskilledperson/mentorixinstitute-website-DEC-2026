"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowDown,
  ArrowRight,
  Pause,
  Play,
  Sparkles,
  Volume2,
  VolumeX,
} from "lucide-react";
import { SITE_CONFIG } from "@/data/mentorix-content";
import { prefersReducedMotion } from "@/lib/motion";

type NetworkConnection = {
  saveData?: boolean;
  effectiveType?: string;
};

function selectOptimalVideoSrc(): string | null {
  if (typeof window === "undefined") return null;
  if (prefersReducedMotion()) return null;

  const nav = navigator as Navigator & { connection?: NetworkConnection };
  const conn = nav.connection;
  if (conn?.saveData) return null;
  if (conn?.effectiveType === "slow-2g" || conn?.effectiveType === "2g") {
    return null;
  }
  if (window.innerWidth < 768 || conn?.effectiveType === "3g") {
    return "/videos/mentorix-exam-720.mp4";
  }
  return "/videos/mentorix-exam-1080.mp4";
}

export function HeroInteractive() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const divisionsCountRef = useRef<HTMLParagraphElement>(null);
  const countriesCountRef = useRef<HTMLParagraphElement>(null);
  const programsCountRef = useRef<HTMLParagraphElement>(null);

  const [videoSrc, setVideoSrc] = useState<string | null>(null);
  const [videoReady, setVideoReady] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);

  // Defer video fetch until after first paint so the optimized LCP poster loads immediately.
  // Mobile & 3G receive 720p (2.8MB); desktop 4G receives 1080p; Save-Data/2G/reduced-motion stay on poster until clicked.
  useEffect(() => {
    const optimal = selectOptimalVideoSrc();
    if (!optimal) return;

    let timerId = 0;
    const rafId = window.requestAnimationFrame(() => {
      timerId = window.setTimeout(() => {
        setVideoSrc(optimal);
      }, 80);
    });

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(timerId);
    };
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !videoSrc) return;

    video
      .play()
      .then(() => setIsPlaying(true))
      .catch(() => setIsPlaying(false));
  }, [videoSrc]);

  // Zero-re-render counter animation updating DOM text directly
  useEffect(() => {
    if (prefersReducedMotion()) return;

    const duration = 950;
    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      // easeOutExpo
      const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);

      if (divisionsCountRef.current) {
        divisionsCountRef.current.textContent = `0${Math.round(6 * eased)}`;
      }
      if (countriesCountRef.current) {
        countriesCountRef.current.textContent = `${Math.round(20 * eased)}+`;
      }
      if (programsCountRef.current) {
        programsCountRef.current.textContent = `${Math.round(19 * eased)}`;
      }

      if (progress < 1) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  const togglePlay = () => {
    if (!videoSrc) {
      const fallback =
        window.innerWidth < 768
          ? "/videos/mentorix-exam-720.mp4"
          : "/videos/mentorix-exam-1080.mp4";
      setVideoSrc(fallback);
      return;
    }
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {});
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsMuted(video.muted);
  };

  return (
    <section className="relative flex min-h-[calc(100svh-72px)] items-center overflow-hidden bg-[#0F1B2B] text-white">
      {/* Optimized AVIF/WebP LCP Hero Poster Backdrop */}
      <Image
        src="/videos/mentorix-exam-poster.jpg"
        alt=""
        fill
        preload
        fetchPriority="high"
        sizes="100vw"
        quality={75}
        aria-hidden="true"
        className="object-cover object-[70%_center] contrast-[1.03] md:object-center"
      />

      {/* Deferred Background Video (720p mobile / 1080p desktop) */}
      {videoSrc && (
        <video
          ref={videoRef}
          src={videoSrc}
          autoPlay
          muted={isMuted}
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
          onCanPlay={() => setVideoReady(true)}
          className={`absolute inset-0 h-full w-full transform-gpu object-cover object-[70%_center] contrast-[1.03] transition-opacity duration-500 md:object-center ${
            videoReady ? "opacity-100" : "opacity-0"
          }`}
        />
      )}

      {/* Directional Left Scrim so the backdrop stays sharp & legible */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#0F1B2B]/82 via-[#152436]/45 to-transparent"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#0F1B2B]/70 via-transparent to-[#0F1B2B]/25"
      />

      {/* Top-Right Video Playback Controls */}
      <div className="absolute right-4 top-4 z-20 flex items-center gap-2 sm:right-8 sm:top-6">
        <button
          type="button"
          onClick={togglePlay}
          aria-label={isPlaying ? "Pause hero video" : "Play hero video"}
          className="inline-flex h-11 min-w-[44px] cursor-pointer items-center gap-2 rounded-full border border-white/25 bg-[#0F1B2B]/65 px-3.5 text-xs font-semibold text-white backdrop-blur-md transition-colors hover:bg-[#20354E]"
        >
          {isPlaying ? (
            <>
              <Pause className="h-4 w-4 text-sky-300" aria-hidden="true" />
              <span className="hidden sm:inline">Pause Video</span>
            </>
          ) : (
            <>
              <Play className="h-4 w-4 text-sky-300" aria-hidden="true" />
              <span className="hidden sm:inline">Play Video</span>
            </>
          )}
        </button>

        {videoSrc && (
          <button
            type="button"
            onClick={toggleMute}
            aria-label={isMuted ? "Unmute hero video" : "Mute hero video"}
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-[#0F1B2B]/65 text-white backdrop-blur-md transition-colors hover:bg-[#20354E]"
          >
            {isMuted ? (
              <VolumeX className="h-4 w-4 text-sky-200" aria-hidden="true" />
            ) : (
              <Volume2 className="h-4 w-4 text-emerald-300" aria-hidden="true" />
            )}
          </button>
        )}
      </div>

      {/* Main Full-Screen Hero Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-14 pt-20 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-white backdrop-blur-md">
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-br from-sky-400 to-violet-500 text-white">
              <Sparkles className="h-3 w-3" aria-hidden="true" />
            </span>
            {SITE_CONFIG.heroBadge} · {SITE_CONFIG.location}
          </div>

          <h1 className="font-heading mt-5 text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.75rem] lg:leading-[1.06]">
            Your{" "}
            <span className="animate-aurora-text bg-gradient-to-r from-[#69BAF7] via-[#C084FC] to-[#F472B6] bg-clip-text text-transparent">
              Global Education
            </span>{" "}
            Partner
          </h1>

          <p className="mt-4 inline-flex flex-wrap items-center gap-x-2 gap-y-1 text-sm font-bold tracking-wide text-sky-100 sm:text-base">
            <span className="text-sky-300">Education</span>
            <span aria-hidden="true" className="text-violet-300">•</span>
            <span className="text-violet-200">Professional Training</span>
            <span aria-hidden="true" className="text-emerald-300">•</span>
            <span className="text-emerald-200">Academic Consulting</span>
            <span aria-hidden="true" className="text-amber-300">•</span>
            <span className="text-amber-200">Study Abroad</span>
          </p>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-sky-100/95 sm:text-lg">
            {SITE_CONFIG.heroIntro}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            <Link
              href="/contact"
              className="group inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#69BAF7] via-[#818CF8] to-[#EC4899] px-7 py-3 text-sm font-bold text-[#0F1B2B] shadow-lg shadow-sky-500/20 transition-all hover:-translate-y-0.5 hover:shadow-xl"
            >
              {SITE_CONFIG.ctaPrimary}
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>

            <Link
              href="/services"
              className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-md transition-all hover:bg-white/20"
            >
              Explore Services
            </Link>
          </div>

          {/* Frosted Glass Animated Metrics Strip */}
          <div className="mt-9 grid grid-cols-3 gap-3 sm:gap-4">
            <div className="rounded-2xl border border-white/20 bg-white/10 p-3.5 backdrop-blur-md sm:p-4">
              <p
                ref={divisionsCountRef}
                className="font-heading tabular-nums text-2xl font-bold text-sky-300 sm:text-3xl"
              >
                06
              </p>
              <p className="mt-0.5 text-[11px] font-semibold text-sky-100 sm:text-xs">
                Specialist Services
              </p>
            </div>
            <div className="rounded-2xl border border-white/20 bg-white/10 p-3.5 backdrop-blur-md sm:p-4">
              <p
                ref={countriesCountRef}
                className="font-heading tabular-nums text-2xl font-bold text-violet-300 sm:text-3xl"
              >
                20+
              </p>
              <p className="mt-0.5 text-[11px] font-semibold text-sky-100 sm:text-xs">
                Degree Countries
              </p>
            </div>
            <div className="rounded-2xl border border-white/20 bg-white/10 p-3.5 backdrop-blur-md sm:p-4">
              <p
                ref={programsCountRef}
                className="font-heading tabular-nums text-2xl font-bold text-emerald-300 sm:text-3xl"
              >
                19
              </p>
              <p className="mt-0.5 text-[11px] font-semibold text-sky-100 sm:text-xs">
                Flagship Courses
              </p>
            </div>
          </div>
        </div>

        {/* Scroll Down Hint */}
        <div className="mt-10 flex justify-center lg:mt-14">
          <a
            href="#services"
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold text-sky-100 backdrop-blur-md transition-colors hover:bg-white/20 hover:text-white"
          >
            Scroll to explore services
            <ArrowDown className="h-3.5 w-3.5 animate-bounce" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
