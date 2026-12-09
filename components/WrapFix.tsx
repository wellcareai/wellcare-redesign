"use client";

import { useEffect } from "react";

/**
 * 줄바꿈 다듬기 — 2026-12-09 병원 회의 "한 단어만 다음 줄로 떨어지는 곳을 없애야".
 * CSS `text-wrap: pretty` 는 두세 줄짜리 글의 마지막 줄 한 단어를 못 잡는다(크롬 실측). 그래서 쪽을 연 뒤 글 덩어리를 훑어
 * 마지막 줄이 첫 줄 폭의 22%(최대 90px)보다 짧은 것에만 `data-wrap="balance"` 를 건다(globals.css → text-wrap: balance, 줄 길이를 고르게).
 * - 글자는 그대로이고 줄이 바뀌는 자리만 달라진다. 자바스크립트가 없으면 지금처럼 보인다(본문은 서버에서 그대로 나옴).
 * - PC 에서 줄마다 block 인 원고 줄(LineBlock 의 span)은 줄 하나씩 따로 본다.
 * - 글꼴이 다 온 뒤 · 창 폭이 바뀐 뒤 · 접힌 칸(details)을 연 뒤 다시 훑는다. /admin 은 건드리지 않는다.
 */
const BLOCKS = "p, li, dd, dt, summary, h3, h4, blockquote, figcaption";
const INNER = "p, li, dd, dt, ul, ol, dl, div, table, h3, h4, blockquote, details, section";

function lastLineShort(el: HTMLElement): boolean {
  const range = document.createRange();
  range.selectNodeContents(el);
  const rects = [...range.getClientRects()].filter((r) => r.width > 1);
  if (rects.length < 2) return false;
  const rows = new Map<number, number>();
  for (const r of rects) {
    const k = Math.round(r.top / 4);
    rows.set(k, (rows.get(k) ?? 0) + r.width);
  }
  if (rows.size < 2) return false;
  const keys = [...rows.keys()].sort((a, b) => a - b);
  const first = rows.get(keys[0]) ?? 0;
  const last = rows.get(keys[keys.length - 1]) ?? 0;
  return last < Math.min(90, first * 0.22);
}

function scan() {
  const main = document.querySelector("main");
  if (!main) return;
  const targets: HTMLElement[] = [];
  for (const el of main.querySelectorAll<HTMLElement>(BLOCKS)) {
    if (!el.offsetParent || el.querySelector(INNER)) continue;
    const lines = [...el.children].filter((c): c is HTMLElement => c instanceof HTMLElement && c.tagName === "SPAN" && getComputedStyle(c).display === "block");
    if (lines.length) targets.push(...lines);
    else targets.push(el);
  }
  // 먼저 다 풀고(폭이 바뀌었을 수 있다) 다시 잰다 — 읽기와 쓰기를 나눠 레이아웃 계산을 줄인다
  for (const el of targets) el.removeAttribute("data-wrap");
  const short = targets.filter((el) => (el.textContent ?? "").trim().length >= 12 && lastLineShort(el));
  for (const el of short) el.setAttribute("data-wrap", "balance");
}

export default function WrapFix() {
  useEffect(() => {
    if (location.pathname.startsWith("/admin")) return;
    let t = 0;
    let w = window.innerWidth;
    const run = () => {
      window.clearTimeout(t);
      t = window.setTimeout(scan, 120);
    };
    const onResize = () => {
      if (window.innerWidth === w) return; // 모바일 주소창이 접히며 높이만 바뀌는 경우는 넘긴다
      w = window.innerWidth;
      run();
    };
    // 첫 훑기는 화면이 다 붙은(hydration) 뒤로 미룬다 — 먼저 속성을 걸면 React 가 서버 HTML 과 다르다고 경고한다
    const idle = window.requestIdleCallback ? window.requestIdleCallback(() => document.fonts?.ready.then(run) ?? run(), { timeout: 1500 }) : 0;
    if (!window.requestIdleCallback) t = window.setTimeout(scan, 600);
    window.addEventListener("resize", onResize);
    document.addEventListener("toggle", run, true);
    return () => {
      window.clearTimeout(t);
      if (idle) window.cancelIdleCallback(idle);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("toggle", run, true);
    };
  }, []);
  return null;
}
