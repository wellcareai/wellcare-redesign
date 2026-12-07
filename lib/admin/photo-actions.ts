"use server";

import { isAdmin } from "./auth";
import { PHOTOS_DOC, readDoc, writeDoc, writeNewFile } from "./docs";
import {
  MAX_UPLOAD_BYTES,
  applyPhotoOp,
  isOwnUpload,
  sniffImage,
  uploadPath,
  type PhotoOp,
  type PhotosDoc,
} from "./photo-logic";

/*
 * 사진 바꾸기 서버 액션 — 2026-12-04 작업 F. 로그인은 부를 때마다 확인한다.
 * 순서: (새 사진이 있으면) 이미지 파일 커밋 → photos.json 커밋. 두 번째가 실패하면 올린 파일 경로를 돌려줘
 * 다시 저장할 때 같은 파일을 쓰게 한다(같은 사진을 두 번 올리지 않음). 이전 사진 파일은 지우지 않는다.
 * 동시 수정은 화면이 받은 photos.json sha 와 지금 sha 를 비교해 막는다(깃허브 모드).
 */

export type PhotoResult =
  | { ok: true; message: string; doc: PhotosDoc; sha?: string }
  | { ok: false; message: string; field?: "alt" | "file"; uploaded?: string; conflict?: boolean };

const CONFLICT = "다른 곳에서 사진 정보가 바뀌었습니다. 새로고침한 뒤 다시 해 주세요. (지금 고른 사진은 저장되지 않았습니다)";

function str(form: FormData, k: string): string {
  const v = form.get(k);
  return typeof v === "string" ? v : "";
}

function toOp(form: FormData, src: string | undefined): PhotoOp | null {
  const op = str(form, "op");
  const id = str(form, "id");
  const alt = str(form, "alt");
  const index = Number(str(form, "index"));
  if (op === "slot") return { op, id, alt, src };
  if (op === "clear") return { op, id };
  if (op === "item") return { op, list: id, index, alt, src };
  if (op === "add") return src ? { op, list: id, alt, src } : null;
  if (op === "remove") return { op, list: id, index };
  if (op === "move") return { op, list: id, index, dir: str(form, "dir") === "-1" ? -1 : 1 };
  return null;
}

export async function savePhoto(form: FormData): Promise<PhotoResult> {
  if (!(await isAdmin())) return { ok: false, message: "로그인이 풀렸습니다. 다시 로그인해 주세요." };

  const id = str(form, "id");
  const clientSha = str(form, "sha") || undefined;

  // 지금 원본 — 화면이 본 것과 다르면(깃허브 모드) 멈춘다
  const loaded = await readDoc(PHOTOS_DOC);
  if (loaded.sha && clientSha && loaded.sha !== clientSha) return { ok: false, message: CONFLICT, conflict: true };
  const current = JSON.parse(loaded.text) as PhotosDoc;

  // 새 사진: 앞서 올렸다가 정보 저장만 실패한 파일을 다시 쓰거나, 받은 파일을 검사해 올린다
  let src: string | undefined;
  let uploadedNow: string | undefined;
  const reuse = str(form, "reuse");
  const file = form.get("file");
  if (reuse) {
    if (!isOwnUpload(id, reuse)) return { ok: false, message: "다시 저장할 사진 경로가 올바르지 않습니다. 사진을 다시 골라 주세요.", field: "file" };
    src = reuse;
  } else if (file instanceof Blob && file.size > 0) {
    if (file.size > MAX_UPLOAD_BYTES) return { ok: false, message: "사진이 너무 큽니다(4MB 넘음). 더 작은 사진을 골라 주세요.", field: "file" };
    const bytes = new Uint8Array(await file.arrayBuffer());
    const kind = sniffImage(bytes);
    if (!kind) return { ok: false, message: "jpg · png · webp 사진만 올릴 수 있습니다.", field: "file" };
    // 올리기 전에 문서 규칙(설명 필수 등)부터 확인 — 실패할 저장 때문에 파일만 남지 않게
    const dry = toOp(form, "/photos/uploads/check.jpg");
    if (!dry) return { ok: false, message: "모르는 요청입니다." };
    const check = applyPhotoOp(current, dry);
    if (!check.ok) return { ok: false, message: check.message, field: "alt" };

    const p = uploadPath(id, Date.now(), kind);
    try {
      await writeNewFile(p.repoPath, bytes, `admin: 사진 올림 — ${id}`);
    } catch (e) {
      return { ok: false, message: e instanceof Error ? e.message : "사진 파일을 올리지 못했습니다.", field: "file" };
    }
    src = p.src;
    uploadedNow = p.src;
  }

  const op = toOp(form, src);
  if (!op) return { ok: false, message: "모르는 요청입니다." };
  const applied = applyPhotoOp(current, op);
  if (!applied.ok) return { ok: false, message: applied.message, field: "alt", uploaded: uploadedNow };

  try {
    const r = await writeDoc(PHOTOS_DOC, JSON.stringify(applied.doc, null, 2) + "\n", `admin: 사진 자리 수정 — ${id}`, loaded.sha);
    return {
      ok: true,
      doc: applied.doc,
      sha: r.sha,
      message: r.mode === "github" ? "저장했습니다. 1~2분 뒤 사이트에 반영됩니다." : "로컬에 저장했습니다(개발 모드).",
    };
  } catch (e) {
    const reason = e instanceof Error ? e.message : "사진 정보를 저장하지 못했습니다.";
    const conflict = /409|먼저 저장/.test(reason);
    return {
      ok: false,
      conflict,
      uploaded: uploadedNow,
      message: uploadedNow
        ? `사진 파일은 올라갔지만 사진 정보 저장에 실패했습니다. 올린 파일(${uploadedNow})은 아직 쓰이지 않은 채 남아 있습니다. [다시 저장]을 누르면 같은 파일로 다시 시도합니다. (${reason})`
        : reason,
    };
  }
}
