import Link from "next/link";
import { Briefcase, Mail, UserCheck } from "lucide-react";
import type { DashboardStat, StatIconKey } from "@/types/admin";

function renderStatIcon(icon: StatIconKey) {
  const props = { className: "w-5 h-5", "aria-hidden": true as const };
  switch (icon) {
    case "mail":
      return <Mail {...props} />;
    case "work":
      return <Briefcase {...props} />;
    case "applications":
      return <UserCheck {...props} />;
  }
}

interface StatCardProps {
  stat: DashboardStat;
}

export function StatCard({ stat }: StatCardProps) {
  return (
    <article className="bg-admin-surface border border-admin-border rounded-[12px] p-6 flex flex-col justify-between gap-3 h-full">
      <header className="flex items-start justify-between gap-3">
        <div>
          <h2 className="text-[12px] leading-[16px] tracking-[0.2px] font-medium text-admin-muted">
            {stat.label}
          </h2>
          <p className="text-[36px] leading-[44px] tracking-[-0.5px] font-bold text-admin-ink tabular-nums mt-1">
            {stat.value}
          </p>
        </div>
        <div className="w-10 h-10 rounded-[8px] bg-admin-tint text-admin-primary flex items-center justify-center shrink-0">
          {renderStatIcon(stat.icon)}
        </div>
      </header>
      <div className="flex items-center justify-between gap-2 pt-2 border-t border-admin-border">
        <p className="text-[13px] leading-[20px] text-admin-muted">
          {stat.meta}
        </p>
        <Link
          href={stat.href}
          className="text-[12px] leading-[16px] font-medium text-admin-primary hover:underline shrink-0"
        >
          {stat.actionLabel}
        </Link>
      </div>
    </article>
  );
}
