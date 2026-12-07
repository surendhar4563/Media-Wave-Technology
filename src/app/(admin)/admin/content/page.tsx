import type { Metadata } from "next";
import { PageContentManager } from "@/components/admin/PageContentManager";

export const metadata: Metadata = {
  title: "Page Content",
};

export default function AdminPageContentPage() {
  return <PageContentManager />;
}
