"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { isAuthenticated, logout } from "@/lib/admin-store";

const nav = [
  { name: "Dashboard", href: "/admin" },
  { name: "Ventures", href: "/admin/ventures" },
  { name: "Insights", href: "/admin/insights" },
  { name: "Messages", href: "/admin/messages" },
  { name: "Media", href: "/admin/media" },
  { name: "Settings", href: "/admin/settings" },
];

export default function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!isAuthenticated()) router.replace("/admin/login");
    else setReady(true);
  }, [router]);

  if (!ready) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-purple-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex">
      <aside className={`fixed inset-y-0 left-0 z-40 w-60 bg-slate-900 border-r border-slate-800 transition-transform lg:translate-x-0 lg:static ${open ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="px-5 py-5 border-b border-slate-800">
          <p className="font-semibold">FAB Admin</p>
          <p className="text-[11px] text-slate-500">Control Centre</p>
        </div>
        <nav className="p-3 space-y-0.5">
          {nav.map((item) => {
            const active = item.href === "/admin" ? pathname === "/admin" : pathname.startsWith(item.href);
            return (
              <Link key={item.href} href={item.href} onClick={() => setOpen(false)}
                className={`block px-3 py-2.5 rounded-lg text-sm ${active ? "bg-purple-500/20 text-white" : "text-slate-400 hover:text-white hover:bg-slate-800"}`}>
                {item.name}
              </Link>
            );
          })}
        </nav>
        <div className="absolute bottom-0 left-0 right-0 p-3 border-t border-slate-800 space-y-1">
          <Link href="/" target="_blank" className="block px-3 py-2 text-sm text-slate-400 hover:text-white">View website</Link>
          <button type="button" onClick={() => { logout(); router.replace("/admin/login"); }} className="w-full text-left px-3 py-2 text-sm text-slate-400 hover:text-red-400">Sign out</button>
        </div>
      </aside>
      {open && <div className="fixed inset-0 bg-black/60 z-30 lg:hidden" onClick={() => setOpen(false)} />}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-12 border-b border-slate-800 flex items-center px-4 gap-3">
          <button type="button" className="lg:hidden text-slate-400" onClick={() => setOpen(true)}>Menu</button>
          <span className="text-xs text-slate-500 ml-auto hidden sm:inline">Synced with public site</span>
        </header>
        <main className="flex-1 p-4 lg:p-6 overflow-auto">{children}</main>
      </div>
    </div>
  );
}
