"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import type {
  SiteSettings,
  Venture,
  InsightArticle,
  GalleryImage,
} from "./types";
import {
  DEFAULT_SETTINGS,
  DEFAULT_VENTURES,
  DEFAULT_INSIGHTS,
  DEFAULT_GALLERY,
} from "./data";
import {
  getSettings,
  getVentures,
  getInsights,
  getGallery,
  saveSettings as persistSettings,
  saveVentures as persistVentures,
  saveInsights as persistInsights,
  saveGallery as persistGallery,
} from "./admin-store";

type Ctx = {
  settings: SiteSettings;
  ventures: Venture[];
  insights: InsightArticle[];
  gallery: GalleryImage[];
  ready: boolean;
  updateSettings: (s: SiteSettings) => void;
  updateVentures: (v: Venture[]) => void;
  updateInsights: (i: InsightArticle[]) => void;
  updateGallery: (g: GalleryImage[]) => void;
  refresh: () => void;
};

const SiteContext = createContext<Ctx | null>(null);

export function SiteProvider({ children }: { children: React.ReactNode }) {
  const [settings, setSettings] = useState<SiteSettings>(DEFAULT_SETTINGS);
  const [ventures, setVentures] = useState<Venture[]>(DEFAULT_VENTURES);
  const [insights, setInsights] = useState<InsightArticle[]>(DEFAULT_INSIGHTS);
  const [gallery, setGallery] = useState<GalleryImage[]>(DEFAULT_GALLERY);
  const [ready, setReady] = useState(false);

  const refresh = useCallback(() => {
    setSettings(getSettings());
    setVentures(getVentures());
    setInsights(getInsights());
    setGallery(getGallery());
    setReady(true);
  }, []);

  useEffect(() => {
    refresh();
    const onStorage = () => refresh();
    window.addEventListener("storage", onStorage);
    window.addEventListener("fab-storage", onStorage);
    return () => {
      window.removeEventListener("storage", onStorage);
      window.removeEventListener("fab-storage", onStorage);
    };
  }, [refresh]);

  return (
    <SiteContext.Provider
      value={{
        settings,
        ventures,
        insights,
        gallery,
        ready,
        updateSettings: (s) => {
          persistSettings(s);
          setSettings(s);
        },
        updateVentures: (v) => {
          persistVentures(v);
          setVentures(v);
        },
        updateInsights: (i) => {
          persistInsights(i);
          setInsights(i);
        },
        updateGallery: (g) => {
          persistGallery(g);
          setGallery(g);
        },
        refresh,
      }}
    >
      {children}
    </SiteContext.Provider>
  );
}

export function useSite() {
  const ctx = useContext(SiteContext);
  if (!ctx) {
    return {
      settings: DEFAULT_SETTINGS,
      ventures: DEFAULT_VENTURES,
      insights: DEFAULT_INSIGHTS,
      gallery: DEFAULT_GALLERY,
      ready: false,
      updateSettings: () => {},
      updateVentures: () => {},
      updateInsights: () => {},
      updateGallery: () => {},
      refresh: () => {},
    };
  }
  return ctx;
}
