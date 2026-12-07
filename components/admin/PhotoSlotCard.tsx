"use client";

import { useId, useRef, useState, type ReactNode } from "react";
import type { PhotoResult } from "@/lib/admin/photo-actions";
import { ALT_REQUIRED, MAX_ALT } from "@/lib/admin/photo-logic";
import { prepareImage } from "@/lib/admin/prepare-image";

/*
 * 사진 자리 카드 — 관리자 '사진 바꾸기'(2026-12-04 작업 F). 디자인보드에 상태 견본이 있다.
 * 지금 사진 미리보기 → [사진 바꾸기]로 고르면 브라우저가 줄인 사진을 바로 미리 보여 준다(저장 전에는 사이트가 안 바뀐다)
 * → 설명 글(alt) → [저장]. 처리 중엔 버튼을 잠그고, 실패해도 고른 사진 · 입력은 그대로 둔다.
 * onSave 가 없으면(디자인보드 견본) 저장하지 않는다.
 */

export type SaveArgs = { file?: Blob; alt: string; reuse?: string };
export type Demo = "default" | "preview" | "saving" | "error" | "empty";

type Props = {
  title: string;
  page?: string;
  src: string;
  alt: string;
  /** 비워 둘 수 있는 자리 — [사진 빼기] */
  optional?: boolean;
  /** 넘겨 보기에 새로 더하는 카드 */
  adding?: boolean;
  /** 다른 카드가 저장 중이면 잠근다 */
  locked?: boolean;
  onSave?: (args: SaveArgs) => Promise<PhotoResult>;
  onClear?: () => Promise<PhotoResult>;
  /** 넘겨 보기 칸의 위 · 아래 · 빼기 버튼 */
  tools?: ReactNode;
  demo?: Demo;
};

const ERROR_COLOR = "text-[#9c3a30]";

