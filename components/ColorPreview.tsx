"use client";

import { usePathname } from "next/navigation";
import { useState, useSyncExternalStore } from "react";
import { DEFAULT_THEME, THEMES, THEME_STORAGE_KEY, type ThemeKey } from "@/lib/theme";

/*
 * 색 시안 전환 — 확인용 (2026-12-04). 병원이 색을 고르면 이 부품과 THEME_INIT_SCRIPT 를 빼고 고른 값을 @theme 에 넣는다.
 */

const EVENT = "wc-theme";

function subscribe(onChange: () => void) {
  window.addEventListener(EVENT, onChange);
  return () => window.removeEventListener(EVENT, onChange);
}
const getTheme = () => (document.documentElement.getAttribute("data-theme") as ThemeKey | null) ?? DEFAULT_THEME;
const getServerTheme = () => DEFAULT_THEME;

function apply(key: ThemeKey) {
  document.documentElement.setAttribute("data-theme", key);
  try {
    localStorage.setItem(THEME_STORAGE_KEY, key);
  } catch {}
  window.dispatchEvent(new Event(EVENT));
}

/*
 * 2026-12-04 작업 D: 모바일(768px 미만)은 머리말 바로 아래 오른쪽에 '색' 버튼 하나로 접어 두고 누르면 세 개가 펼쳐진다.
 * 2026-12-05 G1: PC(768 이상)는 왼쪽 아래 작은 알약 — 머리말 아래 오른쪽에서 본문 오른쪽 끝을 가렸다.
 * 2026-12-05 G2 확인: 펼친 묶음(약 250px)이 1440 에서도 본문 왼쪽 선(120)을 덮어 PC 도 '색 시안' 버튼 하나로 접고 누르면 펼친다.
 */
export default function ColorPreview() {
  const pathname = usePathname();
  const current = useSyncExternalStore(subscribe, getTheme, getServerTheme);
  const [open, setOpen] = useState(false);
  if (pathname.startsWith("/admin")) return null;

  return (
    // color-preview: 이 버튼이 떠 있는 동안 globals.css 가 바닥글 아래 여백을 버튼 높이만큼 늘린다(PC 에서 COPYRIGHT 줄을 가리지 않게)
    <div className="color-preview fixed right-3 top-[calc(var(--header-h)+8px)] z-30 flex items-center gap-1.5 md:bottom-4 md:left-4 md:right-auto md:top-auto">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="color-preview-group"
        onClick={() => setOpen((v) => !v)}
        className={`min-h-9 rounded-pill border border-line bg-white px-3 text-caption font-semibold text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${open ? "hidden" : ""}`}
      >
        <span className="md:hidden">색</span>
        <span className="hidden md:inline">색 시안</span>
      </button>
      <ThemeSwitch
        id="color-preview-group"
        current={current}
        onPick={(k) => {
          apply(k);
          setOpen(false);
        }}
        className={open ? "flex" : "hidden"}
      />
    </div>
  );
}

/** 버튼 묶음 — 디자인보드도 같은 것을 쓴다 */
export function ThemeSwitch({ current, onPick, className = "flex", id }: { current: ThemeKey; onPick?: (k: ThemeKey) => void; className?: string; id?: string }) {
  return (
    <div id={id} role="group" aria-label="색 시안" className={`items-center gap-1 rounded-pill border border-line bg-white p-1 pl-3 text-caption text-primary ${className}`}>
      <span className="mr-1 text-secondary">색 시안</span>
      {THEMES.map((t) => {
        const on = t.key === current;
        return (
          <button
            key={t.key}
            type="button"
            aria-pressed={on}
            onClick={() => onPick?.(t.key)}
            className={`min-h-9 rounded-pill px-3 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${
              on ? "bg-brand text-ondark" : "hover:bg-tint"
            }`}
          >
            {t.label}
          </button>
        );
      })}
    </div>
  );
}
