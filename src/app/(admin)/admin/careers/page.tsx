import type { Metadata } from "next";
import { CareersManager } from "@/components/admin/CareersManager";

export const metadata: Metadata = {
  title: "Careers",
};

export default function AdminCareersPage() {
  return <CareersManager />;
}
