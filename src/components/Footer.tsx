"use client";

import Link from "next/link";
import Image from "next/image";
import { useSite } from "@/lib/site-context";
import SocialLinks from "@/components/SocialLinks";

const ventures = [
  { name: "FAB Health", href: "/ventures/health" },
  { name: "FAB Fashion & Design", href: "/ventures/fashion" },
  { name: "FAB Media", href: "/ventures/media" },
  { name: "FAB Ventures", href: "/ventures/ventures" },
];

const company = [
  { name: "About FAB", href: "/about" },
  { name: "Our Approach", href: "/approach" },
  { name: "Insights", href: "/insights" },
  { name: "Partnerships", href: "/partnerships" },
  { name: "Contact", href: "/contact" },
];

export default function Footer() {
  const { settings } = useSite();

  return (
    <footer className="bg-fab-charcoal text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <Link href="/" className="inline-block mb-5">
              <Image
                src="/logo.png"
                alt={settings.companyName}
                width={140}
                height={48}
                className="h-11 w-auto object-contain"
                style={{ mixBlendMode: "lighten" }}
              />
            </Link>
            <p className="text-white/65 text-sm leading-relaxed mb-5">
              A diversified enterprise transforming opportunities into meaningful
              outcomes across healthcare, fashion, media and ventures.
            </p>
            <SocialLinks />
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white/90 mb-4">
              Our Ventures
            </h3>
            <ul className="space-y-2.5">
              {ventures.map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="text-sm text-white/65 hover:text-fab-green transition-colors">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white/90 mb-4">
              Company
            </h3>
            <ul className="space-y-2.5">
              {company.map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="text-sm text-white/65 hover:text-fab-green transition-colors">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white/90 mb-4">
              Get In Touch
            </h3>
            <ul className="space-y-3 text-sm text-white/65">
              <li>
                <span className="block text-white/40 text-xs uppercase mb-0.5">Email</span>
                <a href={`mailto:${settings.email}`} className="hover:text-fab-green transition-colors">
                  {settings.email}
                </a>
              </li>
              <li>
                <span className="block text-white/40 text-xs uppercase mb-0.5">Phone</span>
                <a href={`tel:${settings.phone.replace(/\s/g, "")}`} className="hover:text-fab-green transition-colors">
                  {settings.phone}
                </a>
              </li>
              <li>
                <span className="block text-white/40 text-xs uppercase mb-0.5">Location</span>
                {settings.location}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-white/45 text-sm">
            © {new Date().getFullYear()} {settings.companyName}. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="/privacy" className="text-white/45 text-sm hover:text-fab-green">Privacy</Link>
            <Link href="/terms" className="text-white/45 text-sm hover:text-fab-green">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
