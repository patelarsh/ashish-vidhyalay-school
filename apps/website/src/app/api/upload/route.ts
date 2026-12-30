import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { NextResponse } from "next/server";
import sharp from "sharp";
import { getActiveAdminSession, unauthorizedResponse } from "@/lib/auth";

const UPLOAD_DIR = path.resolve(process.cwd(), "public", "uploads");

const ALLOWED_IMAGE_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
]);

const ALLOWED_EXT: Record<string, string> = {
  "image/jpeg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp",
  "image/gif": ".gif",
  "image/avif": ".avif",
  "application/pdf": ".pdf",
};

export async function POST(req: Request) {
  const session = await getActiveAdminSession();
  if (!session) return unauthorizedResponse();

  try {
    const formData = await req.formData();
    const file = formData.get("file");
    if (!(file instanceof File)) {
      return NextResponse.json(
        { error: { code: "NO_FILE", message: "Select a file to upload." } },
        { status: 400 }
      );
    }

    const ext = ALLOWED_EXT[file.type];
    if (!ext) {
      return NextResponse.json(
        {
          error: {
            code: "UNSUPPORTED_TYPE",
            message: "Only PDF, JPG, PNG, WEBP, GIF, or AVIF files are allowed.",
          },
        },
        { status: 400 }
      );
    }

    if (!fs.existsSync(UPLOAD_DIR)) {
      fs.mkdirSync(UPLOAD_DIR, { recursive: true });
    }

    const rawBuffer = Buffer.from(await file.arrayBuffer());
    let finalBuffer: Buffer = rawBuffer;
    let finalExt = ext;

    // Automatically compress & convert uploaded photos to fast WebP (max 1600px wide)
    if (ALLOWED_IMAGE_TYPES.has(file.type)) {
      try {
        const optimized = await sharp(rawBuffer)
          .rotate()
          .resize({ width: 1600, withoutEnlargement: true })
          .webp({ quality: 80, effort: 4 })
          .toBuffer();

        if (optimized.length < rawBuffer.length) {
          finalBuffer = optimized;
          finalExt = ".webp";
        }
      } catch {
        // Fallback to original buffer if sharp cannot decode an edge-case image
      }
    }

    const filename = `${crypto.randomUUID()}${finalExt}`;
    const targetPath = path.join(UPLOAD_DIR, filename);
    fs.writeFileSync(targetPath, finalBuffer);

    return NextResponse.json({ url: `/uploads/${filename}` }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: { code: "UPLOAD_FAILED", message: "Could not save uploaded image." } },
      { status: 500 }
    );
  }
}
