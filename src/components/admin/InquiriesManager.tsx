"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { AlertCircle, Trash2, X } from "lucide-react";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";
import { DataTable, type DataTableColumn } from "@/components/admin/DataTable";
import type { AdminInquiry, InquiryStatus } from "@/types/admin";

type InquiryFilter = "all" | InquiryStatus;

const INQUIRY_STATUSES: InquiryStatus[] = ["New", "In Progress", "Replied"];

export function InquiriesManager() {
  const router = useRouter();
  const [inquiries, setInquiries] = useState<AdminInquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState<InquiryFilter>("all");
  const [selectedInquiry, setSelectedInquiry] = useState<AdminInquiry | null>(
    null
  );
  const [deleteTarget, setDeleteTarget] = useState<AdminInquiry | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);

  const loadInquiries = useCallback(async () => {
    setLoading(true);
    setErrorMessage(null);
    try {
      const response = await fetch("/api/admin/inquiries", {
        cache: "no-store",
      });
      if (response.status === 401) {
        router.push("/admin/login");
        return;
      }
      const payload = (await response.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
        inquiries?: AdminInquiry[];
      } | null;

      if (!response.ok || !payload?.ok) {
        setErrorMessage(
          payload?.error || "Unable to load contact inquiries from the server."
        );
        return;
      }

      setInquiries(payload.inquiries ?? []);
    } catch {
      setErrorMessage("Network error while loading contact inquiries.");
    } finally {
      setLoading(false);
    }
  }, [router]);

  useEffect(() => {
    void loadInquiries();
  }, [loadInquiries]);

  const filteredInquiries = useMemo(
    () =>
      statusFilter === "all"
        ? inquiries
        : inquiries.filter((item) => item.status === statusFilter),
    [inquiries, statusFilter]
  );

  const updateStatus = async (id: string, status: InquiryStatus) => {
    setBusyId(id);
    setErrorMessage(null);
    try {
      const response = await fetch(`/api/admin/inquiries/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });

      if (response.status === 401) {
        router.push("/admin/login");
        return;
      }

      const payload = (await response.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
        inquiry?: AdminInquiry;
      } | null;

      if (!response.ok || !payload?.ok || !payload.inquiry) {
        setErrorMessage(payload?.error || "Failed to update inquiry status.");
        return;
      }

      const updated = payload.inquiry;
      setInquiries((prev) =>
        prev.map((item) => (item.id === id ? updated : item))
      );
      setSelectedInquiry((prev) => (prev && prev.id === id ? updated : prev));
      router.refresh();
    } catch {
      setErrorMessage("Network error while updating inquiry status.");
    } finally {
      setBusyId(null);
    }
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    const id = deleteTarget.id;
    setBusyId(id);
    setErrorMessage(null);
    try {
      const response = await fetch(`/api/admin/inquiries/${id}`, {
        method: "DELETE",
      });

      if (response.status === 401) {
        router.push("/admin/login");
        return;
      }

      const payload = (await response.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
      } | null;

      if (!response.ok || !payload?.ok) {
        setErrorMessage(payload?.error || "Failed to delete inquiry.");
        return;
      }

      setInquiries((prev) => prev.filter((item) => item.id !== id));
      if (selectedInquiry?.id === id) {
        setSelectedInquiry(null);
      }
      setDeleteTarget(null);
      router.refresh();
    } catch {
      setErrorMessage("Network error while deleting inquiry.");
    } finally {
      setBusyId(null);
    }
  };

  const columns: DataTableColumn<AdminInquiry>[] = [
    {
      key: "sender",
      header: "Sender",
      cell: (inq) => (
        <div>
          <div className="text-[14px] leading-[22px] font-medium text-admin-ink">
            {inq.sender}
          </div>
          <div className="text-[13px] leading-[20px] text-admin-muted">
            {inq.email}
          </div>
        </div>
      ),
    },
    {
      key: "subject",
      header: "Service & Budget",
      cell: (inq) => (
        <div>
          <div className="text-[14px] leading-[22px] text-admin-ink">
            {inq.topic}
          </div>
          {inq.budget ? (
            <div className="text-[12px] leading-[18px] text-admin-muted">
              Budget: {inq.budget}
            </div>
          ) : null}
        </div>
      ),
    },
    {
      key: "received",
      header: "Received",
      cell: (inq) => (
        <span className="text-[13px] leading-[20px] text-admin-muted tabular-nums whitespace-nowrap">
          {inq.received}
        </span>
      ),
    },
    {
      key: "status",
      header: "Status",
      cell: (inq) => (
        <select
          aria-label={`Status for ${inq.sender}`}
          disabled={busyId === inq.id}
          value={inq.status}
          onChange={(e) =>
            void updateStatus(inq.id, e.target.value as InquiryStatus)
          }
          className="rounded-[8px] border border-admin-border bg-admin-surface px-2.5 py-1 text-[12px] leading-[16px] font-medium text-admin-ink focus:border-admin-primary focus:ring-1 focus:ring-admin-primary"
        >
          {INQUIRY_STATUSES.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>
      ),
    },
    {
      key: "action",
      header: "Actions",
      align: "right",
      cell: (inq) => (
        <div className="whitespace-nowrap inline-flex items-center gap-3">
          <button
            type="button"
            onClick={() => setSelectedInquiry(inq)}
            className="text-[12px] leading-[16px] font-medium text-admin-primary hover:underline"
          >
            View Details
          </button>
          <button
            type="button"
            onClick={() => setDeleteTarget(inq)}
            aria-label={`Delete inquiry from ${inq.sender}`}
            className="text-admin-muted hover:text-admin-error p-1 rounded"
          >
            <Trash2 className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="flex flex-col gap-6">
      {errorMessage ? (
        <div
          role="alert"
          className="flex items-center gap-2.5 px-4 py-3 rounded-[12px] bg-admin-error-bg text-admin-error-ink text-[13px] leading-[20px]"
        >
          <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{errorMessage}</span>
        </div>
      ) : null}

      {/* Filters */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div
          className="flex flex-wrap items-center gap-2"
          role="group"
          aria-label="Inquiry status filter"
        >
          {(
            [
              { key: "all", label: `All (${inquiries.length})` },
              {
                key: "New",
                label: `New (${inquiries.filter((i) => i.status === "New").length})`,
              },
              {
                key: "In Progress",
                label: `In Progress (${inquiries.filter((i) => i.status === "In Progress").length})`,
              },
              {
                key: "Replied",
                label: `Replied (${inquiries.filter((i) => i.status === "Replied").length})`,
              },
            ] as const
          ).map((btn) => {
            const active = statusFilter === btn.key;
            return (
              <button
                key={btn.key}
                type="button"
                onClick={() => setStatusFilter(btn.key)}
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
        <p className="text-[13px] leading-[20px] text-admin-muted">
          Live submissions from the public Contact form
        </p>
      </div>

      {loading ? (
        <div className="bg-admin-surface border border-admin-border rounded-[12px] p-8 text-center text-[14px] text-admin-muted">
          Loading contact inquiries...
        </div>
      ) : (
        <DataTable
          columns={columns}
          rows={filteredInquiries}
          getRowKey={(inq) => inq.id}
          emptyMessage="No contact inquiries match this status filter."
        />
      )}

      {/* Inquiry Detail Slide-Over Drawer */}
      {selectedInquiry ? (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="inq-drawer-sender"
        >
          <div
            className="fixed inset-0 bg-admin-ink/40"
            onClick={() => setSelectedInquiry(null)}
            aria-hidden="true"
          />
          <aside className="relative z-10 w-full max-w-md bg-admin-surface border-l border-admin-border min-h-screen shadow-xl flex flex-col">
            <header className="flex items-center justify-between px-6 py-4 border-b border-admin-border">
              <div>
                <h2
                  id="inq-drawer-sender"
                  className="text-[18px] leading-[26px] font-semibold text-admin-ink"
                >
                  {selectedInquiry.sender}
                </h2>
                <p className="text-[13px] leading-[20px] text-admin-muted">
                  {selectedInquiry.email}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedInquiry(null)}
                aria-label="Close inquiry drawer"
                className="w-8 h-8 rounded-[8px] flex items-center justify-center text-admin-muted hover:bg-admin-surface-low"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </header>
            <div className="p-6 flex flex-col gap-5 overflow-y-auto">
              <dl className="grid grid-cols-2 gap-3 p-3.5 rounded-[8px] bg-admin-surface-low border border-admin-border text-[13px]">
                <div>
                  <dt className="text-[11px] uppercase text-admin-muted">
                    Service
                  </dt>
                  <dd className="font-medium text-admin-ink mt-0.5">
                    {selectedInquiry.topic}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] uppercase text-admin-muted">
                    Phone
                  </dt>
                  <dd className="font-medium text-admin-ink mt-0.5">
                    {selectedInquiry.phone || "Not provided"}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] uppercase text-admin-muted">
                    Budget
                  </dt>
                  <dd className="font-medium text-admin-ink mt-0.5">
                    {selectedInquiry.budget || "Not specified"}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] uppercase text-admin-muted">
                    Received
                  </dt>
                  <dd className="font-medium text-admin-ink mt-0.5">
                    {selectedInquiry.received}
                  </dd>
                </div>
              </dl>

              <div>
                <h3 className="text-[12px] leading-[16px] font-medium text-admin-muted mb-1">
                  Submission Message
                </h3>
                <p className="text-[14px] leading-[22px] text-admin-ink whitespace-pre-wrap">
                  {selectedInquiry.message}
                </p>
              </div>

              <div className="flex flex-col gap-2 pt-4 border-t border-admin-border">
                <span className="text-[12px] leading-[16px] font-medium text-admin-muted">
                  Update Inquiry Status
                </span>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    disabled={busyId === selectedInquiry.id}
                    onClick={() =>
                      void updateStatus(selectedInquiry.id, "In Progress")
                    }
                    className="px-3 py-1.5 rounded-[8px] bg-admin-warning-bg text-admin-warning-ink text-[12px] leading-[16px] font-medium"
                  >
                    Mark In Progress
                  </button>
                  <button
                    type="button"
                    disabled={busyId === selectedInquiry.id}
                    onClick={() =>
                      void updateStatus(selectedInquiry.id, "Replied")
                    }
                    className="px-3 py-1.5 rounded-[8px] bg-admin-success-bg text-admin-success-ink text-[12px] leading-[16px] font-medium"
                  >
                    Mark Replied
                  </button>
                </div>
              </div>
            </div>
          </aside>
        </div>
      ) : null}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete inquiry?"
        description={
          deleteTarget
            ? `Permanently delete the inquiry from "${deleteTarget.sender}"? This action cannot be undone.`
            : ""
        }
        confirmLabel="Delete Inquiry"
        variant="danger"
        onConfirm={() => void confirmDelete()}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