export default function PhotoSlotCard({ title, page, src, alt, optional, adding, locked, onSave, onClear, tools, demo }: Props) {
  const uid = useId();
  const fileRef = useRef<HTMLInputElement>(null);
  const altRef = useRef<HTMLTextAreaElement>(null);
  const [altText, setAltText] = useState(alt);
  const [picked, setPicked] = useState<{ blob: Blob; url: string; size: number } | null>(
    demo === "preview" || demo === "error" ? { blob: new Blob(), url: src, size: 812_000 } : null,
  );
  const [status, setStatus] = useState<"idle" | "processing" | "saving">(demo === "saving" ? "saving" : "idle");
  const [error, setError] = useState<{ message: string; field?: "alt" | "file" } | null>(
    demo === "error" ? { message: "사진 파일을 깃허브에 올리지 못했습니다 (502). 잠시 뒤 다시 저장해 주세요.", field: "file" } : null,
  );
  const [notice, setNotice] = useState("");
  const [reuse, setReuse] = useState<string | undefined>();

  const busy = status !== "idle" || !!locked;
  const shownSrc = picked?.url ?? (demo === "empty" ? "" : src);
  const hasPhoto = !!shownSrc;
  const dirty = !!picked || !!reuse || altText.trim() !== alt.trim();
  const altId = `${uid}-alt`;
  const altErrId = `${uid}-alt-error`;

  async function choose(file: File | undefined) {
    if (!file) return;
    setError(null);
    setNotice("");
    setStatus("processing");
    const r = await prepareImage(file);
    setStatus("idle");
    if (fileRef.current) fileRef.current.value = "";
    if (!r.ok) {
      setError({ message: r.message, field: "file" });
      return;
    }
    if (picked) URL.revokeObjectURL(picked.url);
    setPicked({ blob: r.blob, url: r.url, size: r.blob.size });
    setReuse(undefined);
  }

  async function save() {
    if (!onSave) return;
    setNotice("");
    if (hasPhoto && !altText.trim()) {
      setError({ message: ALT_REQUIRED, field: "alt" });
      altRef.current?.focus();
      return;
    }
    setError(null);
    setStatus("saving");
    const r = await onSave({ file: reuse ? undefined : picked?.blob, alt: altText, reuse });
    setStatus("idle");
    if (r.ok) {
      if (picked) URL.revokeObjectURL(picked.url);
      setPicked(null);
      setReuse(undefined);
      setNotice(r.message);
      return;
    }
    setError({ message: r.message, field: r.field });
    if (r.uploaded) setReuse(r.uploaded);
    if (r.field === "alt") altRef.current?.focus();
  }

  async function clear() {
    if (!onClear) return;
    setError(null);
    setNotice("");
    setStatus("saving");
    const r = await onClear();
    setStatus("idle");
    if (r.ok) setNotice(r.message);
    else setError({ message: r.message, field: r.field });
  }

  function cancel() {
    if (picked) URL.revokeObjectURL(picked.url);
    setPicked(null);
    setReuse(undefined);
    setAltText(alt);
    setError(null);
  }

  return (
    <article className="flex flex-col gap-4 rounded-card border border-line bg-white p-4 md:p-5" aria-busy={status !== "idle"}>
      <header className="flex items-start justify-between gap-3">
        <div className="flex flex-col gap-0.5">
          <h3 className="text-body font-semibold text-primary">{title}</h3>
          {page && <p className="text-caption text-tertiary">{page}</p>}
        </div>
        {tools}
      </header>

      {/* 미리보기 — 고른 사진은 '저장 전' 표시 */}
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-media bg-panel">
        {hasPhoto ? (
          // 관리자 미리보기 — 방금 고른 사진(blob 주소)도 보여야 해서 next/image 대신 img
          // eslint-disable-next-line @next/next/no-img-element
          <img src={shownSrc} alt="" className="absolute inset-0 h-full w-full object-cover" />
        ) : (
          <p className="absolute inset-0 flex items-center justify-center px-4 text-center text-small font-semibold text-on-panel">사진 없음 · 단색 면으로 보임</p>
        )}
        {picked && <span className="absolute left-2 top-2 rounded-pill bg-white/90 px-2.5 py-1 text-label font-semibold text-primary">저장 전 미리보기</span>}
        {status !== "idle" && (
          <span className="absolute inset-0 flex items-center justify-center bg-white/70 text-small font-semibold text-primary">
            {status === "processing" ? "사진 줄이는 중…" : "올리는 중…"}
          </span>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <label
          className={`btn ${busy || !onSave ? "pointer-events-none opacity-60" : "cursor-pointer"} has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ink`}
        >
          <input
            ref={fileRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            className="sr-only"
            disabled={busy || !onSave}
            onChange={(e) => choose(e.target.files?.[0])}
            aria-describedby={error?.field === "file" ? `${uid}-file-error` : undefined}
          />
          {hasPhoto ? "사진 바꾸기" : "사진 넣기"}
        </label>
        {optional && !adding && src && !picked && (
          <button type="button" className="btn" disabled={busy || !onClear} onClick={clear}>
            사진 빼기
          </button>
        )}
        {picked && (
          <span className="text-caption text-secondary">{(picked.size / 1024 / 1024).toFixed(1)}MB로 줄여 올립니다</span>
        )}
      </div>
      {error?.field === "file" && (
        <p id={`${uid}-file-error`} role="alert" className={`text-small ${ERROR_COLOR}`}>
          {error.message}
        </p>
      )}

      {(hasPhoto || adding) && (
        <div className="flex flex-col gap-1.5">
          <label htmlFor={altId} className="text-small font-semibold text-primary">
            사진 설명 (화면을 못 보는 분과 검색에 쓰입니다)
          </label>
          <textarea
            ref={altRef}
            id={altId}
            rows={2}
            maxLength={MAX_ALT}
            value={altText}
            disabled={busy || !onSave}
            onChange={(e) => setAltText(e.target.value)}
            aria-invalid={error?.field === "alt"}
            aria-describedby={error?.field === "alt" ? altErrId : undefined}
            className={`w-full rounded-sm border bg-white px-3 py-2 text-body text-primary outline-none focus-visible:border-brand focus-visible:ring-2 focus-visible:ring-brand/30 ${
              error?.field === "alt" ? "border-[#b4453a]" : "border-line"
            }`}
          />
          {error?.field === "alt" && (
            <p id={altErrId} className={`text-small ${ERROR_COLOR}`}>
              {error.message}
            </p>
          )}
        </div>
      )}

      {error && !error.field && (
        <p role="alert" className={`text-small ${ERROR_COLOR}`}>
          {error.message}
        </p>
      )}
      {notice && (
        <p role="status" className="text-small text-accent">
          {notice}
        </p>
      )}

      {(dirty || demo === "saving") && (hasPhoto || adding) && (
        <div className="flex flex-wrap gap-2">
          <button type="button" className="btn btn-brand" disabled={busy || !onSave || (adding && !picked && !reuse)} onClick={save}>
            {status === "saving" ? "올리는 중…" : reuse ? "다시 저장" : "저장"}
          </button>
          <button type="button" className="btn" disabled={busy} onClick={cancel}>
            되돌리기
          </button>
        </div>
      )}
    </article>
  );
}
