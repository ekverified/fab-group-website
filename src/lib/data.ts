import type { Venture, InsightArticle, ContactMessage, SiteSettings, GalleryImage } from "./types";

export const DEFAULT_SETTINGS: SiteSettings = {
  companyName: "FAB GROUP",
  tagline: "From Ashes to Balm",
  email: "info@fabgroup.co.ke",
  phone: "+254 700 000 000",
  whatsapp: "+254700000000",
  location: "Nairobi, Kenya",
  heroSubtitle:
    "A diversified enterprise transforming opportunities into meaningful outcomes across healthcare, fashion, media and emerging ventures.",
  social: {
    facebook: "",
    instagram: "",
    youtube: "",
    x: "",
    tiktok: "",
    linkedin: "",
  },
};

export const DEFAULT_VENTURES: Venture[] = [
  {
    id: "v1",
    name: "FAB Health",
    slug: "health",
    tagline: "Advancing health and wellness",
    description:
      "Advancing health, wellness and better service delivery through thoughtful healthcare solutions, education and innovation.",
    status: "In Development",
    icon: "Heart",
    color: "from-emerald-500/10 to-emerald-600/5",
    highlights: ["Healthcare solutions & education", "Wellness programmes", "Community health initiatives"],
    updatedAt: "2027-01-01",
  },
  {
    id: "v2",
    name: "FAB Fashion & Design",
    slug: "fashion",
    tagline: "Creativity meets lifestyle",
    description:
      "Creating distinctive fashion and design experiences that celebrate creativity, individuality and lifestyle expression.",
    status: "In Development",
    icon: "Shirt",
    color: "from-purple-500/10 to-purple-600/5",
    highlights: ["Ready-to-wear collections", "Custom design services", "Lifestyle expression"],
    updatedAt: "2027-01-01",
  },
  {
    id: "v3",
    name: "FAB Media",
    slug: "media",
    tagline: "Stories that connect",
    description:
      "Telling stories and connecting people through creative media, photography, videography and digital storytelling.",
    status: "In Development",
    icon: "Camera",
    color: "from-blue-500/10 to-blue-600/5",
    highlights: ["Photography & videography", "Digital storytelling", "Brand content production"],
    updatedAt: "2027-01-01",
  },
  {
    id: "v4",
    name: "FAB Ventures",
    slug: "ventures",
    tagline: "Ideas into enterprise",
    description:
      "Exploring opportunities and transforming promising ideas into sustainable commercial ventures and collaborations.",
    status: "In Development",
    icon: "Lightbulb",
    color: "from-amber-500/10 to-amber-600/5",
    highlights: ["Opportunity scouting", "Venture building", "Strategic collaborations"],
    updatedAt: "2027-01-01",
  },
];

export const DEFAULT_INSIGHTS: InsightArticle[] = [
  {
    id: "i1",
    title: "Building Possibilities: The FAB GROUP Journey",
    slug: "building-possibilities",
    excerpt:
      "How a vision of transformation is shaping a diversified enterprise across health, fashion, media and ventures.",
    category: "Corporate News",
    author: "FAB Editorial",
    publishedAt: "2026-12-15",
    status: "Published",
    featured: true,
  },
  {
    id: "i2",
    title: "Why Integrated Wellness Matters in East Africa",
    slug: "integrated-wellness",
    excerpt: "Exploring healthcare delivery, education and community impact in the region.",
    category: "Health & Wellness",
    author: "FAB Health",
    publishedAt: "2026-11-28",
    status: "Published",
    featured: false,
  },
];

export const DEFAULT_MESSAGES: ContactMessage[] = [];
export const DEFAULT_GALLERY: GalleryImage[] = [];

export const VALUES = [
  { title: "Integrity", description: "We uphold honesty, transparency and ethical conduct in every decision and relationship.", icon: "Shield" },
  { title: "Innovation", description: "We pursue creative solutions and continuous improvement across all our ventures.", icon: "Sparkles" },
  { title: "Excellence", description: "We commit to quality and high standards in products, services and partnerships.", icon: "Award" },
  { title: "Creativity", description: "We value original thinking and the power of design, storytelling and expression.", icon: "Palette" },
  { title: "Accountability", description: "We take ownership of our actions and deliver on the commitments we make.", icon: "CheckCircle" },
  { title: "Transformation", description: "We believe every ending can become a new beginning — from ashes to balm.", icon: "RefreshCw" },
  { title: "Responsibility", description: "We consider the impact of our work on communities, markets and future generations.", icon: "Users" },
];

export const NAVIGATION = [
  { name: "Home", href: "/" },
  { name: "About FAB", href: "/about" },
  {
    name: "Our Ventures",
    href: "/ventures",
    children: [
      { name: "FAB Health", href: "/ventures/health" },
      { name: "FAB Fashion & Design", href: "/ventures/fashion" },
      { name: "FAB Media", href: "/ventures/media" },
      { name: "FAB Ventures", href: "/ventures/ventures" },
    ],
  },
  { name: "Our Approach", href: "/approach" },
  { name: "Insights", href: "/insights" },
  { name: "Partnerships", href: "/partnerships" },
  { name: "Contact", href: "/contact" },
];
