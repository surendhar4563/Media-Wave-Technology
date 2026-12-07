"use client";

import { useEffect } from "react";
import { X } from "lucide-react";

interface ConfirmDialogProps {
  open: boolean;
  title: string;
  description: string;
  confirmLabel: string;
  cancelLabel?: string;
  variant?: "primary" | "danger";
  onConfirm: () => void;
  onCancel: () => void;
}

export function ConfirmDialog({
  open,
  title,
  description,
  confirmLabel,
  cancelLabel = "Cancel",
  variant = "primary",
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onCancel();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onCancel]);

  if (!open) return null;

  const confirmButtonClasses =
    variant === "danger"
      ? "bg-admin-error text-white hover:bg-admin-error-ink"
      : "bg-admin-primary text-white hover:bg-admin-primary-hover";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role={variant === "danger" ? "alertdialog" : "dialog"}
      aria-modal="true"
      aria-labelledby="confirm-dialog-title"
    >
      <div
        className="fixed inset-0 bg-admin-ink/40"
        onClick={onCancel}
        aria-hidden="true"
      />
      <div className="relative z-10 rounded-[16px] bg-admin-surface border border-admin-border max-w-md w-full shadow-xl overflow-hidden">
        <header className="flex items-start justify-between gap-4 px-6 pt-6 pb-2">
          <h2
            id="confirm-dialog-title"
            className="text-[18px] leading-[26px] font-semibold text-admin-ink"
          >
            {title}
          </h2>
          <button
            type="button"
            onClick={onCancel}
            aria-label="Close dialog"
            className="w-8 h-8 rounded-[8px] flex items-center justify-center text-admin-muted hover:bg-admin-surface-low shrink-0"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </header>
        <div className="px-6 py-2">
          <p className="text-[14px] leading-[22px] text-admin-muted">
            {description}
          </p>
        </div>
        <footer className="flex items-center justify-end gap-3 px-6 py-4 mt-4 bg-admin-surface-low border-t border-admin-border">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 rounded-[8px] bg-admin-surface border border-admin-border text-admin-ink text-[14px] leading-[20px] font-medium hover:bg-admin-surface-mid transition-colors"
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className={`px-4 py-2 rounded-[8px] text-[14px] leading-[20px] font-medium transition-colors ${confirmButtonClasses}`}
          >
            {confirmLabel}
          </button>
        </footer>
      </div>
    </div>
  );
}
