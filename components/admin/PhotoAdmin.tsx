"use client";

import { useState } from "react";
import { savePhoto, type PhotoResult } from "@/lib/admin/photo-actions";
import type { PhotosDoc } from "@/lib/admin/photo-logic";
import PhotoSlotCard, { type SaveArgs } from "./PhotoSlotCard";

/*
 * 관리자 '사진 바꾸기' 화면 — 2026-12-04 작업 F. 쪽별로 묶어 자리마다 카드 하나.
 * photos.json 의 sha 를 들고 있다가 저장할 때 보낸다(다른 곳에서 바뀌었으면 서버가 막는다).
 * 한 번에 하나만 저장한다 — 저장 중에는 다른 카드를 잠근다.
 */

type Fields = Record<string, string | number | Blob | undefined>;

export default function PhotoAdmin({ initialDoc, initialSha }: { initialDoc: PhotosDoc; initialSha?: string }) {
  const [doc, setDoc] = useState(initialDoc);
  const [sha, setSha] = useState(initialSha);
  const [busy, setBusy] = useState(false);

  async function send(fields: Fields): Promise<PhotoResult> {
    const form = new FormData();
    for (const [k, v] of Object.entries(fields)) {
      if (v === undefined) continue;
      form.append(k, v instanceof Blob ? v : String(v));
    }
    if (sha) form.append("sha", sha);
    setBusy(true);
    try {
      const r = await savePhoto(form);
      if (r.ok) {
        window.dispatchEvent(new Event("admin:saved"));
        setDoc(r.doc);
        if (r.sha) setSha(r.sha);
      }
      return r;
    } catch {
      return { ok: false, message: "서버에 닿지 못했습니다. 인터넷 연결을 확인하고 다시 저장해 주세요. 고른 사진은 그대로 있습니다." };
    } finally {
      setBusy(false);
    }
  }

  const saveArgs = (a: SaveArgs) => ({ alt: a.alt, file: a.file, reuse: a.reuse });

  const groups = [...new Set([...doc.slots.map((s) => s.group), ...doc.lists.map((l) => l.group)])];

  return (
    <div className="flex flex-col gap-12">
      {groups.map((g) => (
        <section key={g} aria-labelledby={`photos-${g}`} className="flex flex-col gap-5">
          <h2 id={`photos-${g}`} className="text-[20px] font-bold text-primary">
            {g}
          </h2>
          <ul className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {doc.slots
              .filter((s) => s.group === g)
              .map((s) => (
                <li key={s.id}>
                  <PhotoSlotCard
                    title={s.title}
                    page={s.page}
                    src={s.src}
                    alt={s.alt}
                    optional={s.optional}
                    locked={busy}
                    onSave={(a) => send({ op: "slot", id: s.id, ...saveArgs(a) })}
                    onClear={() => send({ op: "clear", id: s.id })}
                  />
                </li>
              ))}
          </ul>

          {doc.lists
            .filter((l) => l.group === g)
            .map((l) => (
              <div key={l.id} className="flex flex-col gap-3">
                <h3 className="text-lead text-primary">
                  {l.title} <span className="text-small font-normal text-tertiary">{l.items.length}장 · 순서대로 보입니다</span>
                </h3>
                <ol className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                  {l.items.map((it, i) => (
                    <li key={`${i}-${it.src}`}>
                      <PhotoSlotCard
                        title={`${i + 1}번째 사진`}
                        src={it.src}
                        alt={it.alt}
                        locked={busy}
                        onSave={(a) => send({ op: "item", id: l.id, index: i, ...saveArgs(a) })}
                        tools={
                          <span className="flex shrink-0 gap-1">
                            <ToolButton label={`${i + 1}번째 사진을 앞으로`} disabled={busy || i === 0} onClick={() => send({ op: "move", id: l.id, index: i, dir: -1 })}>
                              ↑
                            </ToolButton>
                            <ToolButton label={`${i + 1}번째 사진을 뒤로`} disabled={busy || i === l.items.length - 1} onClick={() => send({ op: "move", id: l.id, index: i, dir: 1 })}>
                              ↓
                            </ToolButton>
                            <ToolButton
                              label={`${i + 1}번째 사진 빼기`}
                              disabled={busy || l.items.length <= 1}
                              onClick={() => {
                                if (window.confirm("이 사진을 넘겨 보기에서 뺄까요? 올린 파일은 지워지지 않습니다.")) send({ op: "remove", id: l.id, index: i });
                              }}
                            >
                              빼기
                            </ToolButton>
                          </span>
                        }
                      />
                    </li>
                  ))}
                  <li>
                    <PhotoSlotCard
                      key={`add-${l.items.length}`}
                      title="사진 더하기"
                      src=""
                      alt=""
                      adding
                      locked={busy}
                      onSave={(a) => send({ op: "add", id: l.id, ...saveArgs(a) })}
                    />
                  </li>
                </ol>
              </div>
            ))}
        </section>
      ))}
    </div>
  );
}

function ToolButton({ label, disabled, onClick, children }: { label: string; disabled: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className="min-h-9 min-w-9 rounded-sm border border-line px-2 text-small text-secondary hover:border-brand hover:text-accent disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
    >
      {children}
    </button>
  );
}
