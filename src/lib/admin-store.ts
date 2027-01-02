"use client";

import type {
  Venture,
  InsightArticle,
  ContactMessage,
  SiteSettings,
  GalleryImage,
} from "./types";
import {
  DEFAULT_VENTURES,
  DEFAULT_INSIGHTS,
  DEFAULT_MESSAGES,
  DEFAULT_SETTINGS,
  DEFAULT_GALLERY,
} from "./data";

const KEYS = {
  auth: "fab_admin_auth",
  ventures: "fab_admin_ventures",
  insights: "fab_admin_insights",
  messages: "fab_admin_messages",
  settings: "fab_admin_settings",
  gallery: "fab_admin_gallery",
} as const;

export const ADMIN_PASSWORD = "fabadmin2027";

export function isAuthenticated(): boolean {
  if (typeof window === "undefined") return false;
  return localStorage.getItem(KEYS.auth) === "1";
}

export function login(password: string): boolean {
  if (password === ADMIN_PASSWORD) {
    localStorage.setItem(KEYS.auth, "1");
    return true;
  }
  return false;
}

export function logout(): void {
  localStorage.removeItem(KEYS.auth);
}

function load<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function save<T>(key: string, value: T): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(key, JSON.stringify(value));
  // Notify same-tab listeners
  window.dispatchEvent(new Event("fab-storage"));
}

export function getVentures(): Venture[] {
  return load(KEYS.ventures, DEFAULT_VENTURES);
}
export function saveVentures(v: Venture[]): void {
  save(KEYS.ventures, v);
}

export function getInsights(): InsightArticle[] {
  return load(KEYS.insights, DEFAULT_INSIGHTS);
}
export function saveInsights(i: InsightArticle[]): void {
  save(KEYS.insights, i);
}

export function getMessages(): ContactMessage[] {
  return load(KEYS.messages, DEFAULT_MESSAGES);
}
export function saveMessages(m: ContactMessage[]): void {
  save(KEYS.messages, m);
}

export function getSettings(): SiteSettings {
  const s = load(KEYS.settings, DEFAULT_SETTINGS);
  // Merge with defaults for new fields
  return {
    ...DEFAULT_SETTINGS,
    ...s,
    social: { ...DEFAULT_SETTINGS.social, ...(s.social || {}) },
  };
}
export function saveSettings(s: SiteSettings): void {
  save(KEYS.settings, s);
}

export function getGallery(): GalleryImage[] {
  return load(KEYS.gallery, DEFAULT_GALLERY);
}
export function saveGallery(g: GalleryImage[]): void {
  save(KEYS.gallery, g);
}

export function addMessage(
  data: Omit<ContactMessage, "id" | "createdAt" | "status">
): void {
  const messages = getMessages();
  saveMessages([
    {
      ...data,
      id: `m${Date.now()}`,
      createdAt: new Date().toISOString(),
      status: "New",
    },
    ...messages,
  ]);
}

/** Build clickable social URL from handle or full URL */
export function socialUrl(
  platform: keyof SiteSettings["social"] | "whatsapp",
  value: string
): string {
  if (!value) return "";
  const v = value.trim();
  if (v.startsWith("http://") || v.startsWith("https://")) return v;
  const handle = v.replace(/^@/, "");
  switch (platform) {
    case "facebook":
      return `https://facebook.com/${handle}`;
    case "instagram":
      return `https://instagram.com/${handle}`;
    case "youtube":
      return handle.includes("/")
        ? `https://youtube.com/${handle}`
        : `https://youtube.com/@${handle}`;
    case "x":
      return `https://x.com/${handle}`;
    case "tiktok":
      return `https://tiktok.com/@${handle}`;
    case "linkedin":
      return `https://linkedin.com/company/${handle}`;
    case "whatsapp":
      return `https://wa.me/${v.replace(/[^0-9]/g, "")}`;
    default:
      return v;
  }
}
