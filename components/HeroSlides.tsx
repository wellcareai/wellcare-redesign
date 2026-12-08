"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { HeroSlide } from "@/lib/hero";
import { SPLASH_CLASS, SPLASH_LIFT_EVENT } from "@/lib/splash";

/**
 * 홈 첫 화면 공간 사진 — 2026-12-06. 병원 실사 여러 장을 조용히 넘겨 보여 준다.
 * 레퍼런스(헬로웰) 적용: 사진만 크게(사진 위 글 · 막 없음). 제목 · 링크는 부르는 쪽이 사진 아래 소개 블록으로 둔다.
 * 2026-12-06 대표 "사진 밑에 순서 나오는 게 너무 별로" → 사진 아래 공간 안내 줄(01 접수 ~ 04 라운지)을 없앴다. 다시 만들지 않는다.
 * 구조: .hero > .hero-stage(사진 칸, 크기는 className) 하나. 멈춤 버튼만 사진 오른쪽 아래 모서리에 작게(2026-12-07 옮김).
 * - 전환: 새 장이 오른쪽에서 왼쪽으로 열리는 가림막(clip-path, 1.4초). 확대 해제는 2026-12-07 없앴다(화질). 첫 장은 등장 연출(hero-curtain)만.
 * - 사진 품질 90(next.config images.qualities). 기본 75 는 큰 사진에서 압축 자국이 보였다.
 * - 넘김 시점은 보이지 않는 타이머 애니메이션(.hero-timer, 한 장 7초)이 끝날 때(animationend).
 *   멈추면 타이머가 멈추고, 다시 누르면 이어서 간다.
 * - WCAG 2.2.2: 5초 넘게 자동으로 움직이므로 멈춤 버튼은 꼭 둔다. 화면 밖이거나 탭이 숨으면 저절로 쉰다.
 * - 움직임 줄이기 설정: 자동 넘김 · 멈춤 버튼 · 가림막 없음(첫 장 고정).
 * - 첫 장만 먼저(priority) 받고, 나머지는 첫 장이 그려진 뒤에 붙인다.
 * - 홈 첫 진입 인트로(components/Splash.tsx)가 떠 있으면 그동안 타이머를 세우고, 인트로가 걷히기 시작할 때부터 7초를 센다.
 * 시간 · 곡선 토큰: globals.css "첫 화면" 절(--hero-slide, --hero-wipe, --ease-hero).
 */

export type { HeroSlide };

const SLIDE_MS = 7000;

export default function HeroSlides({
  slides,
  className = "",
}: {
  slides: HeroSlide[];
  /** 사진 칸 크기(높이) */
  className?: string;
}) {
  const root = useRef<HTMLElement>(null);
  const [index, setIndex] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);
  const [playing, setPlaying] = useState(true);
  const [reduced, setReduced] = useState(false);
  const [onScreen, setOnScreen] = useState(true);
  const [pageShown, setPageShown] = useState(true);
  const [rest, setRest] = useState(false);
  const [held, setHeld] = useState(false);
  const many = slides.length > 1;

  // 움직임 줄이기 — 처음 값과 바뀔 때 모두 반영
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const on = () => setReduced(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  // 화면 밖 · 탭 숨김이면 쉰다
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setOnScreen(e.isIntersecting), { threshold: 0.05 });
    io.observe(el);
    const vis = () => setPageShown(document.visibilityState === "visible");
    vis();
    document.addEventListener("visibilitychange", vis);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", vis);
    };
  }, []);

  // 첫 진입 인트로(Splash)가 떠 있는 동안은 첫 장 7초를 세지 않는다 — 걷히기 시작할 때부터 센다. 신호를 못 받아도 5초 뒤에는 푼다
  useEffect(() => {
    if (!document.documentElement.classList.contains(SPLASH_CLASS)) return;
    const hold = (v: boolean) => setHeld(v);
    hold(true);
    const release = () => hold(false);
    window.addEventListener(SPLASH_LIFT_EVENT, release);
    const t = window.setTimeout(release, 5000);
    return () => {
      window.removeEventListener(SPLASH_LIFT_EVENT, release);
      window.clearTimeout(t);
    };
  }, []);

  // 첫 장이 자리 잡은 뒤 나머지 사진을 붙인다
  useEffect(() => {
    if (!many) return;
    const t = window.setTimeout(() => setRest(true), 1200);
    return () => window.clearTimeout(t);
  }, [many]);

  const auto = many && !reduced;
  const running = auto && playing && onScreen && pageShown && !held;

  const next = () => {
    setRest(true);
    setPrev(index);
    setIndex((index + 1) % slides.length);
  };

  return (
    <section
      ref={root}
      className="hero"
      data-auto={auto ? "" : undefined}
      data-running={running ? "" : undefined}
      style={{ ["--hero-slide" as string]: `${SLIDE_MS}ms` }}
    >
      <div className={`hero-stage ${className}`}>
        <div className="hero-media">
          <div className="hero-media-in">
            {slides.map((s, i) => {
              if (i > 0 && !rest) return null;
              const state = i === index ? "active" : i === prev ? "prev" : "idle";
              return (
                <div
                  key={`${i}-${s.src}`}
                  className="hero-slide media-flat"
                  data-state={state}
                  data-wipe={state === "active" && prev !== null ? "" : undefined}
                  aria-hidden={i === index ? undefined : true}
                >
                  <Image
                    src={s.src}
                    alt={i === 0 ? s.alt : ""}
                    fill
                    priority={i === 0}
                    sizes="100vw"
                    quality={90}
                    className="hero-photo object-cover"
                    style={{ ["--pos" as string]: s.pos ?? "50% 50%", ["--pos-lg" as string]: s.posLg ?? s.pos ?? "50% 50%" }}
                  />
                </div>
              );
            })}
          </div>
        </div>

        {auto && (
          <>
            <span key={index} className="hero-timer" aria-hidden onAnimationEnd={next} />
            <button
              type="button"
              className="hero-toggle"
              aria-label={playing ? "공간 사진 넘기기 멈춤" : "공간 사진 넘기기 다시 재생"}
              onClick={() => setPlaying((p) => !p)}
            >
              {playing ? (
                <svg width="12" height="12" viewBox="0 0 14 14" aria-hidden>
                  <rect x="3" y="2" width="2.4" height="10" rx="0.6" fill="currentColor" />
                  <rect x="8.6" y="2" width="2.4" height="10" rx="0.6" fill="currentColor" />
                </svg>
              ) : (
                <svg width="12" height="12" viewBox="0 0 14 14" aria-hidden>
                  <path d="M4 2.4v9.2a.5.5 0 0 0 .76.43l7.4-4.6a.5.5 0 0 0 0-.85l-7.4-4.6A.5.5 0 0 0 4 2.4Z" fill="currentColor" />
                </svg>
              )}
            </button>
          </>
        )}
      </div>
    </section>
  );
}