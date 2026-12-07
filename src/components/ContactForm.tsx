"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Mail,
  Phone,
  RotateCcw,
  Send,
} from "lucide-react";
import { contactContent } from "@/content/contact";
import { servicesList } from "@/content/services";
import { siteConfig } from "@/content/site";

interface FormValues {
  name: string;
  email: string;
  phone: string;
  topic: string;
  budget: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  service?: string;
  budget?: string;
  message?: string;
}

interface SubmittedRecord extends FormValues {
  id?: string;
  serviceLabel: string;
}

const topicOptions = [
  ...servicesList.map((service) => ({ value: service.id, label: service.title })),
  { value: "careers", label: "Careers / Open Application" },
  { value: "general", label: "General Inquiry" },
];

const budgetOptions = [
  { value: "", label: "Select estimated budget (optional)" },
  { value: "Not sure yet", label: "Not sure yet" },
  { value: "Under ₹1L", label: "Under ₹1L" },
  { value: "₹1L – ₹3L", label: "₹1L – ₹3L" },
  { value: "₹3L – ₹10L", label: "₹3L – ₹10L" },
  { value: "₹10L+", label: "₹10L+" },
];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const EMPTY_FORM: FormValues = {
  name: "",
  email: "",
  phone: "",
  topic: "web-design",
  budget: "",
  message: "",
};

