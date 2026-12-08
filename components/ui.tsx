import Link from "next/link";
import type { ReactNode } from "react";
import clinic from "@/content/data/clinic.json";

const KAKAO_CHAT: string = clinic.kakaoChat;

/* 아이콘 — 피그마 아이콘/화살표 (14) · icon/arrow (24) 의 패스 */

export function Arrow({ size = 14, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 14 14"
      fill="none"
      aria-hidden
      className={`shrink-0 ${className}`}
    >
      <path d="M1.75 7H11.8125M8.3125 10.5L11.8125 7L8.3125 3.5" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

/** 카카오톡 말풍선 — 카카오 노란 버튼 안에서 쓴다 */
export function KakaoIcon({ size = 20, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden className={`shrink-0 ${className}`}>
      <path d="M12 4.5c-4.7 0-8.5 2.9-8.5 6.6 0 2.3 1.5 4.3 3.8 5.5l-.8 3.1 3.5-2.2c.6.1 1.3.2 2 .2 4.7 0 8.5-2.9 8.5-6.6S16.7 4.5 12 4.5Z" fill="currentColor" />
    </svg>
  );
}

/** 지하철 — 오시는 길의 교통편 표시 (낱말 대신 그림, 2026-11-28 병원 요청). 화면 낭독기에는 label 로 읽힌다 */
export function SubwayIcon({ size = 22, label = "지하철" }: { size?: number; label?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" role="img" aria-label={label} className="shrink-0">
      <rect x="5" y="3.5" width="14" height="14" rx="3.5" stroke="currentColor" strokeWidth="1.5" />
      <path d="M5 11h14" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="8.8" cy="14.2" r="1" fill="currentColor" />
      <circle cx="15.2" cy="14.2" r="1" fill="currentColor" />
      <path d="M8 17.5 6 21M16 17.5l2 3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

/** 전화 수화기 */
export function PhoneIcon({ size = 20, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden className={`shrink-0 ${className}`}>
      <path d="M6.2 4h3l1.5 4-2 1.3a11 11 0 0 0 6 6l1.3-2 4 1.5v3a1.8 1.8 0 0 1-2 1.8C10.5 19 5 13.5 4.4 6a1.8 1.8 0 0 1 1.8-2Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  );
}

/**
 * 카카오톡 버튼 — 2026-11-29 대표 지적("너무 없어보인다"): TALK 스티커·화살표를 빼고 말풍선 하나 + 문구만.
 * 노란색은 병원 요청이라 유지한다.
 */
export function KakaoCta({ children, large = true, className = "" }: { children: ReactNode; large?: boolean; className?: string }) {
  return (
    <a href={KAKAO_CHAT} target="_blank" rel="noopener noreferrer" className={`btn btn-kakao ${large ? "btn-lg" : ""} font-semibold ${className}`}>
      <KakaoIcon size={large ? 22 : 20} />
      {children}
    </a>
  );
}

/** 전화 — 테두리 상자 대신 수화기 + 번호 글자. 카카오 버튼 옆의 조용한 두 번째 행동 */
export function PhoneLink({ tel, number, label = "전화 예약", className = "" }: { tel: string; number: string; label?: string; className?: string }) {
  return (
    <a href={`tel:${tel}`} aria-label={`${label} ${number}`} className={`group inline-flex min-h-[48px] items-center gap-3 text-primary ${className}`}>
      <PhoneIcon size={24} className="text-accent" />
      <span className="flex flex-col leading-tight">
        <span className="text-caption text-tertiary">{label}</span>
        <span className="text-[20px] font-semibold tabular-nums group-hover:text-accent">{number}</span>
      </span>
    </a>
  );
}

/** 버스 */
export function BusIcon({ size = 22, label = "버스" }: { size?: number; label?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" role="img" aria-label={label} className="shrink-0">
      <rect x="4.5" y="3.5" width="15" height="15" rx="3" stroke="currentColor" strokeWidth="1.5" />
      <path d="M4.5 12.5h15M8 3.5v0" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="8.3" cy="15.6" r="1" fill="currentColor" />
      <circle cx="15.7" cy="15.6" r="1" fill="currentColor" />
      <path d="M7.5 18.5V21M16.5 18.5V21" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

/** ↗ 원형 버튼 안의 화살표 */
export function ArrowUpRight({ size = 24, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden className={`shrink-0 ${className}`}>
      <path d="M7 17L17 7M17 7H9M17 7V15" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

/** 다른 사이트로 나가는 링크 표시 (새 창). 화면 낭독기에는 "새 창" 으로 읽힌다 */
export function ExternalIcon({ size = 14, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 14 14" fill="none" role="img" aria-label="새 창" className={`shrink-0 ${className}`}>
      <path d="M5.5 2.5H2.5V11.5H11.5V8.5M8 2.5H11.5V6M11.5 2.5L6 8" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

export function Plus({ size = 20, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden className={`shrink-0 ${className}`}>
      <path d="M3 10H17M10 3V17" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export function Minus({ size = 20, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden className={`shrink-0 ${className}`}>
      <path d="M3 10H17" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

/** 검은 원 안의 화살표 (메가 메뉴 추천 카드, 지도 카드) */
export function CircleArrow({ size = 38, className = "" }: { size?: number; className?: string }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-pill bg-ink text-white ${className}`}
      style={{ width: size, height: size }}
    >
      <ArrowUpRight size={Math.round(size * 0.63)} />
    </span>
  );
}

export type HeadLink = { href: string; label: string; external?: boolean };

/** 꺾쇠 — 글자 링크 뒤. 2026-12-06 레퍼런스(헬로웰) 적용: 상자형 버튼 대신 포인트 색 글자 + 꺾쇠 */
export function Chevron({ size = 16, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden className={`shrink-0 ${className}`}>
      <path d="M6 3 11 8 6 13" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

/*
 * 구간 머리 — h2 + 글자 링크. align="center"(홈): 가운데 제목, 그 아래 글자 링크. align="left"(하위 쪽 기본): 왼쪽 제목 · 오른쪽 끝 링크.
 * 작은 머리(eyebrow)는 원문이 있는 곳에만. 제목과 같은 말이면 넣지 않는다(같은 말 두 번 금지).
 */
export function SectionHead({
  id,
  eyebrow,
  title,
  link,
  align = "left",
  className = "",
}: {
  id?: string;
  eyebrow?: string;
  title: ReactNode;
  link?: HeadLink;
  align?: "left" | "center";
  className?: string;
}) {
  const center = align === "center";
  return (
    <div className={`${center ? "flex flex-col items-center gap-3 text-center" : "flex flex-wrap items-end justify-between gap-x-6 gap-y-1 md:gap-x-8"} ${className}`}>
      <div className={`flex flex-col gap-3 ${center ? "items-center" : ""}`}>
        {/* 2026-12-07 헬로웰 톤: 작은 머리는 영문 대문자 라벨(Inter) — 레퍼런스 eyebrow-en */}
        {eyebrow && <p className="reveal label-en text-primary">{eyebrow}</p>}
        <h2 id={id} className="reveal text-h2 text-primary">
          {title}
        </h2>
      </div>
      {link && <TextLink link={link} className={`reveal ${center ? "" : "-mb-2 md:mb-0"}`} />}
    </div>
  );
}

/**
 * 글자 링크 — 포인트 색 글자 + 꺾쇠(외부면 새 창 표시). 마우스 올림 · 초점 = 밑줄이 왼쪽부터 그려지고 꺾쇠가 3px 오른쪽으로(globals.css .tlink, 0.4s).
 * 초점 = 2px 먹색 테두리. 누르는 높이 44. 외부 링크 아이콘은 움직이지 않는다.
 * size="lg"(18px)는 홈 소개 블록 · 바로 가기 타일, 기본(16px)은 구간 머리.
 */
export function TextLink({ link, size = "md", className = "" }: { link: HeadLink; size?: "md" | "lg"; className?: string }) {
  const cls = `tlink inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-sm font-bold text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${size === "lg" ? "text-[18px] leading-[1.5] md:text-[19px]" : "text-body"} ${className}`;
  if (link.external) {
    return (
      <a href={link.href} target="_blank" rel="noopener noreferrer" className={cls}>
        <span className="tlink-label">{link.label}</span>
        <ExternalIcon />
      </a>
    );
  }
  return (
    <Link href={link.href} className={cls}>
      <span className="tlink-label">{link.label}</span>
      <Chevron size={size === "lg" ? 18 : 16} className="tlink-arrow" />
    </Link>
  );
}

/* 버튼·링크 */

type LinkProps = {
  href: string;
  children: ReactNode;
  className?: string;
  external?: boolean;
  arrow?: boolean;
};

export function Btn({ href, children, className = "", external, arrow = true }: LinkProps) {
  const cls = `btn ${className}`;
  if (external) {
    return (
      <a href={href} className={cls} target="_blank" rel="noopener noreferrer">
        {children}
        {arrow && <Arrow />}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
      {arrow && <Arrow />}
    </Link>
  );
}

export function LinkLine({ href, children, className = "", external }: LinkProps) {
  const cls = `link-line ${className}`;
  if (external) {
    return (
      <a href={href} className={cls} target="_blank" rel="noopener noreferrer">
        {children}
        <Arrow />
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
      <Arrow />
    </Link>
  );
}

/* 라벨:값 행 — 1px 선 */
export function Row({ label, value, className = "" }: { label: ReactNode; value: ReactNode; className?: string }) {
  return (
    <div className={`rule flex items-start justify-between gap-4 py-3 text-small ${className}`}>
      <span className="text-secondary">{label}</span>
      <span className="text-right text-primary">{value}</span>
    </div>
  );
}

/** 줄 단위로 끊어 넣는 텍스트. ["줄1","줄2"] → 줄1<br/>줄2 */
export function Lines({ lines, className = "" }: { lines: readonly string[]; className?: string }) {
  return (
    <span className={className}>
      {lines.map((l, i) => (
        <span key={i} className="block">
          {l}
        </span>
      ))}
    </span>
  );
}
