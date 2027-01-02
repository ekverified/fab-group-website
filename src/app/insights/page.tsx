"use client";

import { useSite } from "@/lib/site-context";

export default function InsightsPage() {
  const { insights } = useSite();
  const published = insights.filter((a) => a.status === "Published");
  return (
    <>
      <section className="bg-fab-charcoal text-white section-padding">
        <div className="container-narrow">
          <p className="text-fab-green text-sm font-medium uppercase tracking-wider mb-3">FAB Insights</p>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Knowledge. Creativity.<br /><span className="text-fab-green">Inspiration.</span>
          </h1>
          <p className="text-lg text-white/75 max-w-2xl">Articles and updates from across FAB GROUP.</p>
        </div>
      </section>
      <section className="section-padding bg-white">
        <div className="container-narrow">
          {published.length === 0 ? (
            <p className="text-center text-fab-grey py-12">Content coming soon.</p>
          ) : (
            <div className="grid sm:grid-cols-2 gap-6">
              {published.map((a) => (
                <article key={a.id} className="card p-6">
                  {a.image && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={a.image} alt="" className="w-full h-40 object-cover rounded-lg mb-4" />
                  )}
                  <span className="text-xs text-fab-purple font-medium uppercase">{a.category}</span>
                  <h2 className="text-lg font-bold text-fab-charcoal mt-1 mb-2">{a.title}</h2>
                  <p className="text-sm text-fab-grey leading-relaxed">{a.excerpt}</p>
                  <p className="text-xs text-fab-grey/70 mt-3">{a.author} · {a.publishedAt}</p>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
