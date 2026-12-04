export interface DivisionTheme {
  gradientBg: string;
  cardTint: string;
  topBar: string;
  accentText: string;
  pillClass: string;
  activeTabClass: string;
  borderHover: string;
  spotlightRgba: string;
  dotColor: string;
}

export const DIVISION_THEMES: Record<string, DivisionTheme> = {
  "01": {
    gradientBg: "bg-gradient-to-br from-sky-500 to-indigo-600 text-white",
    cardTint: "bg-gradient-to-br from-sky-50/90 via-indigo-50/50 to-white",
    topBar: "bg-gradient-to-r from-sky-400 via-blue-500 to-indigo-600",
    accentText: "text-indigo-700",
    pillClass: "bg-indigo-100/90 text-indigo-900 border-indigo-200/80",
    activeTabClass: "border-indigo-600 bg-gradient-to-br from-sky-500 to-indigo-600 text-white shadow-md shadow-indigo-500/25",
    borderHover: "hover:border-indigo-400",
    spotlightRgba: "rgba(99, 102, 241, 0.18)",
    dotColor: "bg-indigo-400",
  },
  "02": {
    gradientBg: "bg-gradient-to-br from-emerald-500 to-teal-600 text-white",
    cardTint: "bg-gradient-to-br from-emerald-50/90 via-teal-50/50 to-white",
    topBar: "bg-gradient-to-r from-emerald-400 via-teal-500 to-cyan-600",
    accentText: "text-emerald-700",
    pillClass: "bg-emerald-100/90 text-emerald-900 border-emerald-200/80",
    activeTabClass: "border-emerald-600 bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-md shadow-emerald-500/25",
    borderHover: "hover:border-emerald-400",
    spotlightRgba: "rgba(16, 185, 129, 0.18)",
    dotColor: "bg-emerald-400",
  },
  "03": {
    gradientBg: "bg-gradient-to-br from-orange-500 to-rose-500 text-white",
    cardTint: "bg-gradient-to-br from-orange-50/90 via-amber-50/60 to-white",
    topBar: "bg-gradient-to-r from-amber-400 via-orange-500 to-rose-500",
    accentText: "text-orange-700",
    pillClass: "bg-orange-100/90 text-orange-950 border-orange-200/80",
    activeTabClass: "border-orange-600 bg-gradient-to-br from-orange-500 to-rose-500 text-white shadow-md shadow-orange-500/25",
    borderHover: "hover:border-orange-400",
    spotlightRgba: "rgba(249, 115, 22, 0.18)",
    dotColor: "bg-amber-400",
  },
  "04": {
    gradientBg: "bg-gradient-to-br from-violet-600 to-fuchsia-600 text-white",
    cardTint: "bg-gradient-to-br from-violet-50/90 via-fuchsia-50/50 to-white",
    topBar: "bg-gradient-to-r from-violet-500 via-purple-500 to-fuchsia-500",
    accentText: "text-violet-700",
    pillClass: "bg-violet-100/90 text-violet-950 border-violet-200/80",
    activeTabClass: "border-violet-600 bg-gradient-to-br from-violet-600 to-fuchsia-600 text-white shadow-md shadow-violet-500/25",
    borderHover: "hover:border-violet-400",
    spotlightRgba: "rgba(139, 92, 246, 0.18)",
    dotColor: "bg-fuchsia-400",
  },
  "05": {
    gradientBg: "bg-gradient-to-br from-cyan-600 to-blue-600 text-white",
    cardTint: "bg-gradient-to-br from-cyan-50/90 via-sky-50/60 to-white",
    topBar: "bg-gradient-to-r from-cyan-400 via-sky-500 to-blue-600",
    accentText: "text-cyan-800",
    pillClass: "bg-cyan-100/90 text-cyan-950 border-cyan-200/80",
    activeTabClass: "border-cyan-600 bg-gradient-to-br from-cyan-600 to-blue-600 text-white shadow-md shadow-cyan-500/25",
    borderHover: "hover:border-cyan-400",
    spotlightRgba: "rgba(6, 182, 212, 0.18)",
    dotColor: "bg-cyan-400",
  },
  "06": {
    gradientBg: "bg-gradient-to-br from-rose-500 to-pink-600 text-white",
    cardTint: "bg-gradient-to-br from-rose-50/90 via-pink-50/50 to-white",
    topBar: "bg-gradient-to-r from-rose-400 via-pink-500 to-fuchsia-500",
    accentText: "text-rose-700",
    pillClass: "bg-rose-100/90 text-rose-950 border-rose-200/80",
    activeTabClass: "border-rose-600 bg-gradient-to-br from-rose-500 to-pink-600 text-white shadow-md shadow-rose-500/25",
    borderHover: "hover:border-rose-400",
    spotlightRgba: "rgba(244, 63, 94, 0.18)",
    dotColor: "bg-rose-400",
  },
};

export function getDivisionTheme(number: string): DivisionTheme {
  return DIVISION_THEMES[number] ?? DIVISION_THEMES["01"];
}
