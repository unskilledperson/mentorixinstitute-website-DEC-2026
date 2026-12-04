const CREDENTIALS: { label: string; dot: string }[] = [
  { label: "UAE Ministry of Education", dot: "bg-emerald-400" },
  { label: "MOFA Attestation", dot: "bg-teal-400" },
  { label: "IELTS & TOEFL", dot: "bg-orange-400" },
  { label: "PTE & OET", dot: "bg-amber-400" },
  { label: "DELF French", dot: "bg-rose-400" },
  { label: "Goethe German", dot: "bg-pink-400" },
  { label: "UK · USA · Canada", dot: "bg-sky-400" },
  { label: "Australia · Europe", dot: "bg-indigo-400" },
  { label: "APICS Supply Chain", dot: "bg-cyan-400" },
  { label: "CILT & CSCMP", dot: "bg-blue-400" },
  { label: "IGCSE & A-Level", dot: "bg-rose-400" },
  { label: "IB Diploma", dot: "bg-violet-400" },
  { label: "CBSE · ICSE · American", dot: "bg-fuchsia-400" },
  { label: "AI & Digital Marketing", dot: "bg-purple-400" },
];

export function AccreditationMarquee() {
  const repeated = [...CREDENTIALS, ...CREDENTIALS];

  return (
    <section
      aria-label="Supported curricula, exams and global standards"
      className="relative overflow-hidden border-b border-white/10 bg-gradient-to-r from-[#152436] via-[#20354E] to-[#1E1B4B] py-4 text-white"
    >
      <div className="marquee-wrapper overflow-hidden">
        <div className="animate-mentorix-marquee items-center gap-3 px-4">
          {repeated.map((item, idx) => (
            <span
              key={`${item.label}-${idx}`}
              className="inline-flex shrink-0 items-center gap-2 rounded-full border border-white/15 bg-white/8 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-white/95 backdrop-blur-sm"
            >
              <span
                className={`h-2 w-2 rounded-full ${item.dot}`}
                aria-hidden="true"
              />
              {item.label}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
