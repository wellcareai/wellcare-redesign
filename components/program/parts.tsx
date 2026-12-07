import Image from "next/image";
import type { ReactNode } from "react";
import { Accordion } from "@/components/Accordion";
import type { Media } from "@/lib/program-extras";

/*
 * 상세 쪽 본문 반복 패턴 — 피그마 "리디자인 · 기능의학 상세" (314:4033). 머리(첫 화면·요약 바)와 절 틀은 `frame.tsx` (2026-11-16).
 * 좌우 여백은 2026-12-05 G1 부터 사이트 컨테이너(`wrap`, 1200)와 같다.
 */

/** 사이트 컨테이너 — 머리말 · 홈과 같은 왼쪽 선 */
export const GUTTER = "wrap";

/* ───────── 본문 반복 패턴 ───────── */

/** 문단 묶음. 줄마다 <p>. 2026-11-06 사용자 요청으로 기본 18px(text-body-16) */
export function Paras({ lines, tone = "secondary", size = "text-body-16", className = "" }: { lines: string[]; tone?: "primary" | "secondary" | "tertiary"; size?: string; className?: string }) {
  if (!lines.length) return null;
  return (
    <div className={`flex flex-col gap-3.5 ${size} text-${tone} ${className}`}>
      {lines.map((l, i) => (
        <p key={i}>{l}</p>
      ))}
    </div>
  );
}

/** 각주 — "※ …" 참고 줄 */
export function Note({ lines }: { lines?: string[] }) {
  if (!lines?.length) return null;
  return (
    <div className="flex flex-col gap-1 text-caption text-tertiary">
      {lines.map((l, i) => (
        <p key={i}>{l.startsWith("※") ? l : `※ ${l}`}</p>
      ))}
    </div>
  );
}

/** 번호 카드 격자 — 피그마 "증상 카드 6" (번호 accent 위, 글 아래) */
export function NumberCards({ items, cols = 3 }: { items: { title: string; body?: string[] }[]; cols?: 2 | 3 }) {
  return (
    <ul className={`grid gap-3 sm:grid-cols-2 ${cols === 3 ? "lg:grid-cols-3" : ""}`}>
      {items.map((it, i) => (
        <li key={i} className="card flex flex-col gap-2.5 p-2.5">
          <div className="flex flex-col gap-2 p-4">
            <p className="text-large text-primary">{it.title}</p>
            {it.body?.length ? <Paras lines={it.body} size="text-body" /> : null}
          </div>
        </li>
      ))}
    </ul>
  );
}

/** 제목 카드 둘·셋 — 피그마 "카드/시간 영역 분석" */
export function TitledCards({ items, cols = 2 }: { items: { title: string; body: string[] }[]; cols?: 1 | 2 | 3 }) {
  const grid = cols === 1 ? "" : cols === 3 ? "sm:grid-cols-2 lg:grid-cols-3" : "md:grid-cols-2";
  return (
    <ul className={`grid gap-3 ${grid}`}>
      {items.map((it, i) => (
        <li key={i} className="card flex flex-col gap-2.5 p-2.5">
          <p className="px-1 pt-1 text-large text-primary">{it.title}</p>
          <Paras lines={it.body} size="text-body" className="p-4 pt-0" />
        </li>
      ))}
    </ul>
  );
}

/** 선으로 나눈 줄 목록 */
export function Rows({ items, numbered = false, tone = "primary" }: { items: string[]; numbered?: boolean; tone?: "primary" | "secondary" }) {
  const Tag = numbered ? "ol" : "ul";
  return (
    <Tag className="flex flex-col">
      {items.map((it, i) => (
        <li key={i} className={`flex gap-4 border-b border-line py-4 text-body-16 text-${tone}`}>
          {numbered && <span className="shrink-0 text-small text-accent">{String(i + 1).padStart(2, "0")}</span>}
          <span>{it}</span>
        </li>
      ))}
    </Tag>
  );
}

/** 사진 카드 — 1px 선 안에 사진 (피그마 "HRV 검사 사진") */
export function PhotoCard({ photo, max = 576 }: { photo: Media; max?: number }) {
  return (
    <div className="card flex justify-center p-5">
      <div className="relative w-full" style={{ maxWidth: max, aspectRatio: `${photo.width} / ${photo.height}` }}>
        <Image src={photo.src} alt={photo.alt} fill sizes={`(min-width: 1024px) ${max}px, 100vw`} className="object-cover" />
      </div>
    </div>
  );
}

