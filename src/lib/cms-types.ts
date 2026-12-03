import type { Dictionary } from "@/i18n/types";
import type { ContentPost } from "@/data/content-posts";
import type { SITE_LINKS, BANK_ACCOUNTS } from "./site-config";

export interface TransparencyDoc {
  id: string;
  titlePt: string;
  titleEn: string;
  year: string;
  categoryPt: string;
  categoryEn: string;
  url: string;
}

export interface PartnerItem {
  name: string;
  src: string;
}

export interface VideoItem {
  id: string;
  titlePt: string;
  titleEn: string;
  poster?: string;
}

export interface CmsSettings {
  siteLinks: typeof SITE_LINKS;
  bankAccounts: typeof BANK_ACCOUNTS;
  heroImage: string;
}

export interface CmsData {
  settings: CmsSettings;
  pt: Dictionary;
  en: Dictionary;
  news: ContentPost[];
  blog: ContentPost[];
  partners: PartnerItem[];
  coralSongs: VideoItem[];
  coralInterviews: VideoItem[];
  transparencyDocs: TransparencyDoc[];
}

export type CmsSectionKey = keyof CmsData;
