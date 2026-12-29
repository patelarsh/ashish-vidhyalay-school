import { NextResponse } from "next/server";
import { getActiveAdminSession, unauthorizedResponse } from "@/lib/auth";
import { readStore, writeStore } from "@/lib/store";

export async function DELETE(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getActiveAdminSession();
  if (!session) return unauthorizedResponse();

  const { id } = await params;
  const store = readStore();
  const before = store.resultSheets.length;
  store.resultSheets = store.resultSheets.filter((s) => s.id !== id);
  if (store.resultSheets.length === before) {
    return NextResponse.json(
      { error: { code: "NOT_FOUND", message: "Result sheet not found." } },
      { status: 404 }
    );
  }

  writeStore(store);
  return NextResponse.json({ ok: true });
}
