import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AdminLoginCard } from "@/components/admin/AdminLoginCard";
import { getCurrentAdmin } from "@/lib/server/auth";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin Login",
  robots: { index: false, follow: false },
};

export default async function AdminLoginPage() {
  const admin = await getCurrentAdmin();
  if (admin) {
    redirect("/admin");
  }

  return (
    <main className="min-h-screen bg-admin-bg text-admin-ink flex flex-col items-center justify-center p-4 md:p-6">
      <AdminLoginCard />
    </main>
  );
}
