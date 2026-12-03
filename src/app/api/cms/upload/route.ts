import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/cms-auth";
import { uploadMediaFile } from "@/lib/cms-store";

const MAX_SIZE_BYTES = 15 * 1024 * 1024; // 15 MB
const ALLOWED_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
  "image/svg+xml",
  "application/pdf",
]);

export async function POST(req: Request) {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Não autorizado." }, { status: 401 });
  }

  try {
    const form = await req.formData();
    const file = form.get("file");
    const folder = String(form.get("folder") || "general");

    if (!(file instanceof File)) {
      return NextResponse.json(
        { error: "Nenhum ficheiro enviado." },
        { status: 400 }
      );
    }

    if (file.size > MAX_SIZE_BYTES) {
      return NextResponse.json(
        { error: "Ficheiro excede o limite de 15 MB." },
        { status: 400 }
      );
    }

    if (file.type && !ALLOWED_TYPES.has(file.type)) {
      return NextResponse.json(
        { error: "Formato não suportado. Use JPG, PNG, WebP ou PDF." },
        { status: 400 }
      );
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    const result = await uploadMediaFile(
      buffer,
      file.name,
      file.type || "application/octet-stream",
      folder
    );

    return NextResponse.json({
      ok: true,
      url: result.url,
      storage: result.storage,
    });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Erro ao carregar ficheiro.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
