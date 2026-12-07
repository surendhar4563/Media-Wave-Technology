export type AdminBadgeStatus =
  | "published"
  | "draft"
  | "closed"
  | "New"
  | "Reviewing"
  | "Shortlisted"
  | "Rejected"
  | "In Progress"
  | "Replied"
  | "Draft Unsaved"
  | "Draft Saved (Preview)"
  | "Published";

interface BadgeStyle {
  pill: string;
  dot: string;
  label: string;
}

const BADGE_STYLES: Record<AdminBadgeStatus, BadgeStyle> = {
  published: {
    pill: "bg-admin-success-bg text-admin-success-ink",
    dot: "bg-admin-success",
    label: "Published",
  },
  Published: {
    pill: "bg-admin-success-bg text-admin-success-ink",
    dot: "bg-admin-success",
    label: "Published",
  },
  Replied: {
    pill: "bg-admin-success-bg text-admin-success-ink",
    dot: "bg-admin-success",
    label: "Replied",
  },
  Shortlisted: {
    pill: "bg-admin-success-bg text-admin-success-ink",
    dot: "bg-admin-success",
    label: "Shortlisted",
  },
  draft: {
    pill: "bg-admin-warning-bg text-admin-warning-ink",
    dot: "bg-admin-warning",
    label: "Draft",
  },
  Reviewing: {
    pill: "bg-admin-warning-bg text-admin-warning-ink",
    dot: "bg-admin-warning",
    label: "Reviewing",
  },
  "In Progress": {
    pill: "bg-admin-warning-bg text-admin-warning-ink",
    dot: "bg-admin-warning",
    label: "In Progress",
  },
  "Draft Unsaved": {
    pill: "bg-admin-warning-bg text-admin-warning-ink",
    dot: "bg-admin-warning",
    label: "Draft Unsaved",
  },
  "Draft Saved (Preview)": {
    pill: "bg-admin-tint text-admin-tint-ink",
    dot: "bg-admin-primary",
    label: "Draft Saved (Preview)",
  },
  New: {
    pill: "bg-admin-tint text-admin-tint-ink",
    dot: "bg-admin-primary",
    label: "New",
  },
  closed: {
    pill: "bg-admin-surface-mid text-admin-muted",
    dot: "bg-admin-subtle",
    label: "Closed",
  },
  Rejected: {
    pill: "bg-admin-error-bg text-admin-error-ink",
    dot: "bg-admin-error",
    label: "Rejected",
  },
};

export function getStatusBadgeStyle(status: AdminBadgeStatus): BadgeStyle {
  return BADGE_STYLES[status];
}
