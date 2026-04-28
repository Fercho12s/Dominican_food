"use client";

import { ReactNode } from "react";
import { useAuth } from "@/context/AuthContext";
import { isAdmin } from "@/lib/admin";
import { redirect } from "next/navigation";
import AdminSidebar from "./_components/AdminSidebar";
import AdminHeader from "./_components/AdminHeader";

export default function AdminLayout({ children }: { children: ReactNode }) {
  const { user, isLoading } = useAuth();

  // Protect admin routes
  if (!isLoading && (!user || !isAdmin(user.email))) {
    redirect("/");
  }

  return (
    <div className="min-h-screen bg-black text-white flex">
      {/* Sidebar */}
      <AdminSidebar />

      {/* Main content */}
      <div className="flex-1 flex flex-col md:ml-64">
        <AdminHeader />
        <main className="flex-1 p-6 md:p-8 overflow-auto bg-black">
          {children}
        </main>
      </div>
    </div>
  );
}
