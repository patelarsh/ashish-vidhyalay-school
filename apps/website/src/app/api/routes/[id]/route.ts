import { NextResponse } from "next/server";
import { z } from "zod";
import { getActiveAdminSession, unauthorizedResponse } from "@/lib/auth";
import { readStore, writeStore } from "@/lib/store";

const patchSchema = z.object({
  code: z.string().trim().min(2).max(20).optional(),
  name: z.string().trim().min(2).max(120).optional(),
  morningStart: z.string().trim().min(3).max(20).optional(),
  afternoonDeparture: z.string().trim().min(3).max(20).optional(),
  stops: z.array(z.string().trim().min(1).max(100)).min(1).max(40).optional(),
  isActive: z.boolean().optional(),
});

export async function PATCH(req: Request, context: { params: Promise<{ id: string }> }) {
  const session = await getActiveAdminSession();
  if (!session) return unauthorizedResponse();

  const { id } = await context.params;
  const parsed = patchSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: { code: "VALIDATION_ERROR", message: "Invalid route update." } }, { status: 400 });
  }

  const store = readStore();
  const idx = store.routes.findIndex((r) => r.id === id);
  if (idx === -1) return NextResponse.json({ error: { code: "NOT_FOUND", message: "Route not found." } }, { status: 404 });

  store.routes[idx] = { ...store.routes[idx], ...parsed.data };
  writeStore(store);
  return NextResponse.json({ data: store.routes[idx] });
}

export async function DELETE(_req: Request, context: { params: Promise<{ id: string }> }) {
  const session = await getActiveAdminSession();
  if (!session) return unauthorizedResponse();

  const { id } = await context.params;
  const store = readStore();
  const before = store.routes.length;
  store.routes = store.routes.filter((r) => r.id !== id);
  if (store.routes.length === before) {
    return NextResponse.json({ error: { code: "NOT_FOUND", message: "Route not found." } }, { status: 404 });
  }
  writeStore(store);
  return NextResponse.json({ ok: true });
}
