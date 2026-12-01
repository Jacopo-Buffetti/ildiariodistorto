import { NextRequest, NextResponse } from "next/server";

import connectDB from "@/api/lib/connect-db";
import { Tale } from "@/api/Models/Tales";
import getLevel from "@/app/api/auth/authByLevel";
import { TranslationRequestSchema } from "@/i18n/translations";

type Context = { params: Promise<{ taleID: string }> };

function reply(data: unknown, status = 200) {
  return NextResponse.json(data, {
    status,
    headers: { "Cache-Control": "no-store" },
  });
}

export async function GET(req: NextRequest, { params }: Context) {
  if (!(await getLevel(req, "admin"))) {
    return reply({ message: "Accesso non autorizzato." }, 401);
  }
  const { taleID } = await params;
  if (!/^[a-fA-F0-9]{24}$/.test(taleID)) {
    return reply({ message: "ID non valido." }, 400);
  }
  try {
    await connectDB();
    const tale = await Tale.findById(taleID)
      .select("+translations")
      .lean()
      .exec();
    if (!tale) return reply({ message: "Scritto non trovato." }, 404);
    return reply({ translations: tale.translations ?? {} });
  } catch {
    return reply({ message: "Impossibile caricare le traduzioni." }, 500);
  }
}

export async function PATCH(req: NextRequest, { params }: Context) {
  if (!(await getLevel(req, "admin"))) {
    return reply({ message: "Accesso non autorizzato." }, 401);
  }
  if (!req.headers.get("content-type")?.includes("application/json")) {
    return reply({ message: "Formato non supportato." }, 415);
  }
  const origin = req.headers.get("origin");
  if (origin && origin !== req.nextUrl.origin) {
    return reply({ message: "Origine non autorizzata." }, 403);
  }
  const { taleID } = await params;
  if (!/^[a-fA-F0-9]{24}$/.test(taleID)) {
    return reply({ message: "ID non valido." }, 400);
  }
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return reply({ message: "JSON non valido." }, 400);
  }
  const parsed = TranslationRequestSchema.safeParse(body);
  if (!parsed.success) {
    return reply(
      { message: parsed.error.issues[0]?.message ?? "Dati non validi." },
      400
    );
  }
  const { locale, translation } = parsed.data;
  try {
    await connectDB();
    const result = await Tale.updateOne(
      { _id: taleID },
      { $set: { [`translations.${locale}`]: translation } },
      { runValidators: true, timestamps: false }
    ).exec();
    if (!result.matchedCount) {
      return reply({ message: "Scritto non trovato." }, 404);
    }
    return reply({ locale, translation });
  } catch {
    return reply({ message: "Impossibile salvare la traduzione." }, 500);
  }
}
