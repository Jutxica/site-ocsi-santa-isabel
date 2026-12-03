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

export type StorageMode = "supabase" | "github" | "local";

const LOCAL_DB_PATH = path.join(process.cwd(), "data", "cms-db.json");
const LOCAL_UPLOADS_DIR = path.join(process.cwd(), "public", "uploads");
const GITHUB_DB_PATH = "data/cms-db.json";

export function isSupabaseConfigured(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.SUPABASE_SERVICE_ROLE_KEY
  );
}

export function isGitHubConfigured(): boolean {
  return Boolean(
    process.env.GITHUB_TOKEN &&
      process.env.GITHUB_OWNER &&
      process.env.GITHUB_REPO
  );
}

export function getStorageMode(): StorageMode {
  if (isSupabaseConfigured()) return "supabase";
  if (isGitHubConfigured()) return "github";
  return "local";
}

function getGitHubConfig() {
  return {
    token: process.env.GITHUB_TOKEN!,
    owner: process.env.GITHUB_OWNER!,
    repo: process.env.GITHUB_REPO!,
    branch: process.env.GITHUB_BRANCH || "main",
  };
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
    const result: Record<string, unknown> = {
      ...(base as Record<string, unknown>),
    };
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

async function readGitHubJson(): Promise<{
  data: Partial<CmsData>;
  sha: string | null;
}> {
  const { token, owner, repo, branch } = getGitHubConfig();
  const url = `https://api.github.com/repos/${owner}/${repo}/contents/${GITHUB_DB_PATH}?ref=${encodeURIComponent(
    branch
  )}`;

  const res = await fetch(url, {
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28",
    },
    cache: "no-store",
  });

  if (res.status === 404) {
    return { data: {}, sha: null };
  }

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`GitHub read failed (${res.status}): ${errText}`);
  }

  const json = (await res.json()) as {
    sha: string;
    content?: string;
    encoding?: string;
    download_url?: string;
  };

  let rawText = "";
  if (json.content && json.encoding === "base64") {
    rawText = Buffer.from(json.content.replace(/\n/g, ""), "base64").toString(
      "utf8"
    );
  } else if (json.download_url) {
    const rawRes = await fetch(json.download_url, {
      headers: { Authorization: `Bearer ${token}` },
      cache: "no-store",
    });
    rawText = await rawRes.text();
  }

  if (!rawText) {
    return { data: {}, sha: json.sha };
  }

  try {
    return { data: JSON.parse(rawText) as Partial<CmsData>, sha: json.sha };
  } catch {
    return { data: {}, sha: json.sha };
  }
}

async function writeGitHubFile(
  repoPath: string,
  contentBase64: string,
  commitMessage: string,
  sha?: string | null
): Promise<void> {
  const { token, owner, repo, branch } = getGitHubConfig();
  const url = `https://api.github.com/repos/${owner}/${repo}/contents/${repoPath}`;

  const body: Record<string, string> = {
    message: commitMessage,
    content: contentBase64,
    branch,
  };
  if (sha) {
    body.sha = sha;
  }

  const res = await fetch(url, {
    method: "PUT",
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/vnd.github+json",
      "Content-Type": "application/json",
      "X-GitHub-Api-Version": "2022-11-28",
    },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`GitHub write failed (${res.status}): ${errText}`);
  }
}

export async function getCmsData(): Promise<CmsData> {
  const defaults = getDefaultCmsData();
  const mode = getStorageMode();

  if (mode === "supabase") {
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
    }
    return defaults;
  }

  if (mode === "github") {
    try {
      const { data } = await readGitHubJson();
      return deepMerge(defaults, data);
    } catch {
      // Fallback to local file or defaults if GitHub is momentarily unreachable
      const localOverrides = readLocalDb();
      return deepMerge(defaults, localOverrides);
    }
  }

  const localOverrides = readLocalDb();
  return deepMerge(defaults, localOverrides);
}

export async function saveCmsUpdates(
  updates: Partial<CmsData>
): Promise<{ storage: StorageMode }> {
  const mode = getStorageMode();
  const keys = Object.keys(updates) as CmsSectionKey[];

  if (mode === "supabase") {
    const supabase = getSupabaseAdmin()!;
    for (const key of keys) {
      const { error } = await supabase.from("cms_sections").upsert(
        {
          key,
          data: updates[key],
          updated_at: new Date().toISOString(),
        },
        { onConflict: "key" }
      );
      if (error) {
        throw new Error(`Supabase save failed: ${error.message}`);
      }
    }
    return { storage: "supabase" };
  }

  if (mode === "github") {
    const { data: current, sha } = await readGitHubJson();
    const merged: Partial<CmsData> = { ...current, ...updates };
    const contentBase64 = Buffer.from(
      JSON.stringify(merged, null, 2),
      "utf8"
    ).toString("base64");
    const label = keys.join(", ") || "conteudo";
    await writeGitHubFile(
      GITHUB_DB_PATH,
      contentBase64,
      `cms: atualizar ${label}`,
      sha
    );
    // Best-effort sync to local disk when running locally
    try {
      writeLocalDb(merged);
    } catch {
      // Ignore on read-only serverless filesystems (e.g. Vercel)
    }
    return { storage: "github" };
  }

  const current = readLocalDb();
  const merged: Partial<CmsData> = { ...current, ...updates };
  writeLocalDb(merged);
  return { storage: "local" };
}

export async function saveCmsSection<K extends CmsSectionKey>(
  key: K,
  value: CmsData[K]
): Promise<{ storage: StorageMode }> {
  return saveCmsUpdates({ [key]: value } as Partial<CmsData>);
}

export async function uploadMediaFile(
  fileBuffer: Buffer,
  fileName: string,
  contentType: string,
  folder: string
): Promise<{ url: string; storage: StorageMode }> {
  const safeName = fileName
    .toLowerCase()
    .replace(/[^a-z0-9.\-_]+/g, "-")
    .replace(/-+/g, "-");
  const stampedName = `${Date.now()}-${safeName}`;
  const cleanFolder = folder.replace(/[^a-z0-9\-_]/gi, "") || "general";
  const objectPath = `${cleanFolder}/${stampedName}`;
  const mode = getStorageMode();

  if (mode === "supabase") {
    const supabase = getSupabaseAdmin()!;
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

  if (mode === "github") {
    const { owner, repo, branch } = getGitHubConfig();
    const repoPath = `public/uploads/${cleanFolder}/${stampedName}`;
    await writeGitHubFile(
      repoPath,
      fileBuffer.toString("base64"),
      `cms: upload ${cleanFolder}/${stampedName}`,
      null
    );
    const rawUrl = `https://raw.githubusercontent.com/${owner}/${repo}/${branch}/${repoPath}`;
    return { url: rawUrl, storage: "github" };
  }

  const targetDir = path.join(LOCAL_UPLOADS_DIR, cleanFolder);
  fs.mkdirSync(targetDir, { recursive: true });
  fs.writeFileSync(path.join(targetDir, stampedName), fileBuffer);
  return {
    url: `/uploads/${cleanFolder}/${stampedName}`,
    storage: "local",
  };
}
