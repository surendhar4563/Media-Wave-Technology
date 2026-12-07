"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  Download,
  ExternalLink,
  FileText,
  Search,
  ShieldCheck,
  Trash2,
  X,
} from "lucide-react";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";
import { DataTable, type DataTableColumn } from "@/components/admin/DataTable";
import type { AdminApplication, ApplicationStatus } from "@/types/admin";

type ApplicationFilter = "all" | ApplicationStatus;

const STATUS_OPTIONS: ApplicationStatus[] = [
  "New",
  "Reviewing",
  "Shortlisted",
  "Rejected",
];

export function ApplicationsManager() {
  const router = useRouter();
  const [applications, setApplications] = useState<AdminApplication[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState<ApplicationFilter>("all");
  const [query, setQuery] = useState("");
  const [selectedCandidate, setSelectedCandidate] =
    useState<AdminApplication | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<AdminApplication | null>(
    null
  );
  const [busyId, setBusyId] = useState<string | null>(null);

  const loadApplications = useCallback(async () => {
    setLoading(true);
    setErrorMessage(null);
    try {
      const response = await fetch("/api/admin/applications", {
        cache: "no-store",
      });
      if (response.status === 401) {
        router.push("/admin/login");
        return;
      }

      const payload = (await response.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
        applications?: AdminApplication[];
      } | null;

      if (!response.ok || !payload?.ok) {
        setErrorMessage(payload?.error || "Unable to load job applications.");
        return;
      }

      setApplications(payload.applications ?? []);
    } catch {
      setErrorMessage("Network error while loading job applications.");
    } finally {
      setLoading(false);
    }
  }, [router]);

  useEffect(() => {
    void loadApplications();
  }, [loadApplications]);

  const filteredApplications = useMemo(() => {
    const q = query.trim().toLowerCase();
    return applications.filter((item) => {
      const matchStatus =
        statusFilter === "all" || item.status === statusFilter;
      const matchQuery =
        !q ||
        item.candidateName.toLowerCase().includes(q) ||
        item.role.toLowerCase().includes(q) ||
        item.email.toLowerCase().includes(q);
      return matchStatus && matchQuery;
    });
  }, [applications, statusFilter, query]);

  const updateCandidateStatus = async (
    id: string,
    status: ApplicationStatus
  ) => {
    setBusyId(id);
    setErrorMessage(null);
    try {
      const response = await fetch(`/api/admin/applications/${id}`, {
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
        application?: AdminApplication;
      } | null;

      if (!response.ok || !payload?.ok || !payload.application) {
        setErrorMessage(
          payload?.error || "Failed to update application status."
        );
        return;
      }

      const updated = payload.application;
      setApplications((prev) =>
        prev.map((item) => (item.id === id ? updated : item))
      );
      setSelectedCandidate((prev) => (prev && prev.id === id ? updated : prev));
      router.refresh();
    } catch {
      setErrorMessage("Network error while updating application status.");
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
      const response = await fetch(`/api/admin/applications/${id}`, {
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
        setErrorMessage(payload?.error || "Failed to delete application.");
        return;
      }
      setApplications((prev) => prev.filter((item) => item.id !== id));
      if (selectedCandidate?.id === id) {
        setSelectedCandidate(null);
      }
      setDeleteTarget(null);
      router.refresh();
    } catch {
      setErrorMessage("Network error while deleting application.");
    } finally {
      setBusyId(null);
    }
  };

  const columns: DataTableColumn<AdminApplication>[] = [
    {
      key: "candidate",
      header: "Candidate",
      cell: (app) => (
        <div>
          <div className="text-[14px] leading-[22px] font-medium text-admin-ink">
            {app.candidateName}
          </div>
          <div className="text-[13px] leading-[20px] text-admin-muted">
            {app.email}
          </div>
        </div>
      ),
    },
    {
      key: "role",
      header: "Applied Role",
      cell: (app) => (
        <span className="text-[14px] leading-[22px] text-admin-muted">
          {app.role}
        </span>
      ),
    },
    {
      key: "submitted",
      header: "Submitted",
      cell: (app) => (
        <span className="text-[13px] leading-[20px] text-admin-muted tabular-nums whitespace-nowrap">
          {app.submitted}
        </span>
      ),
    },
    {
      key: "status",
      header: "Status",
      cell: (app) => (
        <select
          aria-label={`Update status for ${app.candidateName}`}
          disabled={busyId === app.id}
          value={app.status}
          onChange={(e) =>
            void updateCandidateStatus(
              app.id,
              e.target.value as ApplicationStatus
            )
          }
          className="rounded-[8px] border border-admin-border bg-admin-surface px-2.5 py-1 text-[12px] leading-[16px] font-medium text-admin-ink focus:border-admin-primary focus:ring-1 focus:ring-admin-primary"
        >
          {STATUS_OPTIONS.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      ),
    },
    {
      key: "resume",
      header: "Actions",
      align: "right",
      cell: (app) => (
        <div className="whitespace-nowrap inline-flex items-center gap-3">
          <button
            type="button"
            onClick={() => setSelectedCandidate(app)}
            className="text-[12px] leading-[16px] font-medium text-admin-primary hover:underline"
          >
            View Details
          </button>
          <button
            type="button"
            onClick={() => setDeleteTarget(app)}
            aria-label={`Delete application from ${app.candidateName}`}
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

      {/* Privacy Notice */}
      <div className="flex items-center gap-3 px-4 py-3 rounded-[12px] bg-admin-tint border border-admin-border text-admin-tint-ink">
        <ShieldCheck
          className="w-5 h-5 text-admin-primary shrink-0"
          aria-hidden="true"
        />
        <p className="text-[13px] leading-[20px]">
          Confidential Recruitment Area — Candidate resumes are stored privately
          outside public web roots and are accessible only via authenticated
          admin sessions.
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div
          className="flex flex-wrap items-center gap-2"
          role="group"
          aria-label="Application status filter"
        >
          {(
            [
              { key: "all", label: `All (${applications.length})` },
              {
                key: "New",
                label: `New (${applications.filter((a) => a.status === "New").length})`,
              },
              {
                key: "Reviewing",
                label: `Reviewing (${applications.filter((a) => a.status === "Reviewing").length})`,
              },
              {
                key: "Shortlisted",
                label: `Shortlisted (${applications.filter((a) => a.status === "Shortlisted").length})`,
              },
              {
                key: "Rejected",
                label: `Rejected (${applications.filter((a) => a.status === "Rejected").length})`,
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

        <label className="relative flex items-center w-full sm:w-64">
          <span className="sr-only">Filter applicants</span>
          <Search
            className="w-4 h-4 text-admin-subtle absolute left-3 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter by candidate or role..."
            className="w-full rounded-[8px] border border-admin-border bg-admin-surface pl-9 pr-3 py-2 text-[13px] leading-[20px] text-admin-ink placeholder:text-admin-subtle focus:border-admin-primary focus:ring-1 focus:ring-admin-primary"
          />
        </label>
      </div>

      {loading ? (
        <div className="bg-admin-surface border border-admin-border rounded-[12px] p-8 text-center text-[14px] text-admin-muted">
          Loading job applications...
        </div>
      ) : (
        <DataTable
          columns={columns}
          rows={filteredApplications}
          getRowKey={(app) => app.id}
          emptyMessage="No applications match your filter criteria."
        />
      )}

      {/* Candidate Resume Slide-Over Drawer */}
      {selectedCandidate ? (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-drawer-name"
        >
          <div
            className="fixed inset-0 bg-admin-ink/40"
            onClick={() => setSelectedCandidate(null)}
            aria-hidden="true"
          />
          <aside className="relative z-10 w-full max-w-md bg-admin-surface border-l border-admin-border min-h-screen shadow-xl flex flex-col">
            <header className="flex items-center justify-between px-6 py-4 border-b border-admin-border">
              <div>
                <h2
                  id="resume-drawer-name"
                  className="text-[18px] leading-[26px] font-semibold text-admin-ink"
                >
                  {selectedCandidate.candidateName}
                </h2>
                <p className="text-[13px] leading-[20px] text-admin-muted">
                  {selectedCandidate.role}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCandidate(null)}
                aria-label="Close resume drawer"
                className="w-8 h-8 rounded-[8px] flex items-center justify-center text-admin-muted hover:bg-admin-surface-low"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </header>

            <div className="p-6 flex flex-col gap-5 overflow-y-auto">
              <dl className="grid grid-cols-2 gap-3 p-3.5 rounded-[8px] bg-admin-surface-low border border-admin-border text-[13px]">
                <div>
                  <dt className="text-[11px] uppercase text-admin-muted">
                    Email
                  </dt>
                  <dd className="font-medium text-admin-ink mt-0.5 break-all">
                    {selectedCandidate.email}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] uppercase text-admin-muted">
                    Phone
                  </dt>
                  <dd className="font-medium text-admin-ink mt-0.5">
                    {selectedCandidate.phone || "Not provided"}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] uppercase text-admin-muted">
                    Experience
                  </dt>
                  <dd className="font-medium text-admin-ink mt-0.5">
                    {selectedCandidate.experience || "Not specified"}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] uppercase text-admin-muted">
                    Submitted
                  </dt>
                  <dd className="font-medium text-admin-ink mt-0.5">
                    {selectedCandidate.submitted}
                  </dd>
                </div>
                {selectedCandidate.portfolioUrl ? (
                  <div className="col-span-2">
                    <dt className="text-[11px] uppercase text-admin-muted">
                      Portfolio / Profile
                    </dt>
                    <dd className="mt-0.5">
                      <a
                        href={selectedCandidate.portfolioUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-admin-primary hover:underline break-all"
                      >
                        <span>{selectedCandidate.portfolioUrl}</span>
                        <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                      </a>
                    </dd>
                  </div>
                ) : null}
              </dl>

              <div className="p-4 rounded-[8px] bg-admin-surface-low border border-admin-border flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <FileText
                    className="w-6 h-6 text-admin-primary shrink-0"
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <p className="text-[14px] leading-[20px] font-semibold text-admin-ink truncate">
                      {selectedCandidate.resumeFile}
                    </p>
                    <p className="text-[13px] leading-[20px] text-admin-muted">
                      Private attachment · {selectedCandidate.resumeSize}
                    </p>
                  </div>
                </div>
                {selectedCandidate.resumeDownloadUrl ? (
                  <a
                    href={selectedCandidate.resumeDownloadUrl}
                    download={selectedCandidate.resumeFile}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[8px] bg-admin-primary text-white hover:bg-admin-primary-hover text-[12px] leading-[16px] font-medium shrink-0 transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Download</span>
                  </a>
                ) : null}
              </div>

              <div>
                <h3 className="text-[12px] leading-[16px] font-medium text-admin-muted mb-1">
                  Cover Note
                </h3>
                <p className="text-[14px] leading-[22px] text-admin-ink whitespace-pre-wrap">
                  {selectedCandidate.coverNote || "No cover note provided."}
                </p>
              </div>
            </div>
          </aside>
        </div>
      ) : null}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete application?"
        description={
          deleteTarget
            ? `Permanently delete the application and stored resume for "${deleteTarget.candidateName}"?`
            : ""
        }
        confirmLabel="Delete Application"
        variant="danger"
        onConfirm={() => void confirmDelete()}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
