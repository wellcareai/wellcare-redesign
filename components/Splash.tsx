"use client";

import { useEffect, useId, useRef, useState } from "react";
import { CLINIC } from "@/lib/clinic";
import { SPLASH_CLASS, SPLASH_LIFT_EVENT, SPLASH_RUN_CLASS, SPLASH_SKIP_CLASS, SPLASH_W_PATH } from "@/lib/splash";

/**
 * 홈 첫 진입 인트로 — 2026-12-06 대표 지시, 같은 날 로고 영상 v2(../logo-video/logo2.html, 어두운 바탕)와 같은 연출로 바꿨다.
 * 어두운 바탕 가운데 W 마크가 크게: 가는 네온 선이 먼저 그려지고 → 실제 로고 리본이 뒤따라 채워지고 → 둘레에 은은한 빛
 * → W 가 작아지며 위로, 아래에 '웰케어의원' · 로고의 'WellCare Clinic' 글자가 가운데에서 양옆으로 드러나고 → 전체가 위로 걷히며 첫 화면.
 * - 보이는 조건은 <head> 스크립트(lib/splash.ts)가 정한다: 홈 · 세션 첫 방문 · 움직임 줄이기 아님 → html.splash-on. 없으면 이 부품은 display:none.
 * - 연출은 전부 CSS(globals.css "첫 진입 인트로"). 이 부품이 하는 일은 건너뛰기(아무 곳 클릭 · Esc · Enter — 버튼은 12-06 대표 지시로 없앴다, 다시 넣지 않는다), 걷히기 시작을 HeroSlides 에 알리기, 끝나면 클래스 지우기.
 *   자바스크립트가 늦거나 죽어도 CSS 만으로 걷히고 사라진다(끝에 visibility hidden).
 * - 로고는 원본 그림 그대로(public/logo/wellcare-white.png, 944×160 — 어두운 바탕용 흰 글자판)를 잘라 쓴다: 마크 x 4~286, 글자 x 303~944 · y 48~112.
 *   리본 채움은 W 가운데 선 경로를 굵게(72) 그린 마스크로 가렸다 여는 것이고, 끝에는 마스크 없는 원본 마크로 겹쳐 바뀐다. 로고 파일은 고치지 않는다.
 * - 장식(네온 선 · 로고 · 이름)은 aria-hidden. 인트로는 약 3.7초(5초 미만)에 저절로 끝나 따로 멈춤 · 건너뛰기 버튼이 필요 없다. 본문(h1)은 그대로 읽힌다.
 * - demo: 디자인보드 견본(상자 안, 정지 끝 상태 + '다시 보기').
 */

const LOGO = "/logo/wellcare-white.png";

export default function Splash({ demo = false }: { demo?: boolean }) {
  const root = useRef<HTMLDivElement>(null);
  const [play, setPlay] = useState(0);
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const maskId = `splash-mask-${uid}`;
  const clipId = `splash-clip-${uid}`;

  useEffect(() => {
    if (demo) return;
    const el = root.current;
    const html = document.documentElement;
    if (!el || !html.classList.contains(SPLASH_CLASS)) return;

    let lifted = false;
    let done = false;
    const lift = () => {
      if (lifted) return;
      lifted = true;
      window.dispatchEvent(new Event(SPLASH_LIFT_EVENT));
    };
    const finish = () => {
      if (done) return;
      done = true;
      lift();
      html.classList.remove(SPLASH_CLASS);
    };
    const skip = () => {
      if (lifted) return;
      html.classList.add(SPLASH_SKIP_CLASS);
      lift();
    };
    const isLift = (e: AnimationEvent) => e.target === el && e.animationName.startsWith("splash-lift");
    const onStart = (e: AnimationEvent) => {
      if (isLift(e)) lift();
    };
    const onEnd = (e: AnimationEvent) => {
      if (isLift(e)) finish();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape" && e.key !== "Enter") return;
      e.preventDefault();
      skip();
    };
    el.addEventListener("animationstart", onStart);
    el.addEventListener("animationend", onEnd);
    el.addEventListener("click", skip);
    document.addEventListener("keydown", onKey);
    // 안전장치 — 애니메이션 이벤트를 못 받아도 끝낸다
    const t = window.setTimeout(finish, 4900);
    // 밑의 첫 화면 등장(가장 늦은 것이 4.5초쯤 끝난다)이 다 끝난 뒤 늦춤 표시를 지운다
    window.setTimeout(() => html.classList.remove(SPLASH_RUN_CLASS), 6200);
    return () => {
      window.clearTimeout(t);
      // t2 는 지우지 않는다 — 6초 안에 다른 쪽으로 가도 늦춤 표시는 지워져야 한다(남으면 홈에 다시 올 때 첫 화면이 2.95초 늦게 열린다)
      el.removeEventListener("animationstart", onStart);
      el.removeEventListener("animationend", onEnd);
      el.removeEventListener("click", skip);
      document.removeEventListener("keydown", onKey);
    };
  }, [demo]);

  const stage = (
    <div className="splash-in" aria-hidden>
      <div className="splash-mark">
        <svg viewBox="0 0 290 160" className="splash-w" focusable="false">
          <defs>
            <mask id={maskId} maskUnits="userSpaceOnUse" x="-40" y="-40" width="370" height="240">
              <path className="splash-fill" d={SPLASH_W_PATH} pathLength={1} />
            </mask>
            <clipPath id={clipId}>
              <rect width="290" height="160" />
            </clipPath>
          </defs>
          <g clipPath={`url(#${clipId})`}>
            <image href={LOGO} width="944" height="160" mask={`url(#${maskId})`} className="splash-ribbon" />
            <image href={LOGO} width="944" height="160" className="splash-ribbon-full" />
          </g>
          <path className="splash-line" d={SPLASH_W_PATH} pathLength={1} />
        </svg>
      </div>
      <p className="splash-ko">{CLINIC.legalName}</p>
      <div className="splash-en" />
    </div>
  );

  if (demo) {
    return (
      <div className="flex flex-col gap-3">
        <div key={play} className="splash splash-demo" data-play={play > 0 ? "" : undefined}>
          {stage}
        </div>
        <button type="button" className="btn self-start" onClick={() => setPlay((n) => n + 1)}>
          다시 보기
        </button>
      </div>
    );
  }

  return (
    <div ref={root} className="splash">
      {stage}
    </div>
  );
}
