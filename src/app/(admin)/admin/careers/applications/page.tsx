import type { Metadata } from "next";
import { ApplicationsManager } from "@/components/admin/ApplicationsManager";

export const metadata: Metadata = {
  title: "Applications",
};

export default function AdminApplicationsPage() {
  return <ApplicationsManager />;
}
