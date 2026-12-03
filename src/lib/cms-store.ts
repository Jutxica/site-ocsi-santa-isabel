import fs from "fs";
import path from "path";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { pt as defaultPt } from "@/i18n/pt";
import { en as defaultEn } from "@/i18n/en";
import {
  SITE_LINKS,
  BANK_ACCOUNTS,
  PARTNER_LOGOS,
  YOUTUBE_CORAL_SONGS,
  YOUTUBE_CORAL_INTERVIEWS,
} from "./site-config";
import { NEWS_ITEMS, BLOG_POSTS } from "@/data/content-posts";
import type { CmsData, CmsSectionKey } from "./cms-types";

const LOCAL_DB_PATH = path.join(process.cwd(), "data", "cms-db.json");
const LOCAL_UPLOADS_DIR = path.join(process.cwd(), "public", "uploads");

export function isSupabaseConfigured(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.SUPABASE_SERVICE_ROLE_KEY
  );
}

function getSupabaseAdmin(): SupabaseClient | null {
  if (!isSupabaseConfigured()) return null;
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    { auth: { persistSession: false } }
  );
}

export function getDefaultCmsData(): CmsData {
  return {
    settings: {
      siteLinks: SITE_LINKS,
      bankAccounts: BANK_ACCOUNTS,
      heroImage: "/images/01_home/hero-principal.webp",
    },
    pt: defaultPt,
    en: defaultEn,
    news: NEWS_ITEMS,
    blog: BLOG_POSTS,
    partners: PARTNER_LOGOS,
    coralSongs: YOUTUBE_CORAL_SONGS,
    coralInterviews: YOUTUBE_CORAL_INTERVIEWS,
    transparencyDocs: [],
  };
}

function deepMerge<T>(base: T, override: unknown): T {
  if (override === undefined || override === null) return base;
  if (Array.isArray(base)) {
    return (Array.isArray(override) ? override : base) as T;
  }
  if (typeof base === "object" && typeof override === "object") {
    const result: Record<string, unknown> = { ...(base as Record<string, unknown>) };
    for (const [k, v] of Object.entries(override as Record<string, unknown>)) {
      if (k in result) {
        result[k] = deepMerge(result[k], v);
      } else {
        result[k] = v;
      }
    }
    return result as T;
  }
  return override as T;
}

function readLocalDb(): Partial<CmsData> {
  try {
    if (!fs.existsSync(LOCAL_DB_PATH)) return {};
    const raw = fs.readFileSync(LOCAL_DB_PATH, "utf8");
    return JSON.parse(raw) as Partial<CmsData>;
  } catch {
    return {};
  }
}

function writeLocalDb(db: Partial<CmsData>) {
  fs.mkdirSync(path.dirname(LOCAL_DB_PATH), { recursive: true });
  fs.writeFileSync(LOCAL_DB_PATH, JSON.stringify(db, null, 2), "utf8");
}

export async function getCmsData(): Promise<CmsData> {
  const defaults = getDefaultCmsData();
  const supabase = getSupabaseAdmin();

  if (supabase) {
    try {
      const { data, error } = await supabase
        .from("cms_sections")
        .select("key, data");
      if (!error && data && data.length > 0) {
        const overrides: Record<string, unknown> = {};
        for (const row of data) {
          overrides[row.key] = row.data;
        }
        return deepMerge(defaults, overrides);
      }
    } catch {
      // Fallback to defaults if Supabase table not initialized yet
    }
    return defaults;
  }

  const localOverrides = readLocalDb();
  return deepMerge(defaults, localOverrides);
}

export async function saveCmsSection<K extends CmsSectionKey>(
  key: K,
  value: CmsData[K]
): Promise<{ storage: "supabase" | "local" }> {
  const supabase = getSupabaseAdmin();

  if (supabase) {
    const { error } = await supabase.from("cms_sections").upsert(
      {
        key,
        data: value,
        updated_at: new Date().toISOString(),
      },
      { onConflict: "key" }
    );
    if (error) {
      throw new Error(`Supabase save failed: ${error.message}`);
    }
    return { storage: "supabase" };
  }

  const current = readLocalDb();
  current[key] = value;
  writeLocalDb(current);
  return { storage: "local" };
}

export async function uploadMediaFile(
  fileBuffer: Buffer,
  fileName: string,
  contentType: string,
  folder: string
): Promise<{ url: string; storage: "supabase" | "local" }> {
  const safeName = fileName
    .toLowerCase()
    .replace(/[^a-z0-9.\-_]+/g, "-")
    .replace(/-+/g, "-");
  const stampedName = `${Date.now()}-${safeName}`;
  const cleanFolder = folder.replace(/[^a-z0-9\-_]/gi, "") || "general";
  const objectPath = `${cleanFolder}/${stampedName}`;

  const supabase = getSupabaseAdmin();
  if (supabase) {
    const { error } = await supabase.storage
      .from("ocsi-media")
      .upload(objectPath, fileBuffer, {
        contentType,
        upsert: false,
      });
    if (error) {
      throw new Error(`Supabase storage upload failed: ${error.message}`);
    }
    const { data } = supabase.storage
      .from("ocsi-media")
      .getPublicUrl(objectPath);
    return { url: data.publicUrl, storage: "supabase" };
  }

  const targetDir = path.join(LOCAL_UPLOADS_DIR, cleanFolder);
  fs.mkdirSync(targetDir, { recursive: true });
  fs.writeFileSync(path.join(targetDir, stampedName), fileBuffer);
  return {
    url: `/uploads/${cleanFolder}/${stampedName}`,
    storage: "local",
  };
}
