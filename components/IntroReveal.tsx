"use client";

import { type ReactNode, useEffect, useRef } from "react";

/**
 * 홈 소개 블록 감싸개 — 2026-12-06 "효과 넷" 3(소개 제목 등장, 한 번).
 * - 1024 미만: 블록이 첫 화면에 보이므로 CSS 만으로 열자마자 등장한다(이 부품은 아무것도 하지 않는다).
 * - 1024 이상: 블록이 첫 화면 아래에 있어, 화면에 들어올 때 한 번 등장시킨다.
 *   처음 그릴 때 블록이 화면 아래(화면 높이의 90% 밖)에 있을 때만 숨김 준비(data-armed)를 걸고, 25% 들어오면 data-inview 로 넘긴다.
 *   이미 보이는 상태였다면 아무것도 걸지 않는다 — 보이던 글이 사라졌다 다시 나오는 깜빡임을 만들지 않으려고.
 * - 자바스크립트가 없거나 늦어도 글은 처음부터 보인다(숨김은 data-armed 가 있을 때만). 움직임 줄이기에서는 CSS 가 전부 끈다.
 * 값은 globals.css "효과 넷" 절.
 */
export default function IntroReveal({ children, className = "", labelledBy }: { children: ReactNode; className?: string; labelledBy: string }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) return;
    if (!window.matchMedia("(min-width: 64rem)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.9) return;
    el.setAttribute("data-armed", "");
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        el.setAttribute("data-inview", "");
        io.disconnect();
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section ref={ref} aria-labelledby={labelledBy} className={`intro ${className}`}>
      {children}
    </section>
  );
}
