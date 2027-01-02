"use client";
import { useEffect, useState } from "react";
import AdminShell from "@/components/admin/AdminShell";
import { getMessages, saveMessages } from "@/lib/admin-store";
import type { ContactMessage } from "@/lib/types";

export default function Page() {
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [sel, setSel] = useState<ContactMessage | null>(null);
  useEffect(() => { setMessages(getMessages()); }, []);

  function setStatus(id: string, status: ContactMessage["status"]) {
    const next = messages.map((m) => (m.id === id ? { ...m, status } : m));
    setMessages(next);
    saveMessages(next);
    if (sel?.id === id) setSel({ ...sel, status });
  }

  return (
    <AdminShell>
      <div className="max-w-4xl mx-auto">
        <h1 className="text-2xl font-bold text-white mb-4">Messages</h1>
        <div className="grid lg:grid-cols-5 gap-4">
          <div className="lg:col-span-2 space-y-2">
            {messages.map((m) => (
              <button key={m.id} type="button" onClick={() => { setSel(m); if (m.status === "New") setStatus(m.id, "Read"); }}
                className={`w-full text-left p-3 rounded-xl border ${sel?.id === m.id ? "border-purple-500/40 bg-slate-800" : "border-slate-800 bg-slate-900"}`}>
                <p className="text-sm text-white truncate">{m.subject}</p>
                <p className="text-xs text-slate-500">{m.name}</p>
              </button>
            ))}
            {messages.length === 0 && <p className="text-slate-500 text-sm">No messages yet. Contact form submissions appear here.</p>}
          </div>
          <div className="lg:col-span-3 bg-slate-900 border border-slate-800 rounded-xl p-5 min-h-[200px]">
            {sel ? (
              <div>
                <h2 className="text-white font-semibold">{sel.subject}</h2>
                <p className="text-sm text-slate-400 mt-1">{sel.name} · {sel.email}</p>
                <p className="text-sm text-slate-300 mt-4 whitespace-pre-wrap">{sel.message}</p>
                <select value={sel.status} onChange={(e) => setStatus(sel.id, e.target.value as ContactMessage["status"])} className="mt-4 text-xs bg-slate-950 border border-slate-700 rounded px-2 py-1 text-slate-300">
                  {["New", "Read", "Replied", "Archived"].map((x) => <option key={x}>{x}</option>)}
                </select>
              </div>
            ) : <p className="text-slate-500 text-sm">Select a message</p>}
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
