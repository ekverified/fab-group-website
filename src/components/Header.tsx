"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, ChevronDown } from "@/components/Icons";
import { NAVIGATION } from "@/lib/data";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [venturesOpen, setVenturesOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-fab-charcoal/95 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-18">
          <Link href="/" className="flex items-center shrink-0 relative z-10">
            <Image
              src="/logo.png"
              alt="FAB GROUP"
              width={140}
              height={48}
              className="h-10 md:h-11 w-auto object-contain"
              style={{ mixBlendMode: "lighten" }}
              priority
            />
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            {NAVIGATION.map((item) =>
              item.children ? (
                <div
                  key={item.name}
                  className="relative"
                  onMouseEnter={() => setVenturesOpen(true)}
                  onMouseLeave={() => setVenturesOpen(false)}
                >
                  <button
                    type="button"
                    className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-white/90 hover:text-fab-green transition-colors"
                  >
                    {item.name}
                    <ChevronDown className="w-4 h-4" />
                  </button>
                  {venturesOpen && (
                    <div className="absolute left-0 top-full pt-1 w-56">
                      <div className="bg-white rounded-lg shadow-xl border border-gray-100 py-2">
                        {item.children.map((child) => (
                          <Link
                            key={child.name}
                            href={child.href}
                            className="block px-4 py-2.5 text-sm text-fab-charcoal hover:bg-fab-lavender hover:text-fab-deep-purple"
                          >
                            {child.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={item.name}
                  href={item.href}
                  className="px-3 py-2 text-sm font-medium text-white/90 hover:text-fab-green transition-colors whitespace-nowrap"
                >
                  {item.name}
                </Link>
              )
            )}
          </nav>

          <div className="hidden lg:block">
            <Link href="/contact" className="btn-primary text-sm px-5 py-2.5">
              Contact Us
            </Link>
          </div>

          <button
            type="button"
            className="lg:hidden p-2 text-white/90 hover:text-white"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Menu"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-white/10 bg-fab-charcoal">
          <div className="px-4 py-4 space-y-1 max-h-[80vh] overflow-y-auto">
            {NAVIGATION.map((item) => (
              <div key={item.name}>
                <Link
                  href={item.href}
                  className="block px-3 py-2.5 text-white/90 hover:text-fab-green font-medium"
                  onClick={() => !item.children && setMobileOpen(false)}
                >
                  {item.name}
                </Link>
                {item.children?.map((child) => (
                  <Link
                    key={child.name}
                    href={child.href}
                    className="block pl-6 pr-3 py-2 text-sm text-white/60 hover:text-fab-green"
                    onClick={() => setMobileOpen(false)}
                  >
                    {child.name}
                  </Link>
                ))}
              </div>
            ))}
            <Link
              href="/contact"
              className="block mt-3 text-center btn-primary"
              onClick={() => setMobileOpen(false)}
            >
              Contact Us
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
