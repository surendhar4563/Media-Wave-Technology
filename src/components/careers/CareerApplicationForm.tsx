"use client";

import { useRef, useState, type FormEvent } from "react";
import {
  AlertCircle,
  CheckCircle2,
  FileUp,
  RotateCcw,
  Send,
} from "lucide-react";

interface CareerApplicationFormProps {
  roleSlug: string;
  roleTitle: string;
}

interface FormValues {
  candidateName: string;
  email: string;
  phone: string;
  experience: string;
  portfolioUrl: string;
  coverNote: string;
}

interface FieldErrors {
  candidateName?: string;
  email?: string;
  phone?: string;
  experience?: string;
  portfolioUrl?: string;
  resume?: string;
  coverNote?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ALLOWED_EXTENSIONS = new Set(["pdf", "doc", "docx"]);
const MAX_CLIENT_BYTES = 5 * 1024 * 1024;

const INITIAL_VALUES: FormValues = {
  candidateName: "",
  email: "",
  phone: "",
  experience: "",
  portfolioUrl: "",
  coverNote: "",
};

export function CareerApplicationForm({
  roleSlug,
  roleTitle,
}: CareerApplicationFormProps) {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedInfo, setSubmittedInfo] = useState<{
    id: string;
    candidateName: string;
    resumeName: string;
    message: string;
  } | null>(null);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const validate = (): FieldErrors => {
    const next: FieldErrors = {};

    if (!values.candidateName.trim() || values.candidateName.trim().length < 2) {
      next.candidateName = "Please enter your full name.";
    }
    if (!values.email.trim() || !EMAIL_PATTERN.test(values.email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (!values.phone.trim() || values.phone.trim().replace(/[^\d]/g, "").length < 7) {
      next.phone = "Please enter a valid phone number.";
    }
    if (
      values.portfolioUrl.trim() &&
      !values.portfolioUrl.trim().startsWith("http://") &&
      !values.portfolioUrl.trim().startsWith("https://")
    ) {
      next.portfolioUrl = "Portfolio URL must start with http:// or https://.";
    }

    if (!resumeFile) {
      next.resume = "Please attach your resume (PDF, DOC, or DOCX).";
    } else {
      const ext = resumeFile.name.split(".").pop()?.toLowerCase() ?? "";
      if (!ALLOWED_EXTENSIONS.has(ext)) {
        next.resume = "Allowed formats: PDF, DOC, DOCX.";
      } else if (resumeFile.size > MAX_CLIENT_BYTES) {
        next.resume = "Resume file must be 5 MB or smaller.";
      }
    }

    return next;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitError(null);

    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    if (!resumeFile) return;

    setIsSubmitting(true);
    try {
      const formData = new FormData();
      formData.append("roleSlug", roleSlug);
      formData.append("candidateName", values.candidateName.trim());
      formData.append("email", values.email.trim());
      formData.append("phone", values.phone.trim());
      formData.append("experience", values.experience.trim());
      formData.append("portfolioUrl", values.portfolioUrl.trim());
      formData.append("coverNote", values.coverNote.trim());
      formData.append("resume", resumeFile);

      const response = await fetch("/api/careers/applications", {
        method: "POST",
        body: formData,
      });

      const payload = (await response.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
        message?: string;
        fieldErrors?: FieldErrors;
        application?: {
          id?: string;
          candidateName?: string;
          resumeFile?: string;
        };
      } | null;

      if (!response.ok || !payload?.ok) {
        if (payload?.fieldErrors) {
          setErrors(payload.fieldErrors);
        }
        setSubmitError(
          payload?.error ||
            "Unable to submit your application right now. Please try again."
        );
        return;
      }

      setSubmittedInfo({
        id: payload.application?.id ?? "",
        candidateName: payload.application?.candidateName ?? values.candidateName,
        resumeName: payload.application?.resumeFile ?? resumeFile.name,
        message:
          payload.message ??
          `Your application for ${roleTitle} has been received.`,
      });
    } catch {
      setSubmitError(
        "Network error while uploading your application. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submittedInfo) {
    return (
      <div
        id="apply-role"
        role="status"
        aria-live="polite"
        className="scroll-mt-[12vh] p-6 sm:p-8 rounded-lg bg-mw-white border border-mw-cyan flex flex-col gap-5 shadow-sm"
      >
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 rounded-DEFAULT bg-mw-cyan-tint text-mw-blue flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
          </div>
          <div className="flex flex-col gap-1.5">
            <span className="mw-label uppercase tracking-[0.12em] text-mw-blue">
              Application Submitted
            </span>
            <h3 className="mw-h3 font-bold text-mw-navy">
              Thank you, {submittedInfo.candidateName}!
            </h3>
            <p className="mw-paragraph text-mw-muted text-pretty">
              {submittedInfo.message}
            </p>
          </div>
        </div>

        <dl className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 rounded-DEFAULT bg-mw-surface border border-mw-border mw-caption">
          <div>
            <dt className="mw-label text-mw-subtle uppercase">Role</dt>
            <dd className="text-mw-navy font-medium mt-0.5">{roleTitle}</dd>
          </div>
          <div>
            <dt className="mw-label text-mw-subtle uppercase">Resume File</dt>
            <dd className="text-mw-navy font-medium mt-0.5 truncate">
              {submittedInfo.resumeName}
            </dd>
          </div>
          {submittedInfo.id ? (
            <div>
              <dt className="mw-label text-mw-subtle uppercase">Reference ID</dt>
              <dd className="text-mw-navy font-medium mt-0.5 tabular-nums">
                {submittedInfo.id}
              </dd>
            </div>
          ) : null}
        </dl>

        <div>
          <button
            type="button"
            onClick={() => {
              setSubmittedInfo(null);
              setValues(INITIAL_VALUES);
              setResumeFile(null);
              setErrors({});
              setSubmitError(null);
              if (fileInputRef.current) {
                fileInputRef.current.value = "";
              }
            }}
            className="inline-flex items-center gap-2 mw-btn-text uppercase text-mw-blue hover:text-mw-navy transition-colors"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>Submit Another Application</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      id="apply-role"
      className="scroll-mt-[12vh] p-5 sm:p-8 rounded-lg bg-mw-surface border border-mw-border flex flex-col gap-6"
    >
      <div className="flex flex-col gap-1.5">
        <span className="mw-label uppercase tracking-[0.12em] text-mw-blue">
          Apply For This Role
        </span>
        <h3 className="mw-h3 font-bold text-mw-navy">
          Apply for {roleTitle}
        </h3>
        <p className="mw-caption text-mw-muted">
          Upload your resume (PDF, DOC, or DOCX, up to 5 MB). Fields marked with
          * are required.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
        {(Object.keys(errors).length > 0 || submitError) && (
          <div
            role="alert"
            className="flex items-start gap-2.5 p-3.5 rounded-DEFAULT bg-mw-error-bg border border-mw-error/40 text-mw-error"
          >
            <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
            <p className="mw-caption">
              {submitError ?? "Please review the highlighted fields below."}
            </p>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="apply-name" className="mw-label text-mw-navy">
              Full name <span className="text-mw-coral-hover">*</span>
            </label>
            <input
              id="apply-name"
              type="text"
              required
              disabled={isSubmitting}
              value={values.candidateName}
              onChange={(e) => {
                setValues((prev) => ({ ...prev, candidateName: e.target.value }));
                if (errors.candidateName) {
                  setErrors((prev) => ({ ...prev, candidateName: undefined }));
                }
              }}
              placeholder="Enter your full name"
              className={`w-full px-3.5 py-2.5 rounded-DEFAULT bg-mw-white border text-mw-ink placeholder:text-mw-subtle font-body text-[16px] focus:outline-none focus:ring-2 ${
                errors.candidateName
                  ? "border-mw-error focus:border-mw-error focus:ring-mw-error/20"
                  : "border-mw-border-strong focus:border-mw-cyan focus:ring-mw-cyan/25"
              }`}
            />
            {errors.candidateName ? (
              <p className="mw-caption text-mw-error">{errors.candidateName}</p>
            ) : null}
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="apply-email" className="mw-label text-mw-navy">
              Email address <span className="text-mw-coral-hover">*</span>
            </label>
            <input
              id="apply-email"
              type="email"
              required
              disabled={isSubmitting}
              value={values.email}
              onChange={(e) => {
                setValues((prev) => ({ ...prev, email: e.target.value }));
                if (errors.email) {
                  setErrors((prev) => ({ ...prev, email: undefined }));
                }
              }}
              placeholder="you@example.com"
              className={`w-full px-3.5 py-2.5 rounded-DEFAULT bg-mw-white border text-mw-ink placeholder:text-mw-subtle font-body text-[16px] focus:outline-none focus:ring-2 ${
                errors.email
                  ? "border-mw-error focus:border-mw-error focus:ring-mw-error/20"
                  : "border-mw-border-strong focus:border-mw-cyan focus:ring-mw-cyan/25"
              }`}
            />
            {errors.email ? (
              <p className="mw-caption text-mw-error">{errors.email}</p>
            ) : null}
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="apply-phone" className="mw-label text-mw-navy">
              Phone number <span className="text-mw-coral-hover">*</span>
            </label>
            <input
              id="apply-phone"
              type="tel"
              required
              disabled={isSubmitting}
              value={values.phone}
              onChange={(e) => {
                setValues((prev) => ({ ...prev, phone: e.target.value }));
                if (errors.phone) {
                  setErrors((prev) => ({ ...prev, phone: undefined }));
                }
              }}
              placeholder="+91 98765 43210"
              className={`w-full px-3.5 py-2.5 rounded-DEFAULT bg-mw-white border text-mw-ink placeholder:text-mw-subtle font-body text-[16px] focus:outline-none focus:ring-2 ${
                errors.phone
                  ? "border-mw-error focus:border-mw-error focus:ring-mw-error/20"
                  : "border-mw-border-strong focus:border-mw-cyan focus:ring-mw-cyan/25"
              }`}
            />
            {errors.phone ? (
              <p className="mw-caption text-mw-error">{errors.phone}</p>
            ) : null}
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="apply-experience" className="mw-label text-mw-navy">
              Years of experience{" "}
              <span className="text-mw-subtle font-normal">(optional)</span>
            </label>
            <input
              id="apply-experience"
              type="text"
              disabled={isSubmitting}
              value={values.experience}
              onChange={(e) =>
                setValues((prev) => ({ ...prev, experience: e.target.value }))
              }
              placeholder="e.g. 2+ years in React / Node.js"
              className="w-full px-3.5 py-2.5 rounded-DEFAULT bg-mw-white border border-mw-border-strong text-mw-ink placeholder:text-mw-subtle font-body text-[16px] focus:outline-none focus:border-mw-cyan focus:ring-2 focus:ring-mw-cyan/25"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="apply-portfolio" className="mw-label text-mw-navy">
              Portfolio / GitHub / LinkedIn{" "}
              <span className="text-mw-subtle font-normal">(optional)</span>
            </label>
            <input
              id="apply-portfolio"
              type="url"
              disabled={isSubmitting}
              value={values.portfolioUrl}
              onChange={(e) => {
                setValues((prev) => ({ ...prev, portfolioUrl: e.target.value }));
                if (errors.portfolioUrl) {
                  setErrors((prev) => ({ ...prev, portfolioUrl: undefined }));
                }
              }}
              placeholder="https://github.com/username"
              className={`w-full px-3.5 py-2.5 rounded-DEFAULT bg-mw-white border text-mw-ink placeholder:text-mw-subtle font-body text-[16px] focus:outline-none focus:ring-2 ${
                errors.portfolioUrl
                  ? "border-mw-error focus:border-mw-error focus:ring-mw-error/20"
                  : "border-mw-border-strong focus:border-mw-cyan focus:ring-mw-cyan/25"
              }`}
            />
            {errors.portfolioUrl ? (
              <p className="mw-caption text-mw-error">{errors.portfolioUrl}</p>
            ) : null}
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="apply-resume" className="mw-label text-mw-navy">
              Resume (PDF, DOC, DOCX) <span className="text-mw-coral-hover">*</span>
            </label>
            <label
              htmlFor="apply-resume"
              className={`flex items-center gap-3 px-3.5 py-2.5 rounded-DEFAULT bg-mw-white border cursor-pointer transition-colors ${
                errors.resume
                  ? "border-mw-error"
                  : "border-mw-border-strong hover:border-mw-cyan"
              }`}
            >
              <FileUp className="w-4 h-4 text-mw-blue shrink-0" aria-hidden="true" />
              <span className="font-body text-[14px] text-mw-ink truncate">
                {resumeFile ? resumeFile.name : "Choose resume file (max 5 MB)"}
              </span>
              <input
                ref={fileInputRef}
                id="apply-resume"
                type="file"
                accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                disabled={isSubmitting}
                onChange={(e) => {
                  const file = e.target.files?.[0] ?? null;
                  setResumeFile(file);
                  if (errors.resume) {
                    setErrors((prev) => ({ ...prev, resume: undefined }));
                  }
                }}
                className="sr-only"
              />
            </label>
            {errors.resume ? (
              <p className="mw-caption text-mw-error">{errors.resume}</p>
            ) : null}
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="apply-cover-note" className="mw-label text-mw-navy">
            Cover note / highlights{" "}
            <span className="text-mw-subtle font-normal">(optional)</span>
          </label>
          <textarea
            id="apply-cover-note"
            rows={3}
            disabled={isSubmitting}
            value={values.coverNote}
            onChange={(e) =>
              setValues((prev) => ({ ...prev, coverNote: e.target.value }))
            }
            placeholder="Briefly share recent projects, notice period, or preferred office (Chennai / Trichy)..."
            className="w-full px-3.5 py-2.5 rounded-DEFAULT bg-mw-white border border-mw-border-strong text-mw-ink placeholder:text-mw-subtle font-body text-[16px] focus:outline-none focus:border-mw-cyan focus:ring-2 focus:ring-mw-cyan/25"
          />
        </div>

        <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center justify-between gap-4 pt-1">
          <button
            type="submit"
            disabled={isSubmitting}
            className="mw-cta-btn mw-btn-text w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-mw-cyan text-mw-cyan-ink uppercase hover:bg-mw-cyan-hover disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mw-navy"
          >
            <span>{isSubmitting ? "Submitting..." : "Submit Application"}</span>
            <Send className="w-4 h-4" aria-hidden="true" />
          </button>
          <span className="mw-caption text-mw-subtle">
            Resumes are stored privately and reviewed only by our hiring team.
          </span>
        </div>
      </form>
    </div>
  );
}
