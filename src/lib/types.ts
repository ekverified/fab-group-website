export type VentureStatus = "Active" | "In Development" | "Planning" | "Paused";

export interface Venture {
  id: string;
  name: string;
  slug: string;
  tagline: string;
  description: string;
  status: VentureStatus;
  icon: string;
  color: string;
  highlights: string[];
  image?: string;
  updatedAt: string;
}

export interface InsightArticle {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  category: string;
  author: string;
  publishedAt: string;
  status: "Published" | "Draft" | "Scheduled";
  featured: boolean;
  image?: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  createdAt: string;
  status: "New" | "Read" | "Replied" | "Archived";
}

export interface GalleryImage {
  id: string;
  title: string;
  url: string;
  createdAt: string;
}

export interface SiteSettings {
  companyName: string;
  tagline: string;
  email: string;
  phone: string;
  whatsapp: string;
  location: string;
  heroSubtitle: string;
  social: {
    facebook: string;
    instagram: string;
    youtube: string;
    x: string;
    tiktok: string;
    linkedin: string;
  };
}
