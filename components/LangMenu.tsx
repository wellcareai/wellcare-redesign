"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { LANGS, type Lang } from "@/lib/i18n";

/**
 * 언어 메뉴 — 2026-12-08 사용자 요청(레퍼런스: 머리말 오른쪽 'KO ⌃' 를 누르면 언어 목록이 내려오는 작은 판).
 * 버튼 = 지금 언어 짧은 표기 + 꺾쇠, 누르면 아래에 목록(한국어 · English · 简体中文 · 日本語). 바깥을 누르거나 Esc, 언어를 고르면 닫힌다.
 * 목록 글자는 각 언어 자기 표기라 항목마다 lang 을 건다. 그림자 없음(1px 테두리).
 */
export default function LangMenu({ current, label = "언어" }: { current: Lang; label?: string }) {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!box.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const now = LANGS.find((l) => l.code === current) ?? LANGS[0];

  return (
    <div ref={box} className="relative">
      <button
        type="button"
        aria-label={`${label}: ${now.label}`}
        aria-haspopup="true"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="flex h-11 items-center gap-1.5 rounded-sm px-2 text-[16px] font-bold tracking-[0.02em] text-accent transition-colors hover:bg-tint focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
      >
        <span lang={now.htmlLang}>{now.short}</span>
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden className={`transition-transform ${open ? "rotate-180" : ""}`}>
          <path d="M2.5 4.5L6 8L9.5 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      {open && (
        <ul className="absolute right-0 top-full z-20 mt-2 flex w-max min-w-[160px] flex-col rounded-card border border-line bg-white p-2">
          {LANGS.map((l) => (
            <li key={l.code}>
              <Link
                href={l.href}
                hrefLang={l.htmlLang}
                lang={l.htmlLang}
                aria-current={l.code === current ? "true" : undefined}
                onClick={() => setOpen(false)}
                className={`flex min-h-[44px] items-center rounded-sm px-3 py-2 text-[17px] leading-[1.4] transition-colors hover:bg-tint hover:text-accent focus-visible:bg-tint focus-visible:outline-none ${
                  l.code === current ? "font-bold text-accent" : "font-medium text-secondary"
                }`}
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
