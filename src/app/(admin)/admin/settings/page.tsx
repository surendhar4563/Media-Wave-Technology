import type { Metadata } from "next";
import { SiteSettingsManager } from "@/components/admin/SiteSettingsManager";

export const metadata: Metadata = {
  title: "Site Settings",
};

export default function AdminSettingsPage() {
  return <SiteSettingsManager />;
}