export function ContactForm() {
  const searchParams = useSearchParams();
  const [values, setValues] = useState<FormValues>(EMPTY_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedRecord, setSubmittedRecord] = useState<SubmittedRecord | null>(
    null
  );
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const serviceParam = searchParams.get("service");
    const subjectParam = searchParams.get("subject");
    const roleParam = searchParams.get("role");

    const validValues = new Set(topicOptions.map((opt) => opt.value));

    if (serviceParam && validValues.has(serviceParam)) {
      setValues((prev) => ({ ...prev, topic: serviceParam }));
    } else if (subjectParam && validValues.has(subjectParam)) {
      setValues((prev) => ({
        ...prev,
        topic: subjectParam,
        message:
          roleParam && !prev.message
            ? `Applying regarding: ${roleParam}\n\nPortfolio / experience summary:`
            : prev.message,
      }));
    }
  }, [searchParams]);

  const validate = (data: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!data.name.trim() || data.name.trim().length < 2) {
      nextErrors.name = "Please enter your full name (at least 2 characters).";
    }
    if (!data.email.trim()) {
      nextErrors.email = "Please enter your email address.";
    } else if (!EMAIL_PATTERN.test(data.email.trim())) {
      nextErrors.email =
        "Please enter a valid email address (e.g., name@company.com).";
    }
    if (data.phone.trim() && data.phone.trim().replace(/[^\d]/g, "").length < 7) {
      nextErrors.phone =
        "Please enter a valid phone number or leave this field blank.";
    }
    if (!data.message.trim()) {
      nextErrors.message =
        "Please share your project details or inquiry message.";
    } else if (data.message.trim().length < 10) {
      nextErrors.message =
        "Please include at least 10 characters so our team has context.";
    }
    return nextErrors;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitError(null);

    const validationErrors = validate(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setSubmittedRecord(null);
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          phone: values.phone.trim(),
          service: values.topic,
          budget: values.budget.trim(),
          message: values.message.trim(),
        }),
      });

      const payload = (await response.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
        fieldErrors?: FormErrors;
        inquiry?: {
          id?: string;
          serviceLabel?: string;
        };
      } | null;

      if (!response.ok || !payload?.ok) {
        if (payload?.fieldErrors) {
          setErrors(payload.fieldErrors);
        }
        setSubmitError(
          payload?.error ||
            "Unable to submit your inquiry right now. Please try again."
        );
        return;
      }

      const fallbackLabel =
        topicOptions.find((opt) => opt.value === values.topic)?.label ??
        "Project Inquiry";

      setSubmittedRecord({
        ...values,
        id: payload.inquiry?.id,
        serviceLabel: payload.inquiry?.serviceLabel ?? fallbackLabel,
      });
      setCopied(false);
    } catch {
      setSubmitError(
        "Network error while sending your inquiry. Please check your connection and try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const buildPlainSummary = (data: SubmittedRecord) => {
    const lines = [
      data.id ? `Reference: ${data.id}` : null,
      `Name: ${data.name.trim()}`,
      `Email: ${data.email.trim()}`,
      data.phone.trim() ? `Phone: ${data.phone.trim()}` : null,
      `Topic: ${data.serviceLabel}`,
      data.budget.trim() ? `Budget: ${data.budget.trim()}` : null,
      "",
      "Details:",
      data.message.trim(),
    ].filter((line): line is string => line !== null);
    return lines.join("\n");
  };

  const handleCopySummary = async () => {
    if (!submittedRecord) return;
    try {
      await navigator.clipboard.writeText(buildPlainSummary(submittedRecord));
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const mailtoHref = submittedRecord
    ? `mailto:${siteConfig.generalEmail}?subject=${encodeURIComponent(
        `${submittedRecord.serviceLabel} — ${submittedRecord.name.trim()}`
      )}&body=${encodeURIComponent(buildPlainSummary(submittedRecord))}`
    : `mailto:${siteConfig.generalEmail}`;

  if (submittedRecord) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="flex flex-col gap-gutter-lg rounded-DEFAULT bg-mw-white border border-mw-cyan p-5 sm:p-gutter-xl shadow-sm"
      >
        <div className="flex items-start gap-gutter-md">
          <div className="w-10 h-10 rounded-DEFAULT bg-mw-cyan-tint text-mw-blue flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
          </div>
          <div className="flex flex-col gap-gutter-xs">
            <h3 className="mw-h3 font-bold uppercase text-mw-navy">
              {contactContent.form.successTitle}
            </h3>
            <p className="mw-paragraph text-mw-muted text-pretty">
              {contactContent.form.successDescription}
            </p>
          </div>
        </div>

        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md p-gutter-md rounded-DEFAULT bg-mw-surface border border-mw-border mw-caption">
          <div className="flex flex-col gap-0.5">
            <dt className="mw-label text-mw-subtle uppercase">Name</dt>
            <dd className="text-mw-navy font-medium">{submittedRecord.name}</dd>
          </div>
          <div className="flex flex-col gap-0.5">
            <dt className="mw-label text-mw-subtle uppercase">Email</dt>
            <dd className="text-mw-navy font-medium">{submittedRecord.email}</dd>
          </div>
          {submittedRecord.phone.trim() ? (
            <div className="flex flex-col gap-0.5">
              <dt className="mw-label text-mw-subtle uppercase">Phone</dt>
              <dd className="text-mw-navy font-medium">{submittedRecord.phone}</dd>
            </div>
          ) : null}
          <div className="flex flex-col gap-0.5">
            <dt className="mw-label text-mw-subtle uppercase">Service / Topic</dt>
            <dd className="text-mw-navy font-medium">
              {submittedRecord.serviceLabel}
            </dd>
          </div>
          {submittedRecord.budget.trim() ? (
            <div className="flex flex-col gap-0.5">
              <dt className="mw-label text-mw-subtle uppercase">Budget</dt>
              <dd className="text-mw-navy font-medium">
                {submittedRecord.budget}
              </dd>
            </div>
          ) : null}
          {submittedRecord.id ? (
            <div className="flex flex-col gap-0.5">
              <dt className="mw-label text-mw-subtle uppercase">Reference ID</dt>
              <dd className="text-mw-navy font-medium tabular-nums">
                {submittedRecord.id}
              </dd>
            </div>
          ) : null}
          <div className="sm:col-span-2 flex flex-col gap-0.5 pt-gutter-xs border-t border-mw-border">
            <dt className="mw-label text-mw-subtle uppercase">Details</dt>
            <dd className="mw-paragraph text-mw-muted whitespace-pre-wrap">
              {submittedRecord.message}
            </dd>
          </div>
        </dl>

        <div className="flex flex-wrap items-center gap-gutter-md">
          <button
            type="button"
            onClick={handleCopySummary}
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-2.5 rounded-DEFAULT bg-mw-cyan text-mw-cyan-ink mw-btn-text uppercase hover:bg-mw-cyan-hover transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mw-navy"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4" aria-hidden="true" />
                <span>Copied Summary</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" aria-hidden="true" />
                <span>Copy Summary</span>
              </>
            )}
          </button>

          <a
            href={mailtoHref}
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-2.5 rounded-DEFAULT bg-mw-coral text-mw-coral-ink mw-btn-text uppercase transition-colors duration-state-change hover:bg-mw-coral-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mw-cyan"
          >
            <Mail className="w-4 h-4" aria-hidden="true" />
            <span>Email Copy</span>
          </a>

          <button
            type="button"
            onClick={() => {
              setSubmittedRecord(null);
              setValues(EMPTY_FORM);
              setErrors({});
              setSubmitError(null);
            }}
            className="inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-2.5 rounded-DEFAULT text-mw-blue mw-btn-text uppercase hover:text-mw-navy transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mw-cyan"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>Send Another Inquiry</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-lg" noValidate>
      {(Object.keys(errors).length > 0 || submitError) && (
        <div
          role="alert"
          className="flex items-start gap-gutter-sm p-gutter-md rounded-DEFAULT bg-mw-error-bg border border-mw-error/40 text-mw-error"
        >
          <AlertCircle className="w-5 h-5 text-mw-error shrink-0 mt-0.5" aria-hidden="true" />
          <p className="mw-caption">
            {submitError ?? "Please review the highlighted fields before continuing."}
          </p>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg">
        <div className="flex flex-col gap-gutter-xs w-full">
          <label htmlFor="contact-name" className="mw-label text-mw-navy">
            Full name{" "}
            <span className="text-mw-coral-hover" aria-hidden="true">
              *
            </span>
          </label>
          <input
            id="contact-name"
            type="text"
            name="name"
            required
            autoComplete="name"
            disabled={isSubmitting}
            value={values.name}
            onChange={(e) => {
              setValues((prev) => ({ ...prev, name: e.target.value }));
              if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
            }}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            placeholder="Enter your full name"
            className={`w-full px-gutter-md py-3 rounded-DEFAULT bg-mw-white border text-mw-ink placeholder:text-mw-subtle font-body text-[16px] font-normal focus:outline-none focus:ring-2 ${
              errors.name
                ? "border-mw-error focus:border-mw-error focus:ring-mw-error/20"
                : "border-mw-border-strong focus:border-mw-cyan focus:ring-mw-cyan/25"
            }`}
          />
          {errors.name && (
            <p id="contact-name-error" className="mw-caption text-mw-error">
              {errors.name}
            </p>
          )}
        </div>

        <div className="flex flex-col gap-gutter-xs w-full">
          <label htmlFor="contact-email" className="mw-label text-mw-navy">
            Work email{" "}
            <span className="text-mw-coral-hover" aria-hidden="true">
              *
            </span>
          </label>
          <div className="relative flex items-center">
            <Mail
              aria-hidden="true"
              className="w-[18px] h-[18px] text-mw-subtle absolute left-3.5 pointer-events-none"
            />
            <input
              id="contact-email"
              type="email"
              name="email"
              required
              autoComplete="email"
              inputMode="email"
              disabled={isSubmitting}
              value={values.email}
              onChange={(e) => {
                setValues((prev) => ({ ...prev, email: e.target.value }));
                if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
              }}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "contact-email-error" : undefined}
              placeholder="name@company.com"
              className={`w-full pl-10 pr-gutter-md py-3 rounded-DEFAULT bg-mw-white border text-mw-ink placeholder:text-mw-subtle font-body text-[16px] font-normal focus:outline-none focus:ring-2 ${
                errors.email
                  ? "border-mw-error focus:border-mw-error focus:ring-mw-error/20"
                  : "border-mw-border-strong focus:border-mw-cyan focus:ring-mw-cyan/25"
              }`}
            />
          </div>
          {errors.email && (
            <p id="contact-email-error" className="mw-caption text-mw-error">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg">
        <div className="flex flex-col gap-gutter-xs w-full">
          <label htmlFor="contact-phone" className="mw-label text-mw-navy">
            Phone number{" "}
            <span className="text-mw-subtle font-normal">(optional)</span>
          </label>
          <div className="relative flex items-center">
            <Phone
              aria-hidden="true"
              className="w-[18px] h-[18px] text-mw-subtle absolute left-3.5 pointer-events-none"
            />
            <input
              id="contact-phone"
              type="tel"
              name="phone"
              autoComplete="tel"
              inputMode="tel"
              disabled={isSubmitting}
              value={values.phone}
              onChange={(e) => {
                setValues((prev) => ({ ...prev, phone: e.target.value }));
                if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
              }}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? "contact-phone-error" : undefined}
              placeholder="+91 00000 00000"
              className={`w-full pl-10 pr-gutter-md py-3 rounded-DEFAULT bg-mw-white border text-mw-ink placeholder:text-mw-subtle font-body text-[16px] font-normal focus:outline-none focus:ring-2 ${
                errors.phone
                  ? "border-mw-error focus:border-mw-error focus:ring-mw-error/20"
                  : "border-mw-border-strong focus:border-mw-cyan focus:ring-mw-cyan/25"
              }`}
            />
          </div>
          {errors.phone && (
            <p id="contact-phone-error" className="mw-caption text-mw-error">
              {errors.phone}
            </p>
          )}
        </div>

        <div className="flex flex-col gap-gutter-xs w-full">
          <label htmlFor="contact-topic" className="mw-label text-mw-navy">
            Service of interest
          </label>
          <select
            id="contact-topic"
            name="service"
            disabled={isSubmitting}
            value={values.topic}
            onChange={(e) =>
              setValues((prev) => ({ ...prev, topic: e.target.value }))
            }
            className="w-full px-gutter-md py-3 rounded-DEFAULT bg-mw-white border border-mw-border-strong text-mw-ink font-body text-[16px] font-normal focus:outline-none focus:border-mw-cyan focus:ring-2 focus:ring-mw-cyan/25"
          >
            {topicOptions.map((option) => (
              <option
                key={option.value}
                value={option.value}
                className="bg-mw-white text-mw-ink"
              >
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex flex-col gap-gutter-xs w-full">
        <label htmlFor="contact-budget" className="mw-label text-mw-navy">
          Estimated budget{" "}
          <span className="text-mw-subtle font-normal">(optional)</span>
        </label>
        <select
          id="contact-budget"
          name="budget"
          disabled={isSubmitting}
          value={values.budget}
          onChange={(e) =>
            setValues((prev) => ({ ...prev, budget: e.target.value }))
          }
          className="w-full px-gutter-md py-3 rounded-DEFAULT bg-mw-white border border-mw-border-strong text-mw-ink font-body text-[16px] font-normal focus:outline-none focus:border-mw-cyan focus:ring-2 focus:ring-mw-cyan/25"
        >
          {budgetOptions.map((option) => (
            <option
              key={option.value || "empty"}
              value={option.value}
              className="bg-mw-white text-mw-ink"
            >
              {option.label}
            </option>
          ))}
        </select>
      </div>

      <div className="flex flex-col gap-gutter-xs w-full">
        <label htmlFor="contact-message" className="mw-label text-mw-navy">
          Project details{" "}
          <span className="text-mw-coral-hover" aria-hidden="true">
            *
          </span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          required
          disabled={isSubmitting}
          value={values.message}
          onChange={(e) => {
            setValues((prev) => ({ ...prev, message: e.target.value }));
            if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
          }}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "contact-message-error" : undefined}
          placeholder="Share your goals, timeline, and any technical context..."
          className={`w-full px-gutter-md py-3 rounded-DEFAULT bg-mw-white border text-mw-ink placeholder:text-mw-subtle font-body text-[16px] font-normal focus:outline-none focus:ring-2 ${
            errors.message
              ? "border-mw-error focus:border-mw-error focus:ring-mw-error/20"
              : "border-mw-border-strong focus:border-mw-cyan focus:ring-mw-cyan/25"
          }`}
        />
        {errors.message && (
          <p id="contact-message-error" className="mw-caption text-mw-error">
            {errors.message}
          </p>
        )}
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md pt-gutter-sm">
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-3 rounded-DEFAULT bg-mw-cyan text-mw-cyan-ink mw-btn-text uppercase transition-colors duration-state-change hover:bg-mw-cyan-hover disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mw-navy"
        >
          <span>
            {isSubmitting ? "Sending Inquiry..." : contactContent.form.submitLabel}
          </span>
          <Send className="w-[18px] h-[18px]" aria-hidden="true" />
        </button>
        <span className="mw-caption text-mw-subtle">
          Direct response within one business day
        </span>
      </div>
    </form>
  );
}
