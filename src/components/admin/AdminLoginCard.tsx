"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AlertCircle, Eye, EyeOff, Lock } from "lucide-react";
import { FormField } from "@/components/admin/FormField";

export function AdminLoginCard() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setErrorMessage(null);

    if (!email.trim() || !password) {
      setErrorMessage("Please enter both your email address and password.");
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch("/api/admin/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: email.trim(),
          password,
        }),
      });

      const payload = (await response.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
      } | null;

      if (!response.ok || !payload?.ok) {
        setErrorMessage(
          payload?.error || "Sign-in failed. Please verify your credentials."
        );
        return;
      }

      router.push("/admin");
      router.refresh();
    } catch {
      setErrorMessage("Network error while signing in. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full max-w-md bg-admin-surface border border-admin-border rounded-[16px] shadow-sm overflow-hidden">
      <div className="px-6 pt-7 pb-5 border-b border-admin-border flex flex-col items-center text-center gap-3">
        <span
          className="w-11 h-11 rounded-[10px] bg-admin-primary flex items-center justify-center"
          aria-hidden="true"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M3 15C5.5 15 6.5 9 9 9C11.5 9 12.5 15 15 15C17.5 15 18.5 9 21 9"
              stroke="#FFFFFF"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M3 19C5.5 19 6.5 14 9 14C11.5 14 12.5 19 15 19C17.5 19 18.5 14 21 14"
              stroke="#93CCFF"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
        <div>
          <h1 className="text-[22px] leading-[30px] font-semibold text-admin-ink">
            Media Wave Admin
          </h1>
          <p className="text-[13px] leading-[20px] text-admin-muted mt-1">
            Private content and recruitment workspace
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="p-6 flex flex-col gap-4" noValidate>
        {errorMessage ? (
          <div
            role="alert"
            className="flex items-start gap-2.5 px-3.5 py-3 rounded-[10px] bg-admin-error-bg text-admin-error-ink text-[12px] leading-[18px]"
          >
            <AlertCircle
              className="w-4 h-4 text-admin-error shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <p>{errorMessage}</p>
          </div>
        ) : null}

        <FormField
          id="admin-login-email"
          label="Work Email"
          type="email"
          required
          disabled={isSubmitting}
          placeholder="admin@mediawavetech.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <FormField
          id="admin-login-password"
          label="Password"
          type={showPassword ? "text" : "password"}
          required
          disabled={isSubmitting}
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          rightAdornment={
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="p-1 text-admin-muted hover:text-admin-ink rounded"
            >
              {showPassword ? (
                <EyeOff className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Eye className="w-4 h-4" aria-hidden="true" />
              )}
            </button>
          }
        />

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-[8px] bg-admin-primary text-white hover:bg-admin-primary-hover disabled:opacity-60 disabled:cursor-not-allowed text-[14px] leading-[20px] font-medium transition-colors mt-1"
        >
          <Lock className="w-4 h-4" aria-hidden="true" />
          <span>{isSubmitting ? "Signing In..." : "Sign In"}</span>
        </button>

        <div className="pt-3 border-t border-admin-border flex flex-col gap-2">
          <Link
            href="/"
            className="text-center text-[12px] leading-[18px] text-admin-muted hover:text-admin-ink py-1"
          >
            Back to Public Website
          </Link>
        </div>
      </form>
    </div>
  );
}
