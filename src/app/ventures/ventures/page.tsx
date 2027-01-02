"use client";
import Link from "next/link";
import { ArrowRight, ICON_MAP, Lightbulb } from "@/components/Icons";
import { useSite } from "@/lib/site-context";

export default function Page() {
  const { ventures } = useSite();
  const v = ventures.find((x) => x.slug === "ventures");
  if (!v) return <div className="section-padding text-center">Venture not found</div>;
  const Icon = ICON_MAP[v.icon] || Lightbulb;
  return (
    <>
      <section className="bg-fab-charcoal text-white section-padding">
        <div className="container-narrow">
          <Link href="/ventures" className="text-fab-green text-sm mb-4 inline-block hover:underline">← All ventures</Link>
          <div className="flex items-center gap-4 mb-4">
            <div className="w-14 h-14 rounded-xl bg-white/10 flex items-center justify-center">
              <Icon className="w-7 h-7 text-fab-green" />
            </div>
            <div>
              <p className="text-fab-green text-xs uppercase tracking-wider">{v.status}</p>
              <h1 className="text-3xl sm:text-4xl font-bold">{v.name}</h1>
            </div>
          </div>
          <p className="text-lg text-white/75 max-w-2xl">{v.tagline}</p>
        </div>
      </section>
      <section className="section-padding bg-white">
        <div className="container-narrow">
          <p className="text-fab-grey text-lg leading-relaxed mb-8">{v.description}</p>
          {v.highlights?.length > 0 && (
            <ul className="space-y-2 mb-10">
              {v.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2 text-fab-charcoal">
                  <span className="text-fab-green mt-1">✓</span> {h}
                </li>
              ))}
            </ul>
          )}
          <Link href="/contact" className="btn-primary">Enquire about {v.name} <ArrowRight className="w-4 h-4" /></Link>
        </div>
      </section>
    </>
  );
}
