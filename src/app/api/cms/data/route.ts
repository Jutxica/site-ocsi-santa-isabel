import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { isAdminAuthenticated } from "@/lib/cms-auth";
import {
  getCmsData,
  isSupabaseConfigured,
  saveCmsSection,
} from "@/lib/cms-store";
import type { CmsData, CmsSectionKey } from "@/lib/cms-types";

const ALLOWED_KEYS: CmsSectionKey[] = [
  "settings",
  "pt",
  "en",
  "news",
  "blog",
  "partners",
  "coralSongs",
  "coralInterviews",
  "transparencyDocs",
];

export async function GET() {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Não autorizado." }, { status: 401 });
  }
  const data = await getCmsData();
  return NextResponse.json({
    data,
    storage: isSupabaseConfigured() ? "supabase" : "local",
  });
}

export async function PUT(req: Request) {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Não autorizado." }, { status: 401 });
  }

  try {
    const body = (await req.json()) as {
      updates?: Partial<CmsData>;
    };
    if (!body.updates || typeof body.updates !== "object") {
      return NextResponse.json(
        { error: "Payload inválido." },
        { status: 400 }
      );
    }

    let storage: "supabase" | "local" = isSupabaseConfigured()
      ? "supabase"
      : "local";

    for (const [k, v] of Object.entries(body.updates)) {
      if (!ALLOWED_KEYS.includes(k as CmsSectionKey)) continue;
      const result = await saveCmsSection(
        k as CmsSectionKey,
        v as CmsData[CmsSectionKey]
      );
      storage = result.storage;
    }

    // Revalidate the entire site immediately so changes appear live
    revalidatePath("/", "layout");

    return NextResponse.json({ ok: true, storage });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Erro ao guardar alterações.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
