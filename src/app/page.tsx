import { ABOUT_CONTENT, SITE_CONFIG } from "@/data/mentorix-content";
import { HeroInteractive } from "@/components/home/HeroInteractive";
import { AccreditationMarquee } from "@/components/home/AccreditationMarquee";
import { MentorixDistillScanner } from "@/components/home/MentorixDistillScanner";
import { DivisionsShowcase } from "@/components/home/DivisionsShowcase";
import { JourneyAndMission } from "@/components/home/JourneyAndMission";
import { AdvantageAndPathwayMatcher } from "@/components/home/AdvantageAndPathwayMatcher";
import { EnquiryForm } from "@/components/EnquiryForm";
import { StaggerReveal } from "@/components/animations/AnimeMotion";

export default function HomePage() {
  return (
    <>
      <HeroInteractive />
      <AccreditationMarquee />
      <MentorixDistillScanner />
      <DivisionsShowcase />
      <JourneyAndMission />
      <AdvantageAndPathwayMatcher />

      {/* ENQUIRE TODAY SECTION */}
      <section className="border-t border-border-subtle bg-gradient-to-br from-[#F0F9FF] via-[#F5F3FF] to-[#FFF1F2] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <StaggerReveal>
            <div
              data-reveal-item
              className="relative grid gap-10 overflow-hidden rounded-3xl border border-white/80 bg-white/95 p-6 shadow-[0_20px_50px_rgba(32,53,78,0.09)] backdrop-blur-md sm:p-10 lg:grid-cols-12 lg:p-12"
            >
              <div
                aria-hidden="true"
                className="absolute left-0 right-0 top-0 h-1.5 bg-gradient-to-r from-[#69BAF7] via-[#7C3AED] via-[#10B981] to-[#F97316]"
              />
              <div className="lg:col-span-5">
                <span className="inline-flex rounded-full bg-gradient-to-r from-sky-100 to-violet-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-indigo-800">
                  {SITE_CONFIG.ctaPrimary}
                </span>
                <h2 className="font-heading mt-3 text-3xl font-bold tracking-tight text-brand-navy">
                  Begin Your Journey with{" "}
                  <span className="bg-gradient-to-r from-[#0C66A8] to-[#7C3AED] bg-clip-text text-transparent">
                    Mentorix Institute
                  </span>
                </h2>
                <p className="mt-4 text-base leading-relaxed text-text-muted">
                  Speak with our advisors to discuss your academic or
                  professional goals and find the pathway that is right for you.
                </p>

                <div className="mt-6 rounded-2xl bg-surface-subtle p-5">
                  <p className="font-heading text-sm font-bold text-brand-navy">
                    {ABOUT_CONTENT.closingHighlight}
                  </p>
                  <div className="mt-4 space-y-2 text-sm text-text-muted">
                    <p>
                      <strong className="text-brand-navy">Email:</strong>{" "}
                      <a
                        href={`mailto:${SITE_CONFIG.email}`}
                        className="text-brand-sky-deep hover:underline"
                      >
                        {SITE_CONFIG.email}
                      </a>
                    </p>
                    <p>
                      <strong className="text-brand-navy">Phone:</strong>{" "}
                      <a
                        href={SITE_CONFIG.phoneHref}
                        className="text-brand-sky-deep hover:underline"
                      >
                        {SITE_CONFIG.phone}
                      </a>
                    </p>
                    <p>
                      <strong className="text-brand-navy">Location:</strong>{" "}
                      {SITE_CONFIG.location}
                    </p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7">
                <EnquiryForm compact />
              </div>
            </div>
          </StaggerReveal>
        </div>
      </section>
    </>
  );
}
