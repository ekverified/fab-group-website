"use client";
import { useEffect, useState } from "react";
import AdminShell from "@/components/admin/AdminShell";
import Spinner from "@/components/Spinner";
import { useSite } from "@/lib/site-context";
import type { SiteSettings } from "@/lib/types";

export default function AdminSettingsPage() {
  const { settings: live, updateSettings, ready } = useSite();
  const [s, setS] = useState<SiteSettings | null>(null);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => { if (ready) setS(live); }, [ready, live]);

  async function onSave(e: React.FormEvent) {
    e.preventDefault();
    if (!s) return;
    setSaving(true);
    await new Promise((r) => setTimeout(r, 400));
    updateSettings(s);
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  }

  if (!s) return <AdminShell><div className="flex justify-center py-20"><Spinner className="w-8 h-8 text-purple-500" /></div></AdminShell>;

  return (
    <AdminShell>
      <div className="max-w-2xl mx-auto space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-white">Settings</h1>
          <p className="text-slate-400 text-sm">Updates appear on the public site immediately after save.</p>
        </div>
        <form onSubmit={onSave} className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-4">
          <div className="grid sm:grid-cols-2 gap-3">
            <div>
              <label className="text-xs text-slate-400">Company name</label>
              <input value={s.companyName} onChange={(e) => setS({ ...s, companyName: e.target.value })} className="w-full mt-1 px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-white text-sm" />
            </div>
            <div>
              <label className="text-xs text-slate-400">Tagline</label>
              <input value={s.tagline} onChange={(e) => setS({ ...s, tagline: e.target.value })} className="w-full mt-1 px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-white text-sm" />
            </div>
          </div>
          <div>
            <label className="text-xs text-slate-400">Hero subtitle (homepage)</label>
            <textarea value={s.heroSubtitle} onChange={(e) => setS({ ...s, heroSubtitle: e.target.value })} rows={2} className="w-full mt-1 px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-white text-sm" />
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            <div>
              <label className="text-xs text-slate-400">Email</label>
              <input value={s.email} onChange={(e) => setS({ ...s, email: e.target.value })} className="w-full mt-1 px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-white text-sm" />
            </div>
            <div>
              <label className="text-xs text-slate-400">Phone</label>
              <input value={s.phone} onChange={(e) => setS({ ...s, phone: e.target.value })} className="w-full mt-1 px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-white text-sm" />
            </div>
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            <div>
              <label className="text-xs text-slate-400">WhatsApp (with country code)</label>
              <input value={s.whatsapp} onChange={(e) => setS({ ...s, whatsapp: e.target.value })} placeholder="2547XXXXXXXX" className="w-full mt-1 px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-white text-sm" />
            </div>
            <div>
              <label className="text-xs text-slate-400">Location</label>
              <input value={s.location} onChange={(e) => setS({ ...s, location: e.target.value })} className="w-full mt-1 px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-white text-sm" />
            </div>
          </div>
          <div className="pt-3 border-t border-slate-800">
            <p className="text-xs text-slate-500 uppercase tracking-wider mb-3">Social handles or full URLs</p>
            <div className="grid sm:grid-cols-2 gap-3">
              {(["facebook", "instagram", "youtube", "x", "tiktok", "linkedin"] as const).map((key) => (
                <div key={key}>
                  <label className="text-xs text-slate-400 capitalize">{key === "x" ? "X (Twitter)" : key}</label>
                  <input
                    value={s.social[key] || ""}
                    onChange={(e) => setS({ ...s, social: { ...s.social, [key]: e.target.value } })}
                    placeholder={key === "tiktok" ? "@username" : "username or URL"}
                    className="w-full mt-1 px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-white text-sm"
                  />
                </div>
              ))}
            </div>
          </div>
          <div className="flex items-center justify-between pt-2">
            {saved ? <span className="text-sm text-emerald-400">Saved — live on website</span> : <span />}
            <button type="submit" disabled={saving} className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-purple-600 text-white text-sm font-medium disabled:opacity-60">
              {saving && <Spinner />} {saving ? "Saving…" : "Save settings"}
            </button>
          </div>
        </form>
      </div>
    </AdminShell>
  );
}
