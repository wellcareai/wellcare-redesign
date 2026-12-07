/**
 * 브라우저에서 사진 줄이기 — 2026-12-04 작업 F. 새 패키지 없이 canvas 로:
 * 긴 변 2400px 이하 · JPEG 품질 0.85 로 다시 인코딩하고, 4MB(서버 한도)를 넘으면 품질을 낮춰 다시 시도한다.
 * 투명한 PNG 는 흰 바탕 위에 그린다. 휴대폰 사진의 회전 정보(EXIF)는 createImageBitmap 이 반영한다.
 * 클라이언트 부품(PhotoSlotCard)만 쓴다.
 */

import { MAX_ORIGINAL_BYTES, MAX_UPLOAD_BYTES, sniffImage } from "./photo-logic";

const MAX_SIDE = 2400;
const QUALITIES = [0.85, 0.75, 0.65, 0.55];

export type Prepared = { ok: true; blob: Blob; url: string; width: number; height: number } | { ok: false; message: string };

export async function prepareImage(file: File): Promise<Prepared> {
  if (file.size > MAX_ORIGINAL_BYTES) return { ok: false, message: "원본 사진이 20MB를 넘습니다. 더 작은 사진을 골라 주세요." };
  const head = new Uint8Array(await file.slice(0, 16).arrayBuffer());
  if (!sniffImage(head)) return { ok: false, message: "jpg · png · webp 사진만 올릴 수 있습니다." };

  let bitmap: ImageBitmap;
  try {
    bitmap = await createImageBitmap(file, { imageOrientation: "from-image" });
  } catch {
    return { ok: false, message: "이 사진을 열 수 없습니다. 다른 사진을 골라 주세요." };
  }

  const scale = Math.min(1, MAX_SIDE / Math.max(bitmap.width, bitmap.height));
  const width = Math.max(1, Math.round(bitmap.width * scale));
  const height = Math.max(1, Math.round(bitmap.height * scale));
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) return { ok: false, message: "이 브라우저에서는 사진을 줄일 수 없습니다. 다른 브라우저로 해 주세요." };
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, width, height);
  ctx.drawImage(bitmap, 0, 0, width, height);
  bitmap.close();

  for (const q of QUALITIES) {
    const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/jpeg", q));
    if (blob && blob.size <= MAX_UPLOAD_BYTES) return { ok: true, blob, url: URL.createObjectURL(blob), width, height };
  }
  return { ok: false, message: "사진을 4MB 이하로 줄이지 못했습니다. 더 작은 사진을 골라 주세요." };
}