/** 도해 — 그림은 비율대로, 글자는 아래 캡션으로 */
export function FigureBlock({ figure, caption, maxWidth }: { figure: Media; caption?: ReactNode; maxWidth?: number }) {
  return (
    <figure className="flex flex-col gap-3">
      <div className="relative w-full" style={{ maxWidth, aspectRatio: `${figure.width} / ${figure.height}` }}>
        <Image src={figure.src} alt={figure.alt} fill sizes="(min-width: 1024px) 750px, 100vw" className="object-contain object-left" />
      </div>
      {caption && <figcaption className="flex flex-col gap-1 text-caption text-secondary">{caption}</figcaption>}
    </figure>
  );
}

/** 아코디언 카드 — 번호 + 제목 머리 (피그마 "아코디언/자율신경주사치료") */
/** `n`(원고의 번호)는 받지만 그리지 않는다 — 2026-11-29 01·02 번호 표시 제거 */
export function ItemAccordion({ title, open = true, children }: { n?: string; title: string; open?: boolean; children: ReactNode }) {
  return (
    <Accordion
      card
      open={open}
      title={
        <span className="text-lead text-primary">{title}</span>
      }
    >
      {children}
    </Accordion>
  );
}

/** 사진 세 장 가로줄 (피그마 "TMS 사진 3") */
export function PhotoRow({ photos, round = false }: { photos: Media[]; round?: boolean }) {
  return (
    <ul className="grid grid-cols-3 gap-4">
      {photos.map((p) => (
        <li key={p.src} className={`relative ${round ? "aspect-square overflow-hidden rounded-pill" : "aspect-[239/307]"}`}>
          <Image src={p.src} alt={p.alt} fill sizes="(min-width: 1024px) 240px, 33vw" className="object-cover" />
        </li>
      ))}
    </ul>
  );
}

/** 사진 + 캡션 카드 세 개 (피그마 "권장 카드") */
export function CaptionCards({ items, round = false }: { items: { photo: Media; lines: string[] }[]; round?: boolean }) {
  return (
    <ul className="grid gap-6 sm:grid-cols-3 sm:gap-[30px]">
      {items.map((it, i) => (
        <li key={i} className="flex flex-col gap-3">
          <div className={`relative aspect-square w-full ${round ? "overflow-hidden rounded-pill" : ""}`}>
            <Image src={it.photo.src} alt={it.photo.alt} fill sizes="(min-width: 1024px) 230px, 33vw" className="object-cover" />
          </div>
          <Paras lines={it.lines} size="text-small" className="gap-0" />
        </li>
      ))}
    </ul>
  );
}

/**
 * 긴 줄글을 소제목별 토막으로 — 왼쪽 열에 소제목(accent 번호 + 제목), 오른쪽에 문단. 토막 사이는 1px 선.
 * 2026-11-06 사용자 요청("줄글 느낌이라 소탭별로 나눠지는 느낌"). 소제목은 원고 문장 안의 말로만 짓는다 (`lib/program-extras.ts` bodyParts).
 */
export function Parts({ parts }: { parts: { label: string; lines: string[] }[] }) {
  return (
    <div className="flex flex-col">
      {parts.map((pt, i) => (
        <div key={i} className={`grid gap-3 py-6 first:pt-0 last:pb-0 md:grid-cols-[180px_minmax(0,1fr)] md:gap-8 ${i > 0 ? "border-t border-line" : ""}`}>
          <div className="flex items-start gap-3 md:flex-col md:gap-1.5">
            <h4 className="text-lead text-primary">{pt.label}</h4>
          </div>
          <Paras lines={pt.lines} />
        </div>
      ))}
    </div>
  );
}

/** 절 안의 소제목 */
export function H3({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <h3 className={`text-h3 text-primary ${className}`}>{children}</h3>;
}

export function slugify(text: string, fallback: string): string {
  const s = text
    .toLowerCase()
    .replace(/[^a-z0-9가-힣]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return s || fallback;
}
