import { NextResponse } from "next/server";
import {
  createSessionToken,
  getAdminPassword,
  SESSION_COOKIE,
} from "@/lib/cms-auth";

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as { password?: string };
    const provided = (body.password || "").trim();
    const expected = getAdminPassword();

    if (!provided || provided !== expected) {
      return NextResponse.json(
        { error: "Senha incorreta. Tente novamente." },
        { status: 401 }
      );
    }

    const token = createSessionToken();
    const res = NextResponse.json({ ok: true });
    res.cookies.set(SESSION_COOKIE, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 7, // 7 days
    });
    return res;
  } catch {
    return NextResponse.json(
      { error: "Erro ao processar login." },
      { status: 400 }
    );
  }
}
