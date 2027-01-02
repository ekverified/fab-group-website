"use client";

import {
  IconFacebook,
  IconInstagram,
  IconYoutube,
  IconX,
  IconTikTok,
  IconLinkedIn,
  IconWhatsApp,
} from "@/components/Icons";
import { socialUrl } from "@/lib/admin-store";
import { useSite } from "@/lib/site-context";

const PLATFORMS = [
  { key: "facebook" as const, label: "Facebook", Icon: IconFacebook },
  { key: "instagram" as const, label: "Instagram", Icon: IconInstagram },
  { key: "youtube" as const, label: "YouTube", Icon: IconYoutube },
  { key: "x" as const, label: "X", Icon: IconX },
  { key: "tiktok" as const, label: "TikTok", Icon: IconTikTok },
  { key: "linkedin" as const, label: "LinkedIn", Icon: IconLinkedIn },
];

export default function SocialLinks({
  className = "",
  iconClass = "w-5 h-5",
}: {
  className?: string;
  iconClass?: string;
}) {
  const { settings } = useSite();

  const items: { href: string; label: string; Icon: typeof IconFacebook }[] = [];

  for (const p of PLATFORMS) {
    const val = settings.social[p.key];
    if (val) {
      items.push({
        href: socialUrl(p.key, val),
        label: p.label,
        Icon: p.Icon,
      });
    }
  }
  if (settings.whatsapp) {
    items.push({
      href: socialUrl("whatsapp", settings.whatsapp),
      label: "WhatsApp",
      Icon: IconWhatsApp,
    });
  }

  if (items.length === 0) return null;

  return (
    <div className={`flex flex-wrap gap-2 ${className}`}>
      {items.map(({ href, label, Icon }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={label}
          className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white/80 hover:bg-fab-purple hover:text-white transition-colors"
        >
          <Icon className={iconClass} />
        </a>
      ))}
    </div>
  );
}
