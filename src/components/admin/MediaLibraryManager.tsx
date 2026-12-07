"use client";

import { useMemo, useState, type FormEvent } from "react";
import { ImageOff, Search, Upload, X } from "lucide-react";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";
import { FormField } from "@/components/admin/FormField";
import { INITIAL_MEDIA_ITEMS } from "@/data/admin/media";
import type { AdminMediaFolder, AdminMediaItem } from "@/types/admin";

type FolderFilter = "all" | AdminMediaFolder;

export function MediaLibraryManager() {
  const [items, setItems] = useState<AdminMediaItem[]>(INITIAL_MEDIA_ITEMS);
  const [folderFilter, setFolderFilter] = useState<FolderFilter>("all");
  const [query, setQuery] = useState("");
  const [previewItem, setPreviewItem] = useState<AdminMediaItem | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<AdminMediaItem | null>(null);
  const [uploadOpen, setUploadOpen] = useState(false);
  const [uploadFilename, setUploadFilename] = useState("new_banner_preview.jpg");
  const [uploadFolder, setUploadFolder] =
    useState<AdminMediaFolder>("Services");

  const counts = useMemo(
    () => ({
      all: items.length,
      Services: items.filter((item) => item.folder === "Services").length,
      Pages: items.filter((item) => item.folder === "Pages").length,
    }),
    [items]
  );

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      const matchFolder =
        folderFilter === "all" || item.folder === folderFilter;
      const matchQuery =
        !q ||
        item.filename.toLowerCase().includes(q) ||
        item.folder.toLowerCase().includes(q);
      return matchFolder && matchQuery;
    });
  }, [items, folderFilter, query]);

  const handleUploadPreview = (event: FormEvent) => {
    event.preventDefault();
    const safeName = uploadFilename.trim() || "sample_upload.jpg";
    setItems((prev) => [
      {
        id: `media-${Date.now()}`,
        filename: safeName,
        folder: uploadFolder,
        dimensions: "1600 x 1066",
        size: "215 KB",
        src: "/images/hero/images/welcome.jpeg",
        alt: `${safeName} sample upload preview`,
      },
      ...prev,
    ]);
    setUploadOpen(false);
  };

  const handleConfirmDelete = () => {
    if (!deleteTarget) return;
    setItems((prev) => prev.filter((item) => item.id !== deleteTarget.id));
    setDeleteTarget(null);
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Upload & Filter Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-admin-surface border border-admin-border rounded-[12px] p-4">
        <div className="flex flex-wrap items-center gap-3">
          <label className="relative flex items-center w-full sm:w-64">
            <span className="sr-only">Search images</span>
            <Search
              className="w-4 h-4 text-admin-subtle absolute left-3 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search filenames or folders..."
              className="w-full rounded-[8px] border border-admin-border bg-admin-surface-low pl-9 pr-3 py-2 text-[13px] leading-[20px] text-admin-ink placeholder:text-admin-subtle focus:bg-admin-surface focus:border-admin-primary focus:ring-1 focus:ring-admin-primary"
            />
          </label>

          <div
            className="flex items-center gap-1.5"
            role="group"
            aria-label="Folder filter"
          >
            {(
              [
                { key: "all", label: `All (${counts.all})` },
                { key: "Services", label: `Services (${counts.Services})` },
                { key: "Pages", label: `Pages (${counts.Pages})` },
              ] as const
            ).map((btn) => {
              const active = folderFilter === btn.key;
              return (
                <button
                  key={btn.key}
                  type="button"
                  onClick={() => setFolderFilter(btn.key)}
                  className={`px-3 py-1.5 rounded-[8px] text-[12px] leading-[16px] font-medium transition-colors ${
                    active
                      ? "bg-admin-tint text-admin-primary"
                      : "text-admin-muted hover:bg-admin-surface-low"
                  }`}
                >
                  {btn.label}
                </button>
              );
            })}
          </div>
        </div>

        <button
          type="button"
          onClick={() => setUploadOpen(true)}
          className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-[8px] bg-admin-primary text-white hover:bg-admin-primary-hover text-[14px] leading-[20px] font-medium shrink-0 transition-colors"
        >
          <Upload className="w-4 h-4" aria-hidden="true" />
          <span>Upload Image</span>
        </button>
      </div>

      {/* Media Grid or Empty State */}
      {filteredItems.length > 0 ? (
        <section
          aria-label="Website images"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
        >
          {filteredItems.map((item) => (
            <article
              key={item.id}
              className="bg-admin-surface border border-admin-border rounded-[12px] overflow-hidden flex flex-col"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.src}
                alt={item.alt}
                className="w-full h-40 object-cover border-b border-admin-border"
              />
              <div className="p-4 flex flex-col gap-1 flex-1">
                <span className="text-[12px] leading-[16px] font-medium text-admin-primary">
                  {item.folder}
                </span>
                <h2 className="text-[14px] leading-[20px] font-semibold text-admin-ink truncate">
                  {item.filename}
                </h2>
                <p className="text-[13px] leading-[20px] text-admin-muted tabular-nums">
                  {item.dimensions} · {item.size}
                </p>
              </div>
              <footer className="flex items-center justify-between px-4 py-2.5 bg-admin-surface-low border-t border-admin-border">
                <button
                  type="button"
                  onClick={() => setPreviewItem(item)}
                  className="text-[12px] leading-[16px] font-medium text-admin-primary hover:underline"
                >
                  Preview
                </button>
                <button
                  type="button"
                  onClick={() => setDeleteTarget(item)}
                  className="text-[12px] leading-[16px] font-medium text-admin-error hover:underline"
                >
                  Delete
                </button>
              </footer>
            </article>
          ))}
        </section>
      ) : (
        <div className="bg-admin-surface border border-admin-border rounded-[12px] p-12 text-center flex flex-col items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-admin-tint text-admin-primary flex items-center justify-center">
            <ImageOff className="w-6 h-6" aria-hidden="true" />
          </div>
          <h2 className="text-[16px] leading-[24px] font-semibold text-admin-ink">
            No matching images
          </h2>
          <p className="text-[14px] leading-[22px] text-admin-muted max-w-md">
            Try clearing your search term or upload a sample asset to the Media
            Wave library preview.
          </p>
        </div>
      )}

      {/* Upload Preview Modal */}
      {uploadOpen ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="upload-modal-title"
        >
          <div
            className="fixed inset-0 bg-admin-ink/40"
            onClick={() => setUploadOpen(false)}
            aria-hidden="true"
          />
          <form
            onSubmit={handleUploadPreview}
            className="relative z-10 rounded-[16px] bg-admin-surface border border-admin-border max-w-md w-full shadow-xl overflow-hidden"
          >
            <header className="flex items-center justify-between px-6 py-4 border-b border-admin-border">
              <h2
                id="upload-modal-title"
                className="text-[18px] leading-[26px] font-semibold text-admin-ink"
              >
                Upload Website Image
              </h2>
              <button
                type="button"
                onClick={() => setUploadOpen(false)}
                aria-label="Close dialog"
                className="w-8 h-8 rounded-[8px] flex items-center justify-center text-admin-muted hover:bg-admin-surface-low"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </header>
            <div className="p-6 flex flex-col gap-4">
              <div className="border-2 border-dashed border-admin-border rounded-[12px] p-6 text-center bg-admin-surface-low flex flex-col items-center gap-2">
                <Upload
                  className="w-8 h-8 text-admin-primary"
                  aria-hidden="true"
                />
                <p className="text-[14px] leading-[20px] font-medium text-admin-ink">
                  UI-only upload dropzone
                </p>
                <p className="text-[12px] leading-[18px] text-admin-muted">
                  Adds a sample preview entry in browser state (no file storage
                  backend connected).
                </p>
              </div>
              <FormField
                id="upload-filename"
                label="Sample Filename"
                value={uploadFilename}
                onChange={(e) => setUploadFilename(e.target.value)}
              />
              <FormField
                as="select"
                id="upload-folder"
                label="Organize in Folder"
                value={uploadFolder}
                options={[
                  { label: "Services", value: "Services" },
                  { label: "Pages", value: "Pages" },
                ]}
                onChange={(e) =>
                  setUploadFolder(e.target.value as AdminMediaFolder)
                }
              />
            </div>
            <footer className="flex items-center justify-end gap-3 px-6 py-4 bg-admin-surface-low border-t border-admin-border">
              <button
                type="button"
                onClick={() => setUploadOpen(false)}
                className="px-4 py-2 rounded-[8px] bg-admin-surface border border-admin-border text-admin-ink text-[14px] leading-[20px] font-medium"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-[8px] bg-admin-primary text-white hover:bg-admin-primary-hover text-[14px] leading-[20px] font-medium"
              >
                Add Sample Asset
              </button>
            </footer>
          </form>
        </div>
      ) : null}

      {/* Image Preview Lightbox */}
      {previewItem ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="preview-modal-title"
        >
          <div
            className="fixed inset-0 bg-admin-ink/40"
            onClick={() => setPreviewItem(null)}
            aria-hidden="true"
          />
          <div className="relative z-10 rounded-[16px] bg-admin-surface border border-admin-border max-w-2xl w-full shadow-xl overflow-hidden">
            <header className="flex items-center justify-between px-6 py-4 border-b border-admin-border">
              <h2
                id="preview-modal-title"
                className="text-[16px] leading-[24px] font-semibold text-admin-ink"
              >
                {previewItem.filename}
              </h2>
              <button
                type="button"
                onClick={() => setPreviewItem(null)}
                aria-label="Close dialog"
                className="w-8 h-8 rounded-[8px] flex items-center justify-center text-admin-muted hover:bg-admin-surface-low"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </header>
            <div className="p-6">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={previewItem.src}
                alt={previewItem.alt}
                className="w-full max-h-[65vh] object-contain rounded-[8px] border border-admin-border bg-admin-surface-low"
              />
            </div>
          </div>
        </div>
      ) : null}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete image permanently?"
        description={
          deleteTarget
            ? `UI Preview: Remove "${deleteTarget.filename}" from this sample gallery view.`
            : ""
        }
        confirmLabel="Delete Image"
        variant="danger"
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
