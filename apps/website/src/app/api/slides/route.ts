import { NextResponse } from "next/server";
import { z } from "zod";
import { getActiveAdminSession, unauthorizedResponse } from "@/lib/auth";
import { generateId, readStore, writeStore } from "@/lib/store";

const imageUrlSchema = z
  .string()
  .trim()
  .min(1)
  .max(500)
  .refine(
    (val) => val.startsWith("/") || val.startsWith("https://") || val.startsWith("http://"),
    "Image must be a relative path (/...) or valid http(s) URL."
  );

const slideSchema = z.object({
  alt: z.string().trim().min(2).max(160),
  desktopImageUrl: imageUrlSchema,
  mobileImageUrl: imageUrlSchema.optional().or(z.literal("")),
  displayOrder: z.number().int().min(1).max(999).default(1),
  isActive: z.boolean().default(true),
});

export async function GET(req: Request) {
  const url = new URL(req.url);
  const includeAll = url.searchParams.get("all") === "true";
  const store = readStore();

  let list = store.slides;
  if (includeAll) {
    const session = await getActiveAdminSession();
    if (!session) return unauthorizedResponse();
  } else {
    list = list.filter((s) => s.isActive);
  }

  list = [...list].sort((a, b) => a.displayOrder - b.displayOrder);
  return NextResponse.json({ data: list });
}

export async function POST(req: Request) {
  const session = await getActiveAdminSession();
  if (!session) return unauthorizedResponse();

  const parsed = slideSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json(
      { error: { code: "VALIDATION_ERROR", message: "Please provide valid slide image and label." } },
      { status: 400 }
    );
  }

  const item = {
    id: generateId(),
    alt: parsed.data.alt,
    desktopImageUrl: parsed.data.desktopImageUrl,
    mobileImageUrl: parsed.data.mobileImageUrl || "",
    displayOrder: parsed.data.displayOrder,
    isActive: parsed.data.isActive,
  };

  const store = readStore();
  store.slides.push(item);
  writeStore(store);

  return NextResponse.json({ data: item }, { status: 201 });
}
