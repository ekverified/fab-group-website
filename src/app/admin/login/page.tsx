"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { isAuthenticated, login } from "@/lib/admin-store";
import Spinner from "@/components/Spinner";

export default function AdminLoginPage() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isAuthenticated()) router.replace("/admin");
  }, [router]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    await new Promise((r) => setTimeout(r, 400));
    if (login(password)) router.replace("/admin");
    else { setError("Incorrect password"); setLoading(false); }
  }

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <div className="inline-flex w-12 h-12 rounded-xl bg-purple-600 items-center justify-center font-bold text-white mb-3">FAB</div>
          <h1 className="text-xl font-bold text-white">Admin Access</h1>
        </div>
        <form onSubmit={handleSubmit} className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
          <div>
            <label className="block text-sm text-slate-400 mb-1.5">Password</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required autoFocus
              className="w-full px-4 py-2.5 rounded-lg bg-slate-950 border border-slate-700 text-white outline-none focus:ring-2 focus:ring-purple-500" />
          </div>
          {error && <p className="text-sm text-red-400">{error}</p>}
          <button type="submit" disabled={loading} className="w-full py-2.5 rounded-lg bg-purple-600 text-white font-medium disabled:opacity-60 inline-flex items-center justify-center gap-2">
            {loading && <Spinner />} {loading ? "Signing in…" : "Sign in"}
          </button>
          <p className="text-center text-xs text-slate-500">Demo password: fabadmin2027</p>
        </form>
      </div>
    </div>
  );
}
