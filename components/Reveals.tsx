"use client";

import { type ReactNode, useEffect, useRef } from "react";

/**
 * 구간 글 떠오름 — 2026-12-07 헬로웰 톤(레퍼런스 .reveal: 24px 아래 · 투명 → 제자리, 0.9s). 값은 globals.css "구간 글 떠오름" 절.
 * `app/template.tsx` 가 경로마다 이 감싸개를 다시 마운트하므로, 쪽을 열 때마다 자기 아래의 `.reveal` 만 한 번 훑는다
 * (쪽 이동 중 앞 쪽 트리가 잠깐 남아 있어도 건드리지 않는다).
 * - 처음 그릴 때 화면 아래(화면 높이의 90% 밖)에 있는 것에만 숨김 준비(data-armed)를 건다. 이미 보이던 글은 건드리지 않는다(깜빡임 없음).
 * - 화면 아래 10% 를 뺀 영역에 들어오면 data-inview 로 넘기고 더는 보지 않는다(한 번만).
 * - 키보드 초점이 숨은 글 안으로 들어오면 바로 보이게 한다(초점이 화면 맨 아래 띠에 멈춰도 숨은 채 남지 않게). CSS :focus-within 도 같이 막는다.
 * - 자바스크립트가 없거나 늦어도 글은 처음부터 보인다(숨김은 data-armed 가 있을 때만). 움직임 줄이기에서는 아무것도 걸지 않는다.
 */
export default function Reveals({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root || !("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const show = (el: Element) => {
      el.setAttribute("data-inview", "");
      io.unobserve(el);
    };
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) show(e.target);
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    const limit = window.innerHeight * 0.9;
    const armed: HTMLElement[] = [];
    for (const el of root.querySelectorAll<HTMLElement>(".reveal:not([data-armed])")) {
      if (el.getBoundingClientRect().top < limit) continue;
      el.setAttribute("data-armed", "");
      armed.push(el);
      io.observe(el);
    }
    const onFocus = (e: FocusEvent) => {
      const el = (e.target as Element | null)?.closest(".reveal[data-armed]:not([data-inview])");
      if (el) show(el);
    };
    root.addEventListener("focusin", onFocus);
    // 정리할 때 아직 안 나온 글의 숨김 준비를 풀어, 다시 훑을 때 처음부터 건다(안 그러면 숨은 채 남는다).
    return () => {
      io.disconnect();
      root.removeEventListener("focusin", onFocus);
      for (const el of armed) if (!el.hasAttribute("data-inview")) el.removeAttribute("data-armed");
    };
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
