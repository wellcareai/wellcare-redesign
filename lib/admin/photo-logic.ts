/**
 * 사진 관리의 순수 규칙 — 2026-12-04 작업 F (요청서 2-7 "사진을 웰케어가 직접 수정").
 * Next · fs · 깃허브를 모르는 함수만 둔다: 파일 앞 바이트 검사, 올릴 경로 만들기, photos.json 고치기.
 * `tests/photo-logic.test.mjs` 가 node --test 로 이 파일을 직접 불러 시험한다(그래서 '@/…' 경로 별칭을 쓰지 않는다).
 */

export type Photo = { src: string; alt: string };

/** 사진 한 자리 — optional 이면 비워 둘 수 있다(빈 자리는 화면에서 단색 면) */
export type PhotoSlot = Photo & { id: string; title: string; group: string; page: string; optional?: boolean };

/** 사진 여러 장 자리(넘겨 보기) — 추가 · 삭제 · 순서 바꾸기 */
export type PhotoList = { id: string; title: string; group: string; page: string; items: Photo[] };

export type PhotosDoc = { slots: PhotoSlot[]; lists: PhotoList[] };

export type PhotoOp =
  | { op: "slot"; id: string; alt: string; src?: string }
  | { op: "clear"; id: string }
  | { op: "item"; list: string; index: number; alt: string; src?: string }
  | { op: "add"; list: string; alt: string; src: string }
  | { op: "remove"; list: string; index: number }
  | { op: "move"; list: string; index: number; dir: -1 | 1 };

export type ImageKind = "jpg" | "png" | "webp";

/** 원본 파일 한도(브라우저에서 고를 때) */
export const MAX_ORIGINAL_BYTES = 20 * 1024 * 1024;
/** 서버가 받는 한도 — 브라우저가 줄여 보낸 파일. Vercel 함수 요청 한도(4.5MB) 안 */
export const MAX_UPLOAD_BYTES = 4 * 1024 * 1024;
export const MAX_ALT = 200;

export const ALT_REQUIRED = "사진 설명을 적어 주세요. 화면을 못 보는 분과 검색에 쓰입니다.";

/** 파일 앞 바이트로 종류를 가린다 (MIME · 확장자는 믿지 않는다) */
export function sniffImage(bytes: Uint8Array): ImageKind | null {
  const b = bytes;
  if (b.length >= 3 && b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return "jpg";
  if (b.length >= 8 && b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47 && b[4] === 0x0d && b[5] === 0x0a && b[6] === 0x1a && b[7] === 0x0a) return "png";
  if (
    b.length >= 12 &&
    b[0] === 0x52 && b[1] === 0x49 && b[2] === 0x46 && b[3] === 0x46 && // RIFF
    b[8] === 0x57 && b[9] === 0x45 && b[10] === 0x42 && b[11] === 0x50 // WEBP
  )
    return "webp";
  return null;
}

/** 자리 id → 파일 이름에 쓸 수 있는 글자만 ("home.space" → "home-space") */
export function slotFileStem(id: string): string {
  const s = id.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  return s || "photo";
}

/** 서버가 만드는 저장 경로 — 사용자가 준 이름 · 경로는 쓰지 않는다. repoPath 는 저장소 기준, src 는 화면 주소 */
export function uploadPath(id: string, now: number, kind: ImageKind): { repoPath: string; src: string } {
  const name = `${slotFileStem(id)}-${now}.${kind}`;
  return { repoPath: `public/photos/uploads/${name}`, src: `/photos/uploads/${name}` };
}

/** 재시도 때 앞서 올린 파일을 다시 쓰려는 경로가 이 자리 것으로 서버가 만든 모양인지 */
export function isOwnUpload(id: string, src: string): boolean {
  const stem = slotFileStem(id).replace(/[-]/g, "\\-");
  return new RegExp(`^/photos/uploads/${stem}-\\d{10,}\\.(jpg|png|webp)$`).test(src);
}

function checkAlt(alt: string, hasPhoto: boolean): string | null {
  const a = alt.trim();
  if (hasPhoto && !a) return ALT_REQUIRED;
  if (a.length > MAX_ALT) return `사진 설명은 ${MAX_ALT}자 안으로 적어 주세요.`;
  return null;
}

/** photos.json 고치기 — 원본은 건드리지 않고 새 문서를 돌려준다 */
export function applyPhotoOp(doc: PhotosDoc, op: PhotoOp): { ok: true; doc: PhotosDoc } | { ok: false; message: string } {
  const next: PhotosDoc = structuredClone(doc);

  if (op.op === "slot" || op.op === "clear") {
    const slot = next.slots.find((s) => s.id === op.id);
    if (!slot) return { ok: false, message: "모르는 사진 자리입니다. 새로고침해 주세요." };
    if (op.op === "clear") {
      if (!slot.optional) return { ok: false, message: "이 자리는 사진을 뺄 수 없습니다. 다른 사진으로 바꿔 주세요." };
      slot.src = "";
      return { ok: true, doc: next };
    }
    const src = op.src ?? slot.src;
    if (!src && !slot.optional) return { ok: false, message: "사진을 골라 주세요." };
    const altError = checkAlt(op.alt, !!src);
    if (altError) return { ok: false, message: altError };
    slot.src = src;
    slot.alt = op.alt.trim();
    return { ok: true, doc: next };
  }

  const list = next.lists.find((l) => l.id === op.list);
  if (!list) return { ok: false, message: "모르는 사진 묶음입니다. 새로고침해 주세요." };

  if (op.op === "add") {
    if (!op.src) return { ok: false, message: "사진을 골라 주세요." };
    const altError = checkAlt(op.alt, true);
    if (altError) return { ok: false, message: altError };
    list.items.push({ src: op.src, alt: op.alt.trim() });
    return { ok: true, doc: next };
  }

  const i = op.index;
  if (!Number.isInteger(i) || i < 0 || i >= list.items.length) return { ok: false, message: "사진 순서가 바뀌었습니다. 새로고침해 주세요." };

  if (op.op === "item") {
    const src = op.src ?? list.items[i].src;
    const altError = checkAlt(op.alt, true);
    if (altError) return { ok: false, message: altError };
    list.items[i] = { src, alt: op.alt.trim() };
    return { ok: true, doc: next };
  }
  if (op.op === "remove") {
    if (list.items.length <= 1) return { ok: false, message: "넘겨 보기에는 사진이 한 장 이상 있어야 합니다." };
    list.items.splice(i, 1);
    return { ok: true, doc: next };
  }
  // move
  const j = i + op.dir;
  if (j < 0 || j >= list.items.length) return { ok: true, doc: next };
  [list.items[i], list.items[j]] = [list.items[j], list.items[i]];
  return { ok: true, doc: next };
}
