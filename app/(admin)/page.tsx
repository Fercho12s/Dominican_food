"use client";

const ADMIN_URL = process.env.NEXT_PUBLIC_ADMIN_URL || "http://localhost:5173";

export default function AdminPage() {
  return (
    <div className="w-full h-screen">
      <iframe
        src={ADMIN_URL}
        title="Admin Panel"
        className="w-full h-full border-none"
        allow="same-origin"
      />
    </div>
  );
}
