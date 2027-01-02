"use client";
import { useEffect, useState } from "react";
import AdminShell from "@/components/admin/AdminShell";
import Spinner from "@/components/Spinner";
import { useSite } from "@/lib/site-context";
import type { Venture, VentureStatus } from "@/lib/types";

export default function Page() {
  const { ventures, updateVentures, ready } = useSite();
  const [list, setList] = useState<Venture[]>([]);
  const [editing, setEditing] = useState<Venture | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => { if (ready) setList(ventures); }, [ready, ventures]);

  async function save() {
    if (!editing) return;
    setSaving(true);
    await new Promise((r) => setTimeout(r, 300));
    const next = list.map((v) => (v.id === editing.id ? { ...editing, updatedAt: new Date().toISOString().slice(0, 10) } : v));
    setList(next);
    updateVentures(next);
    setEditing(null);
    setSaving(false);
  }

  return (
    <AdminShell>
      <div className="max-w-3xl mx-auto space-y-4">
        <h1 className="text-2xl font-bold text-white">Ventures</h1>
        {list.map((v) => (
          <div key={v.id} className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex justify-between gap-3 items-start">
            <div>
              <p className="font-semibold text-white">{v.name}</p>
              <p className="text-sm text-slate-400 line-clamp-2">{v.description}</p>
              <span className="text-xs text-amber-400">{v.status}</span>
            </div>
            <button type="button" onClick={() => setEditing({ ...v })} className="text-sm text-slate-300 px-3 py-1.5 rounded-lg bg-slate-800">Edit</button>
          </div>
        ))}
        {editing && (
          <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4">
            <div className="bg-slate-900 border border-slate-700 rounded-2xl p-6 w-full max-w-md space-y-3">
              <h2 className="font-bold text-white">Edit {editing.name}</h2>
              <input value={editing.name} onChange={(e) => setEditing({ ...editing, name: e.target.value })} className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-white text-sm" />
              <textarea value={editing.description} onChange={(e) => setEditing({ ...editing, description: e.target.value })} rows={3} className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-white text-sm" />
              <select value={editing.status} onChange={(e) => setEditing({ ...editing, status: e.target.value as VentureStatus })} className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-white text-sm">
                {["Active", "In Development", "Planning", "Paused"].map((x) => <option key={x}>{x}</option>)}
              </select>
              <div className="flex justify-end gap-2">
                <button type="button" onClick={() => setEditing(null)} className="text-sm text-slate-400 px-3">Cancel</button>
                <button type="button" onClick={save} disabled={saving} className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-purple-600 text-white text-sm disabled:opacity-60">
                  {saving && <Spinner />} Save
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </AdminShell>
  );
}
