import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import ConditionalChrome from "@/components/ConditionalChrome";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "FAB GROUP | From Ashes to Balm",
    template: "%s | FAB GROUP",
  },
  description:
    "FAB GROUP is a diversified enterprise spanning healthcare, fashion, media and ventures. Building possibilities. Creating impact.",
  metadataBase: new URL("https://fab-group-website.vercel.app"),
  openGraph: {
    title: "FAB GROUP",
    description: "Building Possibilities. Creating Impact.",
    type: "website",
    locale: "en_KE",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full`}>
      <body className="min-h-full flex flex-col bg-fab-warm-white text-fab-charcoal antialiased">
        <ConditionalChrome>{children}</ConditionalChrome>
      </body>
    </html>
  );
}
