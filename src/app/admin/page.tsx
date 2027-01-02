"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import AdminShell from "@/components/admin/AdminShell";
import { getVentures, getInsights, getMessages, getGallery } from "@/lib/admin-store";

export default function AdminDashboard() {
  const [stats, setStats] = useState({ v: 0, i: 0, m: 0, g: 0, newM: 0 });
  useEffect(() => {
    const messages = getMessages();
    setStats({
      v: getVentures().length,
      i: getInsights().filter((x) => x.status === "Published").length,
      m: messages.length,
      g: getGallery().length,
      newM: messages.filter((x) => x.status === "New").length,
    });
  }, []);
  const cards = [
    { label: "Ventures", value: stats.v, href: "/admin/ventures" },
    { label: "Published insights", value: stats.i, href: "/admin/insights" },
    { label: "Messages", value: stats.m, href: "/admin/messages" },
    { label: "Gallery images", value: stats.g, href: "/admin/media" },
  ];
  return (
    <AdminShell>
      <div className="max-w-4xl mx-auto space-y-6">
        <h1 className="text-2xl font-bold text-white">Dashboard</h1>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {cards.map((c) => (
            <Link key={c.label} href={c.href} className="bg-slate-900 border border-slate-800 rounded-xl p-4 hover:border-slate-600">
              <p className="text-2xl font-bold text-white">{c.value}</p>
              <p className="text-sm text-slate-400 mt-1">{c.label}</p>
            </Link>
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          <Link href="/admin/settings" className="px-4 py-2 rounded-lg bg-purple-600/20 text-purple-300 text-sm">Settings & social</Link>
          <Link href="/admin/media" className="px-4 py-2 rounded-lg bg-slate-800 text-slate-300 text-sm">Upload images</Link>
          <Link href="/" target="_blank" className="px-4 py-2 rounded-lg bg-slate-800 text-slate-300 text-sm">Preview site</Link>
        </div>
      </div>
    </AdminShell>
  );
}
