import type { Metadata } from "next";
import { MediaLibraryManager } from "@/components/admin/MediaLibraryManager";

export const metadata: Metadata = {
  title: "Image Library",
};

export default function AdminMediaPage() {
  return <MediaLibraryManager />;
}
