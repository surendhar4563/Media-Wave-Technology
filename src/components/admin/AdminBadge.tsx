import {
  getStatusBadgeStyle,
  type AdminBadgeStatus,
} from "@/lib/admin/status";

interface AdminBadgeProps {
  status: AdminBadgeStatus;
  showDot?: boolean;
}

export function AdminBadge({ status, showDot = true }: AdminBadgeProps) {
  const style = getStatusBadgeStyle(status);

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[12px] leading-[16px] tracking-[0.2px] font-medium whitespace-nowrap ${style.pill}`}
    >
      {showDot ? (
        <span
          className={`w-1.5 h-1.5 rounded-full shrink-0 ${style.dot}`}
          aria-hidden="true"
        />
      ) : null}
      <span>{style.label}</span>
    </span>
  );
}
