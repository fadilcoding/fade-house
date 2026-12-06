import { Suspense } from "react";
import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/auth";
import AdminClient from "./AdminClient";

async function AdminContent() {
  const admin = await isAdmin();

  if (!admin) {
    redirect("/login");
  }

  return <AdminClient />;
}

export default function AdminPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#111111] text-white p-8">Memuat halaman admin...</div>}>
      <AdminContent />
    </Suspense>
  );
}