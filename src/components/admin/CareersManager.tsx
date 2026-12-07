"use client";

import { useCallback, useEffect, useMemo, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { AlertCircle, Plus, Trash2, X } from "lucide-react";
import { AdminBadge } from "@/components/admin/AdminBadge";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";
import { DataTable, type DataTableColumn } from "@/components/admin/DataTable";
import { FormField } from "@/components/admin/FormField";
import type { AdminJobOpening, JobStatus } from "@/types/admin";

type JobFilter = "all" | JobStatus;

interface JobDraft {
  id: string | null;
  title: string;
  code: string;
  department: string;
  location: string;
  employmentType: string;
  summary: string;
  technicalSkillsText: string;
  softSkillsText: string;
  relevantExperience: string;
  qualifications: string;
}

function splitLines(text: string): string[] {
  return text
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
}

export function CareersManager() {
  const router = useRouter();
  const [jobs, setJobs] = useState<AdminJobOpening[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [modalError, setModalError] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [statusFilter, setStatusFilter] = useState<JobFilter>("all");
  const [jobModal, setJobModal] = useState<JobDraft | null>(null);
  const [publishTarget, setPublishTarget] = useState<AdminJobOpening | null>(
    null
  );
  const [closeTarget, setCloseTarget] = useState<AdminJobOpening | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<AdminJobOpening | null>(
    null
  );

  const loadJobs = useCallback(async () => {
    setLoading(true);
    setErrorMessage(null);
    try {
      const response = await fetch("/api/admin/careers", { cache: "no-store" });
      if (response.status === 401) {
        router.push("/admin/login");
        return;
      }

      const payload = (await response.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
        jobs?: AdminJobOpening[];
      } | null;

      if (!response.ok || !payload?.ok) {
        setErrorMessage(payload?.error || "Unable to load job openings.");
        return;
      }

      setJobs(payload.jobs ?? []);
    } catch {
      setErrorMessage("Network error while loading job openings.");
    } finally {
      setLoading(false);
    }
  }, [router]);

  useEffect(() => {
    void loadJobs();
  }, [loadJobs]);

  const counts = useMemo(
    () => ({
      all: jobs.length,
      published: jobs.filter((j) => j.status === "published").length,
      draft: jobs.filter((j) => j.status === "draft").length,
      closed: jobs.filter((j) => j.status === "closed").length,
    }),
    [jobs]
  );

  const filteredJobs = useMemo(
    () =>
      statusFilter === "all"
        ? jobs
        : jobs.filter((job) => job.status === statusFilter),
    [jobs, statusFilter]
  );

  const openEditModal = (job: AdminJobOpening) => {
    setModalError(null);
    setJobModal({
      id: job.id,
      title: job.title,
      code: job.code ?? "",
      department: job.department,
      location: job.location,
      employmentType: job.employmentType ?? "Full-time",
      summary: job.summary,
      technicalSkillsText: (job.requirements?.technicalSkills ?? []).join("\n"),
      softSkillsText: (job.requirements?.softSkills ?? []).join("\n"),
      relevantExperience: job.requirements?.relevantExperience ?? "",
      qualifications: job.requirements?.qualifications ?? "",
    });
  };

  const saveJobWithStatus = async (
    event: FormEvent | null,
    targetStatus: JobStatus
  ) => {
    event?.preventDefault();
    if (!jobModal) return;

    if (!jobModal.title.trim() || jobModal.title.trim().length < 2) {
      setModalError("Please enter a role title (at least 2 characters).");
      return;
    }
    if (!jobModal.summary.trim() || jobModal.summary.trim().length < 10) {
      setModalError("Please enter a role summary (at least 10 characters).");
      return;
    }

    setModalError(null);
    setIsSaving(true);

    const requestBody = {
      title: jobModal.title.trim(),
      code: jobModal.code.trim() || undefined,
      department: jobModal.department.trim() || "Engineering",
      location: jobModal.location.trim() || "Chennai",
      employmentType: jobModal.employmentType.trim() || "Full-time",
      summary: jobModal.summary.trim(),
      status: targetStatus,
      requirements: {
        technicalSkills: splitLines(jobModal.technicalSkillsText),
        softSkills: splitLines(jobModal.softSkillsText),
        relevantExperience: jobModal.relevantExperience.trim(),
        qualifications: jobModal.qualifications.trim(),
        otherRequirements: [
          `Location & schedule: ${jobModal.location.trim() || "Chennai"} · ${jobModal.employmentType.trim() || "Full-time"}`,
        ],
      },
    };

    try {
      const endpoint = jobModal.id
        ? `/api/admin/careers/${jobModal.id}`
        : "/api/admin/careers";
      const method = jobModal.id ? "PATCH" : "POST";

      const response = await fetch(endpoint, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(requestBody),
      });

      if (response.status === 401) {
        router.push("/admin/login");
        return;
      }

      const payload = (await response.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
        job?: AdminJobOpening;
      } | null;

      if (!response.ok || !payload?.ok || !payload.job) {
        setModalError(payload?.error || "Failed to save job opening.");
        return;
      }

      const savedJob = payload.job;
      if (jobModal.id) {
        setJobs((prev) =>
          prev.map((item) => (item.id === savedJob.id ? savedJob : item))
        );
      } else {
        setJobs((prev) => [savedJob, ...prev]);
      }

      setJobModal(null);
      router.refresh();
    } catch {
      setModalError("Network error while saving job opening.");
    } finally {
      setIsSaving(false);
    }
  };

  const updateJobStatus = async (job: AdminJobOpening, status: JobStatus) => {
    setErrorMessage(null);
    try {
      const response = await fetch(`/api/admin/careers/${job.id}`, {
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
        job?: AdminJobOpening;
      } | null;

      if (!response.ok || !payload?.ok || !payload.job) {
        setErrorMessage(payload?.error || "Failed to update job status.");
        return;
      }

      const updated = payload.job;
      setJobs((prev) =>
        prev.map((item) => (item.id === updated.id ? updated : item))
      );
      router.refresh();
    } catch {
      setErrorMessage("Network error while updating job status.");
    }
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    const id = deleteTarget.id;
    setErrorMessage(null);
    try {
      const response = await fetch(`/api/admin/careers/${id}`, {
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
        setErrorMessage(payload?.error || "Failed to delete job opening.");
        return;
      }
      setJobs((prev) => prev.filter((item) => item.id !== id));
      setDeleteTarget(null);
      router.refresh();
    } catch {
      setErrorMessage("Network error while deleting job opening.");
    }
  };

  const columns: DataTableColumn<AdminJobOpening>[] = [
    {
      key: "title",
      header: "Role Title",
      cell: (job) => (
        <div>
          <div className="text-[14px] leading-[22px] font-medium text-admin-ink">
            {job.title}
          </div>
          {job.code ? (
            <div className="text-[12px] leading-[18px] text-admin-muted tabular-nums">
              {job.code}
            </div>
          ) : null}
        </div>
      ),
    },
    {
      key: "department",
      header: "Department",
      cell: (job) => (
        <span className="text-[14px] leading-[22px] text-admin-muted">
          {job.department}
        </span>
      ),
    },
    {
      key: "location",
      header: "Location",
      cell: (job) => (
        <span className="text-[14px] leading-[22px] text-admin-muted">
          {job.location}
        </span>
      ),
    },
    {
      key: "applicants",
      header: "Applicants",
      cell: (job) => (
        <span className="text-[14px] leading-[22px] text-admin-ink tabular-nums">
          {job.applicants}
        </span>
      ),
    },
    {
      key: "status",
      header: "Status",
      cell: (job) => <AdminBadge status={job.status} />,
    },
    {
      key: "actions",
      header: "Actions",
      align: "right",
      cell: (job) => (
        <div className="whitespace-nowrap inline-flex items-center gap-3">
          <button
            type="button"
            onClick={() => openEditModal(job)}
            className="text-[12px] leading-[16px] font-medium text-admin-primary hover:underline"
          >
            Edit
          </button>
          {job.status === "published" ? (
            <button
              type="button"
              onClick={() => setCloseTarget(job)}
              className="text-[12px] leading-[16px] font-medium text-admin-error hover:underline"
            >
              Close
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setPublishTarget(job)}
              className="text-[12px] leading-[16px] font-medium text-admin-success hover:underline"
            >
              Publish
            </button>
          )}
          <button
            type="button"
            onClick={() => setDeleteTarget(job)}
            aria-label={`Delete ${job.title}`}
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

      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div
          className="flex flex-wrap items-center gap-2"
          role="group"
          aria-label="Filter job status"
        >
          {(
            [
              { key: "all", label: `All (${counts.all})` },
              { key: "published", label: `Published (${counts.published})` },
              { key: "draft", label: `Draft (${counts.draft})` },
              { key: "closed", label: `Closed (${counts.closed})` },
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

        <button
          type="button"
          onClick={() => {
            setModalError(null);
            setJobModal({
              id: null,
              title: "",
              code: "",
              department: "Engineering",
              location: "Chennai",
              employmentType: "Full-time",
              summary: "",
              technicalSkillsText: "",
              softSkillsText: "",
              relevantExperience: "",
              qualifications: "",
            });
          }}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-[8px] bg-admin-primary text-white hover:bg-admin-primary-hover text-[14px] leading-[20px] font-medium shrink-0 transition-colors"
        >
          <Plus className="w-4 h-4" aria-hidden="true" />
          <span>Add Job Opening</span>
        </button>
      </div>

      {/* Jobs Table */}
      {loading ? (
        <div className="bg-admin-surface border border-admin-border rounded-[12px] p-8 text-center text-[14px] text-admin-muted">
          Loading job openings...
        </div>
      ) : (
        <DataTable
          columns={columns}
          rows={filteredJobs}
          getRowKey={(job) => job.id}
          emptyMessage="No job openings match this status filter."
        />
      )}

      {/* Add / Edit Job Modal */}
      {jobModal ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="job-modal-title"
        >
          <div
            className="fixed inset-0 bg-admin-ink/40"
            onClick={() => !isSaving && setJobModal(null)}
            aria-hidden="true"
          />
          <form
            onSubmit={(e) => void saveJobWithStatus(e, "published")}
            className="relative z-10 rounded-[16px] bg-admin-surface border border-admin-border max-w-xl w-full max-h-[90vh] flex flex-col shadow-xl overflow-hidden"
          >
            <header className="flex items-center justify-between px-6 py-4 border-b border-admin-border shrink-0">
              <h2
                id="job-modal-title"
                className="text-[18px] leading-[26px] font-semibold text-admin-ink"
              >
                {jobModal.id ? "Edit Job Opening" : "Add Job Opening"}
              </h2>
              <button
                type="button"
                disabled={isSaving}
                onClick={() => setJobModal(null)}
                aria-label="Close dialog"
                className="w-8 h-8 rounded-[8px] flex items-center justify-center text-admin-muted hover:bg-admin-surface-low"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </header>

            <div className="p-6 flex flex-col gap-4 overflow-y-auto">
              {modalError ? (
                <div
                  role="alert"
                  className="px-3.5 py-2.5 rounded-[8px] bg-admin-error-bg text-admin-error-ink text-[12px]"
                >
                  {modalError}
                </div>
              ) : null}

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="sm:col-span-2">
                  <FormField
                    id="job-title-input"
                    label="Role Title"
                    required
                    disabled={isSaving}
                    placeholder="e.g. Senior Full-Stack Engineer"
                    value={jobModal.title}
                    onChange={(e) =>
                      setJobModal((prev) =>
                        prev ? { ...prev, title: e.target.value } : prev
                      )
                    }
                  />
                </div>
                <FormField
                  id="job-code-input"
                  label="Role Code (optional)"
                  disabled={isSaving}
                  placeholder="e.g. MW-FE-05"
                  value={jobModal.code}
                  onChange={(e) =>
                    setJobModal((prev) =>
                      prev ? { ...prev, code: e.target.value } : prev
                    )
                  }
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <FormField
                  id="job-department-input"
                  label="Department"
                  disabled={isSaving}
                  value={jobModal.department}
                  onChange={(e) =>
                    setJobModal((prev) =>
                      prev ? { ...prev, department: e.target.value } : prev
                    )
                  }
                />
                <FormField
                  id="job-location-input"
                  label="Location"
                  disabled={isSaving}
                  value={jobModal.location}
                  onChange={(e) =>
                    setJobModal((prev) =>
                      prev ? { ...prev, location: e.target.value } : prev
                    )
                  }
                />
                <FormField
                  id="job-employment-input"
                  label="Employment Type"
                  disabled={isSaving}
                  value={jobModal.employmentType}
                  onChange={(e) =>
                    setJobModal((prev) =>
                      prev ? { ...prev, employmentType: e.target.value } : prev
                    )
                  }
                />
              </div>

              <FormField
                as="textarea"
                rows={3}
                id="job-summary-input"
                label="Role Summary"
                required
                disabled={isSaving}
                placeholder="Describe responsibilities, tech stack, and impact..."
                value={jobModal.summary}
                onChange={(e) =>
                  setJobModal((prev) =>
                    prev ? { ...prev, summary: e.target.value } : prev
                  )
                }
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <FormField
                  as="textarea"
                  rows={3}
                  id="job-tech-skills"
                  label="Technical Skills (one per line)"
                  disabled={isSaving}
                  placeholder="React.js & TypeScript&#10;REST APIs & Node.js"
                  value={jobModal.technicalSkillsText}
                  onChange={(e) =>
                    setJobModal((prev) =>
                      prev
                        ? { ...prev, technicalSkillsText: e.target.value }
                        : prev
                    )
                  }
                />
                <FormField
                  as="textarea"
                  rows={3}
                  id="job-soft-skills"
                  label="Soft Skills (one per line)"
                  disabled={isSaving}
                  placeholder="Direct client & peer collaboration&#10;Clear written communication"
                  value={jobModal.softSkillsText}
                  onChange={(e) =>
                    setJobModal((prev) =>
                      prev ? { ...prev, softSkillsText: e.target.value } : prev
                    )
                  }
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <FormField
                  id="job-experience-input"
                  label="Relevant Experience"
                  disabled={isSaving}
                  placeholder="e.g. 2–4 years"
                  value={jobModal.relevantExperience}
                  onChange={(e) =>
                    setJobModal((prev) =>
                      prev
                        ? { ...prev, relevantExperience: e.target.value }
                        : prev
                    )
                  }
                />
                <FormField
                  id="job-qualifications-input"
                  label="Qualifications"
                  disabled={isSaving}
                  placeholder="e.g. B.E./B.Tech or equivalent experience"
                  value={jobModal.qualifications}
                  onChange={(e) =>
                    setJobModal((prev) =>
                      prev ? { ...prev, qualifications: e.target.value } : prev
                    )
                  }
                />
              </div>
            </div>

            <footer className="flex items-center justify-end gap-3 px-6 py-4 bg-admin-surface-low border-t border-admin-border shrink-0">
              <button
                type="button"
                disabled={isSaving}
                onClick={() => void saveJobWithStatus(null, "draft")}
                className="px-4 py-2 rounded-[8px] bg-admin-surface border border-admin-border text-admin-ink text-[14px] leading-[20px] font-medium disabled:opacity-60"
              >
                Save Draft
              </button>
              <button
                type="submit"
                disabled={isSaving}
                className="px-4 py-2 rounded-[8px] bg-admin-primary text-white hover:bg-admin-primary-hover text-[14px] leading-[20px] font-medium disabled:opacity-60"
              >
                {isSaving ? "Saving..." : "Publish Opening"}
              </button>
            </footer>
          </form>
        </div>
      ) : null}

      <ConfirmDialog
        open={Boolean(publishTarget)}
        title="Publish job opening?"
        description={
          publishTarget
            ? `Publish "${publishTarget.title}" so it appears live on the public Careers page?`
            : ""
        }
        confirmLabel="Publish Now"
        onConfirm={() => {
          if (!publishTarget) return;
          const target = publishTarget;
          setPublishTarget(null);
          void updateJobStatus(target, "published");
        }}
        onCancel={() => setPublishTarget(null)}
      />

      <ConfirmDialog
        open={Boolean(closeTarget)}
        title="Close this job opening?"
        description={
          closeTarget
            ? `Close "${closeTarget.title}" and remove it from the public Careers page?`
            : ""
        }
        confirmLabel="Close Opening"
        variant="danger"
        onConfirm={() => {
          if (!closeTarget) return;
          const target = closeTarget;
          setCloseTarget(null);
          void updateJobStatus(target, "closed");
        }}
        onCancel={() => setCloseTarget(null)}
      />

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete job opening?"
        description={
          deleteTarget
            ? `Permanently delete "${deleteTarget.title}" from the database? Existing submitted applications are preserved.`
            : ""
        }
        confirmLabel="Delete Role"
        variant="danger"
        onConfirm={() => void confirmDelete()}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
