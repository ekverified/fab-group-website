"use client";

import Link from "next/link";
import {
  Heart, Shirt, Camera, Lightbulb, Shield, Sparkles, Award, Palette,
  CheckCircle, RefreshCw, Users, ArrowRight, ICON_MAP,
} from "@/components/Icons";
import { VALUES } from "@/lib/data";
import { useSite } from "@/lib/site-context";

const ICON_COMPONENTS: Record<string, React.FC<{ className?: string }>> = {
  Heart, Shirt, Camera, Lightbulb, Shield, Sparkles, Award, Palette,
  CheckCircle, RefreshCw, Users, ...ICON_MAP,
};

export default function HomePage() {
  const { settings, ventures, gallery } = useSite();

  return (
    <>
      {/* Hero — no "FROM ASHES TO BALM" text */}
      <section className="relative bg-fab-charcoal text-white overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-fab-purple/25 via-transparent to-transparent" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-fab-green/10 via-transparent to-transparent" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28 lg:py-32">
          <div className="max-w-3xl animate-in">
            <p className="text-fab-green text-sm font-semibold uppercase tracking-widest mb-4">
              {settings.companyName}
            </p>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Building Possibilities.
              <br />
              <span className="text-fab-green">Creating Impact.</span>
            </h1>
            <p className="text-base sm:text-lg text-white/75 max-w-xl leading-relaxed mb-10">
              {settings.heroSubtitle}
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/ventures" className="btn-primary">
                Our Ventures <ArrowRight className="w-5 h-5" />
              </Link>
              <Link href="/contact" className="btn-secondary border-white/30 text-white hover:bg-white/10 hover:border-white/50">
                Get in Touch
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* About teaser */}
      <section className="section-padding bg-white animate-in animate-in-delay-1">
        <div className="container-narrow text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-fab-deep-purple mb-4">
            A Diversified Enterprise
          </h2>
          <p className="text-fab-grey text-base sm:text-lg leading-relaxed max-w-2xl mx-auto mb-8">
            FAB GROUP operates across healthcare, fashion and design, media, and emerging
            ventures — united by purpose, integrity and a commitment to transformation.
          </p>
          <Link href="/about" className="btn-primary">
            About FAB <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Ventures */}
      <section className="section-padding bg-fab-lavender/30 animate-in animate-in-delay-2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-fab-deep-purple mb-3">
              Our Ventures
            </h2>
            <p className="text-fab-grey max-w-xl mx-auto">
              Four divisions working in concert to create value and impact.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {ventures.map((v) => {
              const Icon = ICON_COMPONENTS[v.icon] || Lightbulb;
              return (
                <Link
                  key={v.id}
                  href={`/ventures/${v.slug}`}
                  className="card p-6 group hover:-translate-y-1 transition-transform duration-300"
                >
                  <div className="w-12 h-12 rounded-xl bg-fab-lavender flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-fab-purple" />
                  </div>
                  <h3 className="font-bold text-fab-charcoal mb-1 group-hover:text-fab-purple transition-colors">
                    {v.name}
                  </h3>
                  <p className="text-sm text-fab-grey leading-relaxed mb-3 line-clamp-3">
                    {v.description}
                  </p>
                  <span className="text-xs text-fab-purple font-medium inline-flex items-center gap-1">
                    Explore <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-white animate-in animate-in-delay-3">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-fab-deep-purple mb-3">
              Our Values
            </h2>
            <p className="text-fab-grey max-w-xl mx-auto">
              Principles that shape our decisions and culture.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {VALUES.map((val) => {
              const Icon = ICON_COMPONENTS[val.icon] || Shield;
              return (
                <div key={val.title} className="bg-fab-warm-white rounded-xl p-5 border border-transparent hover:border-fab-lavender transition-colors">
                  <div className="w-11 h-11 rounded-lg bg-fab-lavender flex items-center justify-center mb-3">
                    <Icon className="w-5 h-5 text-fab-purple" />
                  </div>
                  <h3 className="font-bold text-fab-charcoal mb-1.5">{val.title}</h3>
                  <p className="text-sm text-fab-grey leading-relaxed">{val.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Gallery from admin */}
      {gallery.length > 0 && (
        <section className="section-padding bg-fab-charcoal animate-in animate-in-delay-4">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-white text-center mb-10">
              Gallery
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
              {gallery.map((img) => (
                <div key={img.id} className="aspect-square rounded-xl overflow-hidden bg-white/5">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={img.url} alt={img.title} className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="section-padding bg-white">
        <div className="container-narrow text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-fab-charcoal mb-4">
            Let&apos;s Build Something
            <br />
            <span className="text-fab-purple">Meaningful Together.</span>
          </h2>
          <p className="text-fab-grey max-w-xl mx-auto mb-8">
            We welcome conversations with partners, collaborators and organisations
            who share our commitment to purposeful enterprise.
          </p>
          <Link href="/partnerships" className="btn-primary">
            Partnership Enquiry <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </>
  );
}
