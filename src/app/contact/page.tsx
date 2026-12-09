import { Suspense } from "react";
import type { Metadata } from "next";
import { Globe, Mail, MapPin, Phone } from "lucide-react";
import { SITE_CONFIG } from "@/data/mentorix-content";
import { EnquiryFormFromParams } from "@/components/EnquiryFormFromParams";

export const metadata: Metadata = {
  title: "Contact & Enquire Today",
  description:
    "Begin your journey with Mentorix Institute in Dubai. Speak with our education and corporate training advisors at +971 50 435 2021 or info@mentorixinstitute.com.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact & Enquire Today | Mentorix Institute",
    description:
      "Speak with Mentorix Institute advisors in Dubai or online at +971 50 435 2021 or info@mentorixinstitute.com.",
    url: "/contact",
    images: ["/images/og-cover.png"],
  },
};

export default function ContactPage() {

  return (
    <>
      <section className="border-b border-border-subtle bg-surface-subtle py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-brand-sky-deep">
            Contact &amp; Enquiry · {SITE_CONFIG.location}
          </p>
          <h1 className="font-heading mt-2 max-w-3xl text-3xl font-bold tracking-tight text-brand-navy sm:text-5xl">
            Begin Your Journey with Mentorix Institute
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-text-muted sm:text-lg">
            Speak with our advisors to discuss your academic or professional
            goals and find the pathway that is right for you.
          </p>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Contact Info */}
            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-2xl border border-border-subtle bg-surface-subtle p-6">
                <h2 className="font-heading text-lg font-bold text-brand-navy">
                  Direct Advisory Channels
                </h2>
                <p className="mt-2 text-sm text-text-muted">
                  Supporting learners in-centre in Dubai and online across the
                  UAE, GCC and internationally.
                </p>

                <dl className="mt-6 space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <Phone
                      className="mt-0.5 h-5 w-5 shrink-0 text-brand-sky-deep"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="font-semibold text-brand-navy">Phone</dt>
                      <dd className="mt-0.5">
                        <a
                          href={SITE_CONFIG.phoneHref}
                          className="font-medium text-brand-sky-deep hover:underline"
                        >
                          {SITE_CONFIG.phone}
                        </a>
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail
                      className="mt-0.5 h-5 w-5 shrink-0 text-brand-sky-deep"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="font-semibold text-brand-navy">Email</dt>
                      <dd className="mt-0.5">
                        <a
                          href={`mailto:${SITE_CONFIG.email}`}
                          className="font-medium text-brand-sky-deep hover:underline"
                        >
                          {SITE_CONFIG.email}
                        </a>
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin
                      className="mt-0.5 h-5 w-5 shrink-0 text-brand-sky-deep"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="font-semibold text-brand-navy">Location</dt>
                      <dd className="mt-0.5 text-text-muted">
                        {SITE_CONFIG.location} ({SITE_CONFIG.regionReach})
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Globe
                      className="mt-0.5 h-5 w-5 shrink-0 text-brand-sky-deep"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="font-semibold text-brand-navy">Website</dt>
                      <dd className="mt-0.5 text-text-muted">
                        {SITE_CONFIG.brochureDomain}
                      </dd>
                    </div>
                  </div>
                </dl>
              </div>

              <div className="rounded-2xl bg-brand-navy p-6 text-white">
                <p className="text-xs font-semibold uppercase tracking-wider text-brand-sky">
                  Our Promise
                </p>
                <p className="font-heading mt-2 text-lg font-bold">
                  {SITE_CONFIG.tagline}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-brand-ice/90">
                  Every consultation is built around your goals, academic
                  background, timeline and budget — with honest, practical
                  advice from day one.
                </p>
              </div>
            </div>

            {/* Enquiry Form */}
            <div className="rounded-3xl border border-border-subtle bg-white p-6 shadow-sm sm:p-8 lg:col-span-7">
              <h2 className="font-heading text-2xl font-bold text-brand-navy">
                {SITE_CONFIG.ctaPrimary}
              </h2>
              <p className="mt-1.5 mb-6 text-sm text-text-muted">
                Select your service of interest and tell us a little about your
                goals.
              </p>
              <Suspense
                fallback={
                  <div className="h-[460px] animate-pulse rounded-2xl bg-surface-subtle" />
                }
              >
                <EnquiryFormFromParams />
              </Suspense>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
