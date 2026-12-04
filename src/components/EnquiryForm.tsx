"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Mail, Phone, Send } from "lucide-react";
import { DIVISIONS, SITE_CONFIG } from "@/data/mentorix-content";

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  division?: string;
}

export function EnquiryForm({
  defaultDivision = "",
  compact = false,
}: {
  defaultDivision?: string;
  compact?: boolean;
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [division, setDivision] = useState(defaultDivision);
  const [deliveryMode, setDeliveryMode] = useState("In-Centre (Dubai)");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!name.trim()) next.name = "Please enter your full name.";
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (!phone.trim() || phone.trim().length < 7) {
      next.phone = "Please enter a valid phone or WhatsApp number.";
    }
    if (!division) {
      next.division = "Please select a division or service of interest.";
    }
    return next;
  };

  const selectedDivisionObj = DIVISIONS.find((d) => d.slug === division);
  const divisionLabel = selectedDivisionObj
    ? `${selectedDivisionObj.number}. ${selectedDivisionObj.title}`
    : division === "general"
      ? "General Academic / Training Consultation"
      : "General Enquiry";

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `Enquiry — ${divisionLabel} (${name.trim() || "Prospective Learner"})`
    );
    const body = encodeURIComponent(
      [
        `Name: ${name.trim()}`,
        `Email: ${email.trim()}`,
        `Phone / WhatsApp: ${phone.trim()}`,
        `Division of Interest: ${divisionLabel}`,
        `Preferred Mode: ${deliveryMode}`,
        "",
        "Goals / Message:",
        message.trim() || "Please contact me regarding this programme.",
      ].join("\n")
    );
    return `mailto:${SITE_CONFIG.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div
        role="status"
        className="rounded-2xl border border-brand-sky/50 bg-surface-tint p-6 sm:p-8"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2
            className="mt-0.5 h-6 w-6 shrink-0 text-brand-sky-deep"
            aria-hidden="true"
          />
          <div>
            <h3 className="font-heading text-xl font-bold text-brand-navy">
              Enquiry Prepared for Mentorix Advisors
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-text-muted">
              Thank you, <strong className="text-brand-navy">{name}</strong>. Your
              enquiry for{" "}
              <strong className="text-brand-navy">{divisionLabel}</strong> (
              {deliveryMode}) is ready. Send it directly via email or call our
              Dubai advisory team now:
            </p>

            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={buildMailtoHref()}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-brand-navy px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-navy-deep"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                Open in Email Client
              </a>
              <a
                href={SITE_CONFIG.phoneHref}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-brand-navy/25 bg-white px-5 py-2.5 text-sm font-semibold text-brand-navy transition-colors hover:bg-surface-subtle"
              >
                <Phone className="h-4 w-4 text-brand-sky-deep" aria-hidden="true" />
                Call {SITE_CONFIG.phone}
              </a>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="inline-flex min-h-[44px] cursor-pointer items-center rounded-full px-4 py-2.5 text-sm font-semibold text-brand-sky-deep hover:underline"
              >
                Edit details
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div className={compact ? "grid gap-4 sm:grid-cols-2" : "grid gap-4 sm:grid-cols-2"}>
        <div>
          <label
            htmlFor="enquiry-name"
            className="block text-sm font-semibold text-brand-navy"
          >
            Full Name <span className="text-red-600">*</span>
          </label>
          <input
            id="enquiry-name"
            name="name"
            type="text"
            autoComplete="name"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
            }}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "enquiry-name-error" : undefined}
            placeholder="Your full name"
            className="mt-1.5 w-full rounded-xl border border-border-subtle bg-white px-4 py-2.5 text-sm text-brand-navy placeholder:text-text-muted/60 focus:border-brand-sky focus:outline-none"
          />
          {errors.name && (
            <p id="enquiry-name-error" className="mt-1 text-xs font-medium text-red-600">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="enquiry-email"
            className="block text-sm font-semibold text-brand-navy"
          >
            Email Address <span className="text-red-600">*</span>
          </label>
          <input
            id="enquiry-email"
            name="email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
            }}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "enquiry-email-error" : undefined}
            placeholder="you@example.com"
            className="mt-1.5 w-full rounded-xl border border-border-subtle bg-white px-4 py-2.5 text-sm text-brand-navy placeholder:text-text-muted/60 focus:border-brand-sky focus:outline-none"
          />
          {errors.email && (
            <p id="enquiry-email-error" className="mt-1 text-xs font-medium text-red-600">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="enquiry-phone"
            className="block text-sm font-semibold text-brand-navy"
          >
            Phone / WhatsApp <span className="text-red-600">*</span>
          </label>
          <input
            id="enquiry-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
            }}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "enquiry-phone-error" : undefined}
            placeholder="+971 50 000 0000"
            className="mt-1.5 w-full rounded-xl border border-border-subtle bg-white px-4 py-2.5 text-sm text-brand-navy placeholder:text-text-muted/60 focus:border-brand-sky focus:outline-none"
          />
          {errors.phone && (
            <p id="enquiry-phone-error" className="mt-1 text-xs font-medium text-red-600">
              {errors.phone}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="enquiry-mode"
            className="block text-sm font-semibold text-brand-navy"
          >
            Preferred Learning Mode
          </label>
          <select
            id="enquiry-mode"
            name="deliveryMode"
            value={deliveryMode}
            onChange={(e) => setDeliveryMode(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-border-subtle bg-white px-4 py-2.5 text-sm text-brand-navy focus:border-brand-sky focus:outline-none"
          >
            <option value="In-Centre (Dubai)">In-Centre (Dubai)</option>
            <option value="Live Online">Live Online</option>
            <option value="Corporate / On-Site">Corporate / On-Site</option>
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="enquiry-division"
          className="block text-sm font-semibold text-brand-navy"
        >
          Division of Interest <span className="text-red-600">*</span>
        </label>
        <select
          id="enquiry-division"
          name="division"
          value={division}
          onChange={(e) => {
            setDivision(e.target.value);
            if (errors.division) setErrors((prev) => ({ ...prev, division: undefined }));
          }}
          aria-invalid={Boolean(errors.division)}
          aria-describedby={errors.division ? "enquiry-division-error" : undefined}
          className="mt-1.5 w-full rounded-xl border border-border-subtle bg-white px-4 py-2.5 text-sm text-brand-navy focus:border-brand-sky focus:outline-none"
        >
          <option value="">Select a division...</option>
          {DIVISIONS.map((d) => (
            <option key={d.slug} value={d.slug}>
              {d.number}. {d.title}
            </option>
          ))}
          <option value="general">General Advisory / Not Sure Yet</option>
        </select>
        {errors.division && (
          <p id="enquiry-division-error" className="mt-1 text-xs font-medium text-red-600">
            {errors.division}
          </p>
        )}
      </div>

      {!compact && (
        <div>
          <label
            htmlFor="enquiry-message"
            className="block text-sm font-semibold text-brand-navy"
          >
            Academic or Career Goals
          </label>
          <textarea
            id="enquiry-message"
            name="message"
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Tell us about your target university, exam, curriculum, or team training goals..."
            className="mt-1.5 w-full rounded-xl border border-border-subtle bg-white px-4 py-2.5 text-sm text-brand-navy placeholder:text-text-muted/60 focus:border-brand-sky focus:outline-none"
          />
        </div>
      )}

      <div className="pt-1">
        <button
          type="submit"
          className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#20354E] via-[#0C66A8] to-[#6366F1] px-7 py-3 text-sm font-semibold text-white shadow-md shadow-indigo-500/20 transition-all hover:-translate-y-0.5 hover:shadow-lg sm:w-auto"
        >
          <Send className="h-4 w-4" aria-hidden="true" />
          {SITE_CONFIG.ctaPrimary}
        </button>
      </div>
    </form>
  );
}
