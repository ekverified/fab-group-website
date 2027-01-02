"use client";
import { useEffect, useState } from "react";
import AdminShell from "@/components/admin/AdminShell";
import { useSite } from "@/lib/site-context";
import type { InsightArticle } from "@/lib/types";

export default function Page() {
  const { insights, updateInsights, ready } = useSite();
  const [list, setList] = useState<InsightArticle[]>([]);
  useEffect(() => { if (ready) setList(insights); }, [ready, insights]);

  function toggle(id: string) {
    const next = list.map((a) => a.id === id ? { ...a, status: (a.status === "Published" ? "Draft" : "Published") as InsightArticle["status"] } : a);
    setList(next);
    updateInsights(next);
  }

  return (
    <AdminShell>
      <div className="max-w-3xl mx-auto space-y-4">
        <h1 className="text-2xl font-bold text-white">Insights</h1>
        {list.map((a) => (
          <div key={a.id} className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex justify-between items-center gap-3">
            <div>
              <p className="text-white font-medium">{a.title}</p>
              <p className="text-xs text-slate-500">{a.category} · {a.status}</p>
            </div>
            <button type="button" onClick={() => toggle(a.id)} className="text-xs px-3 py-1.5 rounded-lg bg-slate-800 text-slate-300">
              {a.status === "Published" ? "Unpublish" : "Publish"}
            </button>
          </div>
        ))}
      </div>
    </AdminShell>
  );
}
