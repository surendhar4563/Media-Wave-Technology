"use client";

import { useState } from "react";
import { AdminBadge } from "@/components/admin/AdminBadge";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";
import { FormField } from "@/components/admin/FormField";
import { INITIAL_PAGE_CONTENT } from "@/data/admin/content";
import type { PageContentState, PageContentTabKey } from "@/types/admin";

const TABS: { key: PageContentTabKey; label: string }[] = [
  { key: "home", label: "Home" },
  { key: "about", label: "About" },
  { key: "contact", label: "Contact" },
];

export function PageContentManager() {
  const [activeTab, setActiveTab] = useState<PageContentTabKey>("home");
  const [content, setContent] = useState<PageContentState>(INITIAL_PAGE_CONTENT);
  const [publishOpen, setPublishOpen] = useState(false);
  const [statusNotice, setStatusNotice] = useState<string | null>(null);
  const [heroStatus, setHeroStatus] = useState<
    "Published" | "Draft Saved (Preview)"
  >("Published");

  const handleSaveDraft = () => {
    setHeroStatus("Draft Saved (Preview)");
    setStatusNotice(
      "Draft saved in browser UI preview only. No backend database or live site files were modified."
    );
  };

  const handleConfirmPublish = () => {
    setPublishOpen(false);
    setHeroStatus("Published");
    setStatusNotice(
      "Publish preview confirmed in UI state. Public website pages remain unchanged until a backend CMS is wired."
    );
  };

  return (
    <div className="max-w-5xl w-full flex flex-col gap-6">
      {/* Action Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <p className="text-[14px] leading-[22px] text-admin-muted">
          Edit sample headings, paragraphs, and call-to-action buttons across
          core website pages.
        </p>
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={handleSaveDraft}
            className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-[8px] bg-admin-surface text-admin-ink border border-admin-border hover:bg-admin-surface-low text-[14px] leading-[20px] font-medium transition-colors"
          >
            Save Draft
          </button>
          <button
            type="button"
            onClick={() => setPublishOpen(true)}
            className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-[8px] bg-admin-primary text-white hover:bg-admin-primary-hover text-[14px] leading-[20px] font-medium transition-colors"
          >
            Publish Changes
          </button>
        </div>
      </div>

      {statusNotice ? (
        <div
          role="status"
          className="px-4 py-3 rounded-[10px] bg-admin-tint border border-admin-border text-[13px] leading-[20px] text-admin-tint-ink"
        >
          {statusNotice}
        </div>
      ) : null}

      {/* Tabs */}
      <div>
        <div
          role="tablist"
          aria-label="Website pages"
          className="flex items-center gap-6 border-b border-admin-border"
        >
          {TABS.map((tab) => {
            const selected = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                id={`tab-${tab.key}`}
                aria-selected={selected}
                aria-controls={`panel-${tab.key}`}
                onClick={() => setActiveTab(tab.key)}
                className={`pb-3 border-b-2 text-[14px] leading-[20px] font-medium transition-colors ${
                  selected
                    ? "border-admin-primary text-admin-primary"
                    : "border-transparent text-admin-muted hover:text-admin-ink"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Home Panel */}
        {activeTab === "home" ? (
          <div
            role="tabpanel"
            id="panel-home"
            aria-labelledby="tab-home"
            className="pt-6 flex flex-col gap-6"
          >
            <section className="bg-admin-surface border border-admin-border rounded-[12px] p-6 flex flex-col gap-5">
              <div className="flex items-center justify-between border-b border-admin-border pb-3">
                <h2 className="text-[16px] leading-[24px] font-semibold text-admin-ink">
                  Hero Section
                </h2>
                <AdminBadge status={heroStatus} showDot={false} />
              </div>
              <FormField
                id="home-hero-heading"
                label="Main Heading"
                value={content.homeHero.heading}
                onChange={(e) =>
                  setContent((prev) => ({
                    ...prev,
                    homeHero: { ...prev.homeHero, heading: e.target.value },
                  }))
                }
              />
              <FormField
                as="textarea"
                rows={3}
                id="home-hero-paragraph"
                label="Hero Paragraph"
                value={content.homeHero.paragraph}
                onChange={(e) =>
                  setContent((prev) => ({
                    ...prev,
                    homeHero: { ...prev.homeHero, paragraph: e.target.value },
                  }))
                }
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <FormField
                  id="home-hero-button-text"
                  label="Primary Button Text"
                  value={content.homeHero.buttonText}
                  onChange={(e) =>
                    setContent((prev) => ({
                      ...prev,
                      homeHero: {
                        ...prev.homeHero,
                        buttonText: e.target.value,
                      },
                    }))
                  }
                />
                <FormField
                  id="home-hero-button-href"
                  label="Button Destination"
                  value={content.homeHero.buttonHref}
                  onChange={(e) =>
                    setContent((prev) => ({
                      ...prev,
                      homeHero: {
                        ...prev.homeHero,
                        buttonHref: e.target.value,
                      },
                    }))
                  }
                />
              </div>
            </section>

            <section className="bg-admin-surface border border-admin-border rounded-[12px] p-6 flex flex-col gap-5">
              <h2 className="text-[16px] leading-[24px] font-semibold text-admin-ink border-b border-admin-border pb-3">
                Consultation Banner
              </h2>
              <FormField
                id="home-consult-heading"
                label="Section Heading"
                value={content.homeConsultation.heading}
                onChange={(e) =>
                  setContent((prev) => ({
                    ...prev,
                    homeConsultation: {
                      ...prev.homeConsultation,
                      heading: e.target.value,
                    },
                  }))
                }
              />
              <FormField
                id="home-consult-cta"
                label="CTA Button Text"
                value={content.homeConsultation.ctaText}
                onChange={(e) =>
                  setContent((prev) => ({
                    ...prev,
                    homeConsultation: {
                      ...prev.homeConsultation,
                      ctaText: e.target.value,
                    },
                  }))
                }
              />
            </section>
          </div>
        ) : null}

        {/* About Panel */}
        {activeTab === "about" ? (
          <div
            role="tabpanel"
            id="panel-about"
            aria-labelledby="tab-about"
            className="pt-6 flex flex-col gap-6"
          >
            <section className="bg-admin-surface border border-admin-border rounded-[12px] p-6 flex flex-col gap-5">
              <h2 className="text-[16px] leading-[24px] font-semibold text-admin-ink border-b border-admin-border pb-3">
                Company Story
              </h2>
              <FormField
                id="about-heading"
                label="About Heading"
                value={content.aboutStory.heading}
                onChange={(e) =>
                  setContent((prev) => ({
                    ...prev,
                    aboutStory: {
                      ...prev.aboutStory,
                      heading: e.target.value,
                    },
                  }))
                }
              />
              <FormField
                as="textarea"
                rows={4}
                id="about-mission"
                label="Mission Paragraph"
                value={content.aboutStory.mission}
                onChange={(e) =>
                  setContent((prev) => ({
                    ...prev,
                    aboutStory: {
                      ...prev.aboutStory,
                      mission: e.target.value,
                    },
                  }))
                }
              />
              <FormField
                id="about-cta"
                label="Team CTA Button"
                value={content.aboutStory.ctaText}
                onChange={(e) =>
                  setContent((prev) => ({
                    ...prev,
                    aboutStory: {
                      ...prev.aboutStory,
                      ctaText: e.target.value,
                    },
                  }))
                }
              />
            </section>
          </div>
        ) : null}

        {/* Contact Panel */}
        {activeTab === "contact" ? (
          <div
            role="tabpanel"
            id="panel-contact"
            aria-labelledby="tab-contact"
            className="pt-6 flex flex-col gap-6"
          >
            <section className="bg-admin-surface border border-admin-border rounded-[12px] p-6 flex flex-col gap-5">
              <h2 className="text-[16px] leading-[24px] font-semibold text-admin-ink border-b border-admin-border pb-3">
                Contact Header &amp; Office Details
              </h2>
              <FormField
                id="contact-heading"
                label="Page Heading"
                value={content.contactHeader.heading}
                onChange={(e) =>
                  setContent((prev) => ({
                    ...prev,
                    contactHeader: {
                      ...prev.contactHeader,
                      heading: e.target.value,
                    },
                  }))
                }
              />
              <FormField
                as="textarea"
                rows={3}
                id="contact-intro"
                label="Intro Paragraph"
                value={content.contactHeader.intro}
                onChange={(e) =>
                  setContent((prev) => ({
                    ...prev,
                    contactHeader: {
                      ...prev.contactHeader,
                      intro: e.target.value,
                    },
                  }))
                }
              />
              <FormField
                id="contact-submit-label"
                label="Submit Button Label"
                value={content.contactHeader.submitLabel}
                onChange={(e) =>
                  setContent((prev) => ({
                    ...prev,
                    contactHeader: {
                      ...prev.contactHeader,
                      submitLabel: e.target.value,
                    },
                  }))
                }
              />
            </section>
          </div>
        ) : null}
      </div>

      <ConfirmDialog
        open={publishOpen}
        title="Publish page updates?"
        description="UI Preview: In a connected CMS, updated headings, paragraphs, and CTA buttons would go live on the public Media Wave website."
        confirmLabel="Publish Live (Preview)"
        onConfirm={handleConfirmPublish}
        onCancel={() => setPublishOpen(false)}
      />
    </div>
  );
}
