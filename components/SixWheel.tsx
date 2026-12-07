"use client";

import { useEffect, useState } from "react";

type Element = { n: string; en: string; ko: string; desc: string };

/**
 * 건강한 에이징 6가지 요소 — 여섯 조각 바퀴 (2026-11-28 대표 선택, 시안 A).
 * "함께 채워질 때 완성" 을 조각 여섯이 모인 바퀴로 보여 준다. 조각에 마우스를 올리거나 누르면(키보드 포커스 포함) 오른쪽 설명이 바뀐다.
 * 아무도 건드리지 않으면 4초마다 다음 조각으로 넘어간다 — '움직임 줄이기' 설정이면 넘기지 않는다.
 * 여섯 항목의 글은 모두 서버 HTML 에 있다(모바일 목록). 가운데는 제목 대신 병원 로고 표식 (홈은 제목 없이 — 병원 요청).
 */

const CX = 200;
const CY = 200;
const R_OUT = 190;
const R_IN = 84;
const GAP = 0.028; // 조각 사이 틈 (라디안)

function point(a: number, r: number) {
  return [CX + r * Math.cos(a), CY + r * Math.sin(a)] as const;
}

function segment(i: number) {
  const a0 = ((i * 60 - 90) * Math.PI) / 180 + GAP;
  const a1 = (((i + 1) * 60 - 90) * Math.PI) / 180 - GAP;
  const [x0, y0] = point(a0, R_OUT);
  const [x1, y1] = point(a1, R_OUT);
  const [x2, y2] = point(a1, R_IN);
  const [x3, y3] = point(a0, R_IN);
  const mid = (a0 + a1) / 2;
  const [tx, ty] = point(mid, (R_OUT + R_IN) / 2);
  const f = (v: number) => v.toFixed(2);
  return {
    d: `M${f(x0)} ${f(y0)} A${R_OUT} ${R_OUT} 0 0 1 ${f(x1)} ${f(y1)} L${f(x2)} ${f(y2)} A${R_IN} ${R_IN} 0 0 0 ${f(x3)} ${f(y3)}Z`,
    // 서버(Node)와 브라우저의 삼각함수 끝자리가 달라 하이드레이션이 어긋나므로 반올림한다
    tx: Math.round(tx * 100) / 100,
    ty: Math.round(ty * 100) / 100,
  };
}

const SEGMENTS = Array.from({ length: 6 }, (_, i) => segment(i));

export default function SixWheel({ items }: { items: readonly Element[] }) {
  const [active, setActive] = useState(0);
  const [held, setHeld] = useState(false);

  useEffect(() => {
    if (held) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setActive((a) => (a + 1) % items.length), 4000);
    return () => clearInterval(t);
  }, [held, items.length]);

  const pick = (i: number) => {
    setActive(i);
    setHeld(true);
  };
  const cur = items[active];

  return (
    <div className="mx-auto grid max-w-[1080px] items-center gap-10 lg:grid-cols-[minmax(0,440px)_minmax(0,1fr)] lg:gap-20" onMouseLeave={() => setHeld(false)}>
      <svg viewBox="0 0 400 400" className="mx-auto w-full max-w-[420px]" role="group" aria-label="건강한 에이징을 위한 6가지 요소">
        {SEGMENTS.map((s, i) => {
          const on = i === active;
          return (
            <g key={items[i].n}>
              <path
                d={s.d}
                role="button"
                tabIndex={0}
                aria-label={`${items[i].ko} — ${items[i].desc}`}
                aria-pressed={on}
                className={`cursor-pointer outline-none transition-[fill] duration-300 focus-visible:stroke-ink ${on ? "fill-brand" : "fill-tint hover:fill-tint-strong"}`}
                stroke="var(--color-base)"
                strokeWidth={2}
                onMouseEnter={() => pick(i)}
                onFocus={() => pick(i)}
                onClick={() => pick(i)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    pick(i);
                  }
                }}
              />
              <text
                x={s.tx}
                y={s.ty}
                textAnchor="middle"
                dominantBaseline="central"
                className={`pointer-events-none select-none text-[17px] font-bold tracking-[-0.02em] transition-[fill] duration-300 ${on ? "fill-white" : "fill-primary"}`}
              >
                {items[i].ko}
              </text>
            </g>
          );
        })}
        {/* 가운데 — 제목 대신 로고 표식 */}
        <circle cx={CX} cy={CY} r={R_IN - 10} className="fill-white" />
        <image href="/icons/logo-mark.svg" x={CX - 38} y={CY - 23.5} width={76} height={47} aria-hidden />
      </svg>

      {/* 데스크톱 — 고른 요소를 크게 */}
      {/* 영문 작은 문구(Better …)는 뚜다 (2026-11-29). 글을 키워 오른쪽이 비어 보이지 않게 */}
      <div className="hidden min-h-[240px] flex-col justify-center gap-5 lg:flex" aria-live="polite">
        <h3 className="text-[44px] font-bold leading-[1.2] tracking-[-0.03em] text-primary">{cur.ko}</h3>
        <p className="max-w-[520px] text-[24px] leading-[1.55] text-secondary">{cur.desc}</p>
      </div>

      {/* 모바일 — 여섯 항목을 모두 목록으로 (바퀴는 위에서 보기용) */}
      <ol className="flex flex-col lg:hidden">
        {items.map((it, i) => (
          <li key={it.n} className={`flex gap-4 border-t border-line py-4 ${i === active ? "text-primary" : ""}`}>
            <div className="flex flex-col gap-1">
              <h3 className="text-h3 text-primary">{it.ko}</h3>
              <p className="text-body-16 text-secondary">{it.desc}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
