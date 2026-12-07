"use client";

import { useState, type FormEvent } from "react";
import { Plus, X } from "lucide-react";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";
import { FormField } from "@/components/admin/FormField";
import {
  INITIAL_ADMIN_SERVICES,
  SERVICE_IMAGE_OPTIONS,
} from "@/data/admin/services";
import type { AdminServiceItem } from "@/types/admin";

interface ServiceDraft {
  id: string | null;
  title: string;
  slug: string;
  description: string;
  image: string;
}

export function ServicesManager() {
  const [services, setServices] = useState<AdminServiceItem[]>(
    INITIAL_ADMIN_SERVICES
  );
  const [modalDraft, setModalDraft] = useState<ServiceDraft | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<AdminServiceItem | null>(
    null
  );

  const openAddModal = () => {
    setModalDraft({
      id: null,
      title: "",
      slug: "/services/",
      description: "",
      image: SERVICE_IMAGE_OPTIONS[0].src,
    });
  };

  const openEditModal = (service: AdminServiceItem) => {
    setModalDraft({
      id: service.id,
      title: service.title,
      slug: service.slug,
      description: service.description,
      image: service.image,
    });
  };

  const handleSaveService = (event: FormEvent) => {
    event.preventDefault();
    if (!modalDraft || !modalDraft.title.trim()) return;

    const imageOption =
      SERVICE_IMAGE_OPTIONS.find((opt) => opt.src === modalDraft.image) ??
      SERVICE_IMAGE_OPTIONS[0];

    if (modalDraft.id) {
      setServices((prev) =>
        prev.map((item) =>
          item.id === modalDraft.id
            ? {
                ...item,
                title: modalDraft.title.trim(),
                slug: modalDraft.slug.trim() || "/services/custom",
                description: modalDraft.description.trim(),
                image: imageOption.src,
                imageLabel: imageOption.label,
              }
            : item
        )
      );
    } else {
      setServices((prev) => [
        ...prev,
        {
          id: `srv-${Date.now()}`,
          title: modalDraft.title.trim(),
          slug: modalDraft.slug.trim() || "/services/new-service",
          description: modalDraft.description.trim(),
          image: imageOption.src,
          imageLabel: imageOption.label,
        },
      ]);
    }
    setModalDraft(null);
  };

  const handleConfirmDelete = () => {
    if (!deleteTarget) return;
    setServices((prev) => prev.filter((item) => item.id !== deleteTarget.id));
    setDeleteTarget(null);
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <p className="text-[14px] leading-[22px] text-admin-muted">
          Manage the core service offerings displayed on the Media Wave
          Technologies website (UI preview with local sample data).
        </p>
        <button
          type="button"
          onClick={openAddModal}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-[8px] bg-admin-primary text-white hover:bg-admin-primary-hover text-[14px] leading-[20px] font-medium shrink-0 transition-colors"
        >
          <Plus className="w-4 h-4" aria-hidden="true" />
          <span>Add Service</span>
        </button>
      </div>

      {/* Services Grid */}
      <section
        aria-label="Managed services"
        className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 items-stretch"
      >
        {services.map((service) => (
          <article
            key={service.id}
            className="bg-admin-surface border border-admin-border rounded-[12px] overflow-hidden flex flex-col justify-between h-full"
          >
            <div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={service.image}
                alt={service.title}
                className="w-full h-44 object-cover border-b border-admin-border"
              />
              <div className="p-5 flex flex-col gap-2">
                <h2 className="text-[16px] leading-[24px] font-semibold text-admin-ink">
                  {service.title}
                </h2>
                <p className="text-[13px] leading-[20px] text-admin-primary">
                  {service.slug}
                </p>
                <p className="text-[14px] leading-[22px] text-admin-muted">
                  {service.description}
                </p>
              </div>
            </div>
            <footer className="flex items-center justify-end gap-2 px-5 py-3 bg-admin-surface-low border-t border-admin-border">
              <button
                type="button"
                onClick={() => setDeleteTarget(service)}
                className="px-3 py-1.5 rounded-[8px] text-admin-error hover:bg-admin-error-bg text-[12px] leading-[16px] font-medium transition-colors"
              >
                Delete
              </button>
              <button
                type="button"
                onClick={() => openEditModal(service)}
                className="px-3 py-1.5 rounded-[8px] bg-admin-surface border border-admin-border text-admin-ink hover:border-admin-primary text-[12px] leading-[16px] font-medium transition-colors"
              >
                Edit Service
              </button>
            </footer>
          </article>
        ))}
      </section>

      {/* Add / Edit Service Modal */}
      {modalDraft ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="edit-srv-title"
        >
          <div
            className="fixed inset-0 bg-admin-ink/40"
            onClick={() => setModalDraft(null)}
            aria-hidden="true"
          />
          <form
            onSubmit={handleSaveService}
            className="relative z-10 rounded-[16px] bg-admin-surface border border-admin-border max-w-lg w-full shadow-xl overflow-hidden"
          >
            <header className="flex items-center justify-between px-6 py-4 border-b border-admin-border">
              <h2
                id="edit-srv-title"
                className="text-[18px] leading-[26px] font-semibold text-admin-ink"
              >
                {modalDraft.id ? "Edit Service" : "Add Service"}
              </h2>
              <button
                type="button"
                onClick={() => setModalDraft(null)}
                aria-label="Close dialog"
                className="w-8 h-8 rounded-[8px] flex items-center justify-center text-admin-muted hover:bg-admin-surface-low"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </header>
            <div className="p-6 flex flex-col gap-4">
              <FormField
                id="srv-title-input"
                label="Service Title"
                required
                placeholder="e.g. Cloud Infrastructure & DevOps"
                value={modalDraft.title}
                onChange={(e) =>
                  setModalDraft((prev) =>
                    prev ? { ...prev, title: e.target.value } : prev
                  )
                }
              />
              <FormField
                id="srv-slug-input"
                label="Page Link"
                placeholder="/services/..."
                value={modalDraft.slug}
                onChange={(e) =>
                  setModalDraft((prev) =>
                    prev ? { ...prev, slug: e.target.value } : prev
                  )
                }
              />
              <FormField
                as="textarea"
                rows={3}
                id="srv-desc-input"
                label="Description"
                value={modalDraft.description}
                onChange={(e) =>
                  setModalDraft((prev) =>
                    prev ? { ...prev, description: e.target.value } : prev
                  )
                }
              />
              <FormField
                as="select"
                id="srv-image-select"
                label="Cover Image Asset"
                value={modalDraft.image}
                options={SERVICE_IMAGE_OPTIONS.map((opt) => ({
                  label: opt.label,
                  value: opt.src,
                }))}
                onChange={(e) =>
                  setModalDraft((prev) =>
                    prev ? { ...prev, image: e.target.value } : prev
                  )
                }
              />
            </div>
            <footer className="flex items-center justify-end gap-3 px-6 py-4 bg-admin-surface-low border-t border-admin-border">
              <button
                type="button"
                onClick={() => setModalDraft(null)}
                className="px-4 py-2 rounded-[8px] bg-admin-surface border border-admin-border text-admin-ink text-[14px] leading-[20px] font-medium"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-[8px] bg-admin-primary text-white hover:bg-admin-primary-hover text-[14px] leading-[20px] font-medium"
              >
                Save Service
              </button>
            </footer>
          </form>
        </div>
      ) : null}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete this service?"
        description={
          deleteTarget
            ? `UI Preview: Remove "${deleteTarget.title}" from the sample services list. This only updates your current preview state.`
            : ""
        }
        confirmLabel="Delete Service"
        variant="danger"
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
