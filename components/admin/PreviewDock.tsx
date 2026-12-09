"use client";

import { useEffect, useRef, useState } from "react";
import type { PreviewPage } from "@/lib/admin/preview";

/**
 * 관리 쪽 미리보기 — 2026-12-09 사용자 "미리보기에 올리면 오른쪽에 뜨게".
 * 화면 오른쪽 가장자리의 '미리보기' 손잡이에 마우스를 올리면(또는 눌러 고정하면) 그 문서가 보이는 사이트 쪽이 오른쪽 판에 뜬다.
 * - 사이트 쪽을 그대로 iframe 으로 띄운다: 모바일(390 폭) · PC(1280 폭을 줄여서). 쪽이 여럿이면 고른다.
 * - **저장된 내용만 보인다.** 원고는 빌드 때 읽히므로 저장 전 입력은 반영되지 않는다 — 저장 뒤 [새로고침].
 * - iframe 은 처음 열 때 붙인다(편집 화면을 열 때마다 사이트 쪽을 받지 않게).
 */

const PC_W = 1280;
const MOBILE_W = 390;

export default function PreviewDock({ pages, mode }: { pages: PreviewPage[]; mode: "github" | "local" }) {
  const [hover, setHover] = useState(false);
  const [pinned, setPinned] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [view, setView] = useState<"mobile" | "pc">("mobile");
  const [href, setHref] = useState(pages[0]?.href ?? "/");
  const [tick, setTick] = useState(0);
  const [boxH, setBoxH] = useState(700);
  const box = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<number | null>(null);
  const open = hover || pinned;

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setBoxH(el.clientHeight));
    ro.observe(el);
    return () => ro.disconnect();
  }, [mounted]);

  useEffect(() => {
    if (!pinned) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setPinned(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [pinned]);

  if (!pages.length) return null;

  const enter = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    setMounted(true);
    setHover(true);
  };
  const leave = () => {
    closeTimer.current = window.setTimeout(() => setHover(false), 180);
  };

  const panelW = view === "pc" ? 680 : MOBILE_W + 34;
  const scale = view === "pc" ? (panelW - 34) / PC_W : 1;
  const frameW = view === "pc" ? PC_W : MOBILE_W;
  const SEG = "min-h-[36px] rounded-[6px] px-3 text-[16px] font-semibold transition-colors";

  return (
    <div
      className="fixed right-0 top-0 z-40 hidden h-svh transition-transform duration-200 lg:flex"
      style={{ transform: open ? "none" : `translateX(${panelW}px)` }}
      onMouseEnter={enter}
      onMouseLeave={leave}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls="admin-preview"
        onClick={() => {
          setMounted(true);
          setPinned((p) => !p);
        }}
        onFocus={() => setMounted(true)}
        className={`mt-[30vh] flex h-fit flex-col items-center gap-2 self-start rounded-l-[10px] border border-r-0 px-2.5 py-4 text-[16px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${
          pinned ? "border-brand bg-brand text-white" : "border-line bg-white text-accent hover:bg-tint"
        }`}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" />
          <circle cx="12" cy="12" r="2.8" />
        </svg>
        <span className="[writing-mode:vertical-rl]">{pinned ? "미리보기 고정됨" : "미리보기"}</span>
      </button>

      <div id="admin-preview" inert={!open} className="flex h-full flex-col gap-3 border-l border-line bg-white p-4" style={{ width: panelW }}>
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex rounded-[8px] bg-[#eef0f3] p-0.5" role="group" aria-label="미리보기 화면 크기">
            {(["mobile", "pc"] as const).map((v) => (
              <button key={v} type="button" aria-pressed={view === v} onClick={() => setView(v)} className={`${SEG} ${view === v ? "bg-white text-primary" : "text-secondary hover:text-primary"}`}>
                {v === "mobile" ? "모바일" : "PC"}
              </button>
            ))}
          </div>
          {pages.length > 1 && (
            <select
              aria-label="미리 볼 쪽"
              value={href}
              onChange={(e) => setHref(e.target.value)}
              className="min-h-[40px] min-w-0 flex-1 rounded-[8px] border border-[#d5dae1] bg-white px-2 text-[16px] text-primary outline-none focus:border-accent"
            >
              {pages.map((p) => (
                <option key={p.href} value={p.href}>
                  {p.label}
                </option>
              ))}
            </select>
          )}
          <button type="button" onClick={() => setTick((t) => t + 1)} className="btn ml-auto">
            새로고침
          </button>
        </div>
        <p className="text-[16px] leading-[1.5] text-tertiary">
          저장된 내용이 보입니다. 저장 전 입력은 아직 반영되지 않습니다.{mode === "github" ? " 저장하고 1~2분 뒤 [새로고침]을 누르세요." : " 저장한 뒤 [새로고침]을 누르세요."}
        </p>
        <div ref={box} className="relative min-h-0 flex-1 overflow-hidden rounded-[10px] border border-line bg-[#f6f7f9]">
          {mounted && (
            <iframe
              key={`${href}-${tick}-${view}`}
              src={href}
              title={`미리보기: ${pages.find((p) => p.href === href)?.label ?? href}`}
              className="absolute left-0 top-0 origin-top-left border-0 bg-white"
              style={{ width: frameW, height: boxH / scale, transform: `scale(${scale})` }}
            />
          )}
        </div>
      </div>
    </div>
  );
}
