import { NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";
import { isAuthed } from "@/lib/adminAuth";
import { DATA_FILE, getContent, sanitizeContent } from "@/lib/data";

export const runtime = "nodejs";

/** Devuelve el contenido vigente (requiere sesión). */
export async function GET(req: Request) {
  if (!isAuthed(req)) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  }
  return NextResponse.json(await getContent());
}

/** Guarda el contenido editado en data/content.json (requiere sesión). */
export async function PUT(req: Request) {
  if (!isAuthed(req)) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  }
  const body = await req.json().catch(() => null);
  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Contenido inválido" }, { status: 400 });
  }
  const clean = sanitizeContent(body);
  await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
  await fs.writeFile(DATA_FILE, JSON.stringify(clean, null, 2), "utf8");
  return NextResponse.json({ ok: true });
}
