"use client";

import { useState } from "react";
import { Eye, X } from "lucide-react";
import { AdminBadge } from "@/components/admin/AdminBadge";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";
import { FormField } from "@/components/admin/FormField";
import { INITIAL_SEO_SETTINGS } from "@/data/admin/settings";
import type { AdminSeoPageConfig, SeoPageKey } from "@/types/admin";

const PAGE_ORDER: SeoPageKey[] = [
  "home",
  "about",
  "services",
  "careers",
  "contact",
];

export function SiteSettingsManager() {
  const [seoMap, setSeoMap] =
    useState<Record<SeoPageKey, AdminSeoPageConfig>>(INITIAL_SEO_SETTINGS);
  const [selectedPage, setSelectedPage] = useState<SeoPageKey>("home");
  const [saveState, setSaveState] = useState<
    "Draft Unsaved" | "Draft Saved (Preview)" | "Published"
  >("Draft Unsaved");
  const [previewOpen, setPreviewOpen] = useState(false);
  const [publishOpen, setPublishOpen] = useState(false);

  const current = seoMap[selectedPage];

  const updateCurrentField = (
    field: "metaTitle" | "metaDescription",
    value: string
  ) => {
    setSaveState("Draft Unsaved");
    setSeoMap((prev) => ({
      ...prev,
      [selectedPage]: {
        ...prev[selectedPage],
        [field]: value,
      },
    }));
  };

  return (
    <div className="max-w-5xl w-full flex flex-col gap-6">
      {/* Draft / Publish Bar */}
      <div className="bg-admin-surface border border-admin-border rounded-[12px] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <AdminBadge status={saveState} />
          <span className="text-[13px] leading-[20px] text-admin-muted">
            Sample SEO configuration · UI preview only
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setPreviewOpen(true)}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-[8px] text-admin-primary hover:bg-admin-tint text-[14px] leading-[20px] font-medium transition-colors"
          >
            <Eye className="w-4 h-4" aria-hidden="true" />
            <span>Preview Page</span>
          </button>
          <button
            type="button"
            onClick={() => setSaveState("Draft Saved (Preview)")}
            className="px-4 py-2 rounded-[8px] bg-admin-surface border border-admin-border text-admin-ink hover:bg-admin-surface-low text-[14px] leading-[20px] font-medium transition-colors"
          >
            Save Draft
          </button>
          <button
            type="button"
            onClick={() => setPublishOpen(true)}
            className="px-4 py-2 rounded-[8px] bg-admin-primary text-white hover:bg-admin-primary-hover text-[14px] leading-[20px] font-medium transition-colors"
          >
            Publish Settings
          </button>
        </div>
      </div>

      {/* Page SEO Selector & Form */}
      <section className="bg-admin-surface border border-admin-border rounded-[12px] p-6 flex flex-col gap-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-admin-border pb-4">
          <div>
            <h2 className="text-[16px] leading-[24px] font-semibold text-admin-ink">
              SEO Metadata
            </h2>
            <p className="text-[13px] leading-[20px] text-admin-muted">
              Configure search engine titles and descriptions per page.
            </p>
          </div>
          <label className="flex items-center gap-2">
            <span className="text-[12px] leading-[16px] font-medium text-admin-muted">
              Page:
            </span>
            <select
              value={selectedPage}
              onChange={(e) => setSelectedPage(e.target.value as SeoPageKey)}
              className="rounded-[8px] border border-admin-border bg-admin-surface px-3 py-1.5 text-[13px] leading-[20px] text-admin-ink focus:border-admin-primary focus:ring-1 focus:ring-admin-primary"
            >
              {PAGE_ORDER.map((key) => (
                <option key={key} value={key}>
                  {seoMap[key].label}
                </option>
              ))}
            </select>
          </label>
        </div>

        <FormField
          id="seo-meta-title"
          label="SEO Meta Title"
          counterText={`${current.metaTitle.length} / 60 chars`}
          value={current.metaTitle}
          onChange={(e) => updateCurrentField("metaTitle", e.target.value)}
        />

        <FormField
          as="textarea"
          rows={3}
          id="seo-meta-description"
          label="SEO Meta Description"
          counterText={`${current.metaDescription.length} / 160 chars`}
          value={current.metaDescription}
          onChange={(e) =>
            updateCurrentField("metaDescription", e.target.value)
          }
        />
      </section>

      {/* Search Snippet Preview */}
      <section className="bg-admin-surface border border-admin-border rounded-[12px] p-6 flex flex-col gap-3">
        <h2 className="text-[14px] leading-[20px] font-semibold text-admin-muted">
          Search Engine Snippet Preview
        </h2>
        <div className="p-4 rounded-[8px] bg-admin-surface-low border border-admin-border flex flex-col gap-1 max-w-2xl">
          <span className="text-[13px] leading-[20px] text-admin-muted">
            {current.url}
          </span>
          <p className="text-[16px] leading-[24px] font-semibold text-admin-primary">
            {current.metaTitle}
          </p>
          <p className="text-[13px] leading-[20px] text-admin-muted">
            {current.metaDescription}
          </p>
        </div>
      </section>

      {/* Page Preview Modal */}
      {previewOpen ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="seo-prev-title"
        >
          <div
            className="fixed inset-0 bg-admin-ink/40"
            onClick={() => setPreviewOpen(false)}
            aria-hidden="true"
          />
          <div className="relative z-10 rounded-[16px] bg-admin-surface border border-admin-border max-w-xl w-full shadow-xl overflow-hidden">
            <header className="flex items-center justify-between px-6 py-4 border-b border-admin-border">
              <h2
                id="seo-prev-title"
                className="text-[18px] leading-[26px] font-semibold text-admin-ink"
              >
                Sample Page Preview ({current.label})
              </h2>
              <button
                type="button"
                onClick={() => setPreviewOpen(false)}
                aria-label="Close dialog"
                className="w-8 h-8 rounded-[8px] flex items-center justify-center text-admin-muted hover:bg-admin-surface-low"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </header>
            <div className="p-6 flex flex-col gap-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={current.previewImage}
                alt={current.previewAlt}
                className="w-full h-48 object-cover rounded-[8px] border border-admin-border"
              />
              <h3 className="text-[22px] leading-[30px] font-semibold text-admin-ink">
                {current.previewHeading}
              </h3>
              <p className="text-[14px] leading-[22px] text-admin-muted">
                {current.previewSummary}
              </p>
            </div>
          </div>
        </div>
      ) : null}

      <ConfirmDialog
        open={publishOpen}
        title="Publish SEO settings?"
        description="UI Preview: In a production CMS, updated meta titles and descriptions would sync to the public Media Wave metadata."
        confirmLabel="Publish Live (Preview)"
        onConfirm={() => {
          setSaveState("Published");
          setPublishOpen(false);
        }}
        onCancel={() => setPublishOpen(false)}
      />
    </div>
  );
}
