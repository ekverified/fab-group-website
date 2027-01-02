"use client";

import Link from "next/link";
import { ArrowRight, ICON_MAP, Lightbulb } from "@/components/Icons";
import { useSite } from "@/lib/site-context";

export default function VenturesPage() {
  const { ventures } = useSite();
  return (
    <>
      <section className="bg-fab-charcoal text-white section-padding">
        <div className="container-narrow">
          <p className="text-fab-green text-sm font-medium uppercase tracking-wider mb-3">Portfolio</p>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">Our Ventures</h1>
          <p className="text-lg text-white/75 max-w-2xl">
            Four divisions working together to create value across health, fashion, media and enterprise.
          </p>
        </div>
      </section>
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid sm:grid-cols-2 gap-6">
          {ventures.map((v) => {
            const Icon = ICON_MAP[v.icon] || Lightbulb;
            return (
              <Link key={v.id} href={`/ventures/${v.slug}`} className="card p-6 sm:p-8 group">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-fab-lavender flex items-center justify-center shrink-0">
                    <Icon className="w-6 h-6 text-fab-purple" />
                  </div>
                  <div>
                    <span className="text-xs text-fab-purple font-medium">{v.status}</span>
                    <h2 className="text-xl font-bold text-fab-charcoal group-hover:text-fab-purple mt-1">{v.name}</h2>
                    <p className="text-fab-grey text-sm mt-2 leading-relaxed">{v.description}</p>
                    <span className="inline-flex items-center gap-1 text-sm text-fab-purple font-medium mt-4">
                      Learn more <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </>
  );
}
