"use client";

import { useEffect, useRef, useSyncExternalStore, type ReactNode } from "react";

const AUTO_DELAY = 5000;
const BTN_TOP = { top: "calc(var(--rail-h, calc(var(--card-w) * 0.75)) / 2)" } as const;
const MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeMotion(onChange: () => void) {
  const media = window.matchMedia(MOTION_QUERY);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}
const getReducedMotion = () => window.matchMedia(MOTION_QUERY).matches;
const getServerReducedMotion = () => false;

function moveRail(el: HTMLUListElement, dir: 1 | -1, wrap = false) {
  const card = el.querySelector("li");
  const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
  const step = card ? card.getBoundingClientRect().width + gap : el.clientWidth * 0.8;
  const max = el.scrollWidth - el.clientWidth;
  if (max <= 1) return;
  const left = wrap && el.scrollLeft >= max - 2 ? 0 : Math.max(0, Math.min(max, el.scrollLeft + dir * step));
  el.scrollTo({ left, behavior: getReducedMotion() ? "auto" : "smooth" });
}

/**
 * 카드 한 줄 가로 넘김 — 2026-11-28 대표 요청 (진료 카드를 한 줄로, 옆으로 슬라이드).
 * 카드는 서버 DOM에 유지한다. 화면에 보이는 줄만 5초마다 넘기며 읽거나 조작할 때는 멈춘다.
 * 손가락·트랙패드로 밀어도 넘어가고, 카드마다 멈춘다(scroll-snap).
 */
export default function CardRail({ label, children, className = "" }: { label: string; children: ReactNode; className?: string }) {
  const root = useRef<HTMLDivElement>(null);
  const ref = useRef<HTMLUListElement>(null);
  const lastMove = useRef(0);
  const dragging = useRef(false);
  const reducedMotion = useSyncExternalStore(subscribeMotion, getReducedMotion, getServerReducedMotion);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (reducedMotion) return;
    lastMove.current = Date.now();
    const resetClock = () => { lastMove.current = Date.now(); };
    document.addEventListener("visibilitychange", resetClock);
    const timer = window.setInterval(() => {
      const container = root.current;
      if (!container) return;
      const rect = container.getBoundingClientRect();
      const focusInside = container.contains(document.activeElement);
      const hovering = window.matchMedia("(hover: hover)").matches && container.matches(":hover");
      if (document.hidden || el.getClientRects().length === 0 || rect.bottom <= 0 || rect.top >= window.innerHeight || hovering || focusInside || dragging.current) {
        resetClock();
        return;
      }
      if (Date.now() - lastMove.current < AUTO_DELAY) return;
      moveRail(el, 1, true);
      resetClock();
    }, 1000);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", resetClock);
    };
  }, [reducedMotion]);

  const move = (dir: 1 | -1) => {
    lastMove.current = Date.now();
    if (ref.current) moveRail(ref.current, dir);
  };
  const stopDragging = () => { dragging.current = false; lastMove.current = Date.now(); };

  /* 줄 높이의 가운데 — 부르는 쪽이 --rail-h 를 주면 그 절반, 없으면 4:3 카드(카드 폭 × 3/4)의 절반 */
  const btn =
    "absolute z-10 hidden size-12 -translate-y-1/2 items-center justify-center rounded-pill border border-line bg-white text-primary transition-colors hover:bg-tint focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink md:flex";

  return (
    /* 카드 폭: PC 372 — 1200 컨테이너에 세 장 + 다음 장 일부 (2026-12-05 G1). 줄은 컨테이너 좌우 여백(--container-pad)까지 넘친다 */
    <div ref={root} className={`relative w-full [--card-w:300px] lg:[--card-w:372px] ${className}`}>
      <ul
        ref={ref}
        aria-label={label}
        onPointerDown={() => { dragging.current = true; lastMove.current = Date.now(); }}
        onPointerUp={stopDragging}
        onPointerCancel={stopDragging}
        onPointerLeave={stopDragging}
        onWheel={() => { lastMove.current = Date.now(); }}
        onKeyDown={() => { lastMove.current = Date.now(); }}
        className="no-scrollbar -mx-[var(--container-pad)] flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-px-[var(--container-pad)] px-[var(--container-pad)] pb-2"
      >
        {children}
      </ul>
      {/* 이전·다음 — 카드 줄 바로 좌우, 사진 높이 가운데 (2026-11-28 대표 요청). 모바일은 손가락으로 민다 */}
      <button type="button" onClick={() => move(-1)} aria-label="이전 카드" className={`${btn} left-2 lg:left-3`} style={BTN_TOP}>
        <svg width="18" height="18" viewBox="0 0 14 14" fill="none" aria-hidden>
          <path d="M12.25 7H2.1875M5.6875 3.5L2.1875 7L5.6875 10.5" stroke="currentColor" strokeWidth="1.2" />
        </svg>
      </button>
      <button type="button" onClick={() => move(1)} aria-label="다음 카드" className={`${btn} right-2 lg:right-3`} style={BTN_TOP}>
        <svg width="18" height="18" viewBox="0 0 14 14" fill="none" aria-hidden>
          <path d="M1.75 7H11.8125M8.3125 10.5L11.8125 7L8.3125 3.5" stroke="currentColor" strokeWidth="1.2" />
        </svg>
      </button>
    </div>
  );
}
