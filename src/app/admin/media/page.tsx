"use client";
import { useEffect, useState } from "react";
import AdminShell from "@/components/admin/AdminShell";
import Spinner from "@/components/Spinner";
import { useSite } from "@/lib/site-context";
import type { GalleryImage } from "@/lib/types";

export default function AdminMediaPage() {
  const { gallery, updateGallery, ready } = useSite();
  const [items, setItems] = useState<GalleryImage[]>([]);
  const [uploading, setUploading] = useState(false);

  useEffect(() => { if (ready) setItems(gallery); }, [ready, gallery]);

  function onFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 1.5 * 1024 * 1024) {
      alert("Please use an image under 1.5MB");
      return;
    }
    setUploading(true);
    const reader = new FileReader();
    reader.onload = () => {
      const next: GalleryImage[] = [
        { id: `g${Date.now()}`, title: file.name, url: String(reader.result), createdAt: new Date().toISOString() },
        ...items,
      ];
      setItems(next);
      updateGallery(next);
      setUploading(false);
      e.target.value = "";
    };
    reader.readAsDataURL(file);
  }

  function remove(id: string) {
    const next = items.filter((x) => x.id !== id);
    setItems(next);
    updateGallery(next);
  }

  return (
    <AdminShell>
      <div className="max-w-4xl mx-auto space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-white">Media / Gallery</h1>
          <p className="text-slate-400 text-sm">Uploaded images appear on the homepage gallery.</p>
        </div>
        <label className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-purple-600 text-white text-sm font-medium cursor-pointer hover:bg-purple-700">
          {uploading ? <Spinner /> : null}
          {uploading ? "Uploading…" : "Upload image"}
          <input type="file" accept="image/*" className="hidden" onChange={onFile} disabled={uploading} />
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {items.map((img) => (
            <div key={img.id} className="relative group aspect-square rounded-xl overflow-hidden bg-slate-800">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={img.url} alt={img.title} className="w-full h-full object-cover" />
              <button type="button" onClick={() => remove(img.id)} className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 bg-red-600 text-white text-xs px-2 py-1 rounded">
                Delete
              </button>
            </div>
          ))}
        </div>
        {items.length === 0 && <p className="text-slate-500 text-sm">No images yet.</p>}
      </div>
    </AdminShell>
  );
}
