import type { Metadata } from "next";
import { InquiriesManager } from "@/components/admin/InquiriesManager";

export const metadata: Metadata = {
  title: "Contact Inquiries",
};

export default function AdminInquiriesPage() {
  return <InquiriesManager />;
}
