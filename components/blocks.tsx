import Image from "next/image";
import Link from "next/link";
import { Fragment, type ReactNode } from "react";
import { CLINIC, HOURS, type Notice } from "@/lib/clinic";
import { Arrow, Chevron, ExternalIcon, KakaoCta, Minus, PhoneIcon, Plus } from "./ui";

/*
 * 2026-12-04 1차 수정본(11-30 요청서)에서 새로 만든 부품. 디자인보드(/design-board)에 상태와 함께 올려 두었다.
 * 장식(번호 원 · 연결선 · 그림자 · 세리프)은 쓰지 않는다.
 */

/** 가운뎃점이 줄 첫머리로 떨어지지 않게 앞말에 붙인다(글자는 그대로, 공백만 줄바꿈 없는 공백으로) — 2026-12-06 */
export const tieDots = (s: string) => s.replace(/ · /g, "\u00A0· ");

/** " · " 로 이은 목록을 항목 단위로만 줄바꿈한다(12-08 리뷰: "복용 중인 / 약과 영양제" 처럼 말 덩어리가 갈리지 않게). 점은 앞 항목에 붙는다.
 * 점이 없는 문장이나 14자를 넘는 항목은 묶지 않는다(좁은 화면에서 가로로 넘치지 않게) */
export function DotList({ text }: { text: string }) {
  const items = text.split(" · ");
  if (items.length < 2 || items.some((t) => t.length > 14)) return tieDots(text);
  return items.map((t, i) => (
    <Fragment key={i}>
      {i > 0 && " "}
      <span className="whitespace-nowrap">{i < items.length - 1 ? `${t}\u00A0·` : t}</span>
    </Fragment>
  ));
}

/* ── 단계 줄 — 첫 진료 5단계 (TABLE 78 단계명). 단순 선 아이콘 + 이름, 번호는 화면 낭독기와 순서 목록이 맡는다 ── */

const STROKE = { stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round", strokeLinejoin: "round" } as const;

export const STEP_ICONS = {
  book: (
    <>
      <rect x="4" y="5.5" width="16" height="14" rx="2.5" {...STROKE} />
      <path d="M4 10h16M8.5 3.5v4M15.5 3.5v4M9 14.5l2 2 4-4" {...STROKE} />
    </>
  ),
  prepare: (
    <>
      <rect x="5" y="4.5" width="14" height="16" rx="2.5" {...STROKE} />
      <path d="M9 4.5V3.5h6v1M8.5 10h7M8.5 13.5h7M8.5 17h4" {...STROKE} />
    </>
  ),
  consult: (
    <>
      <path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h8A2.5 2.5 0 0 1 17 6.5v5a2.5 2.5 0 0 1-2.5 2.5H10l-3.5 3v-3A2.5 2.5 0 0 1 4 11.5v-5Z" {...STROKE} />
      <path d="M19.5 9.5a1.5 1.5 0 0 1 .5 1.1v5a2.5 2.5 0 0 1-2.5 2.5V21l-3.5-3h-2" {...STROKE} />
    </>
  ),
  test: (
    <>
      <path d="M9.5 3.5h5M10.5 3.5v6.2L5.6 17.6A2 2 0 0 0 7.3 20.5h9.4a2 2 0 0 0 1.7-2.9L13.5 9.7V3.5" {...STROKE} />
      <path d="M7.5 15h9" {...STROKE} />
    </>
  ),
  plan: (
    <>
      <path d="M14 3.5H7.5A2.5 2.5 0 0 0 5 6v12a2.5 2.5 0 0 0 2.5 2.5h9A2.5 2.5 0 0 0 19 18V8.5l-5-5Z" {...STROKE} />
      <path d="M14 3.5v5h5M9 14l2 2 4-4" {...STROKE} />
    </>
  ),
} satisfies Record<string, ReactNode>;

export type Step = { icon: keyof typeof STEP_ICONS; title: string; desc?: string };

/*
 * 2026-12-05 G1: 번호 열형 — 열마다 위 가는 선 + 번호 01~05(accent) + 선 아이콘(원 배경 없음) + 단계 제목 + 한 줄.
 * PC(1024 이상) 다섯 열, 그 아래는 세로 목록(왼쪽 번호 · 오른쪽 아이콘 · 제목 · 한 줄). 번호 원 · 연결선은 쓰지 않는다.
 */
export function StepRow({ steps, className = "" }: { steps: Step[]; className?: string }) {
  return (
    <ol className={`grid border-b border-line lg:grid-cols-5 lg:gap-6 lg:border-b-0 ${className}`}>
      {steps.map((s, i) => (
        <li key={s.title} className="reveal grid grid-cols-[44px_minmax(0,1fr)] gap-x-3 border-t border-line py-6 lg:flex lg:flex-col lg:gap-4 lg:pb-0 lg:pt-6">
          <span className="text-small font-bold tabular-nums text-accent">{String(i + 1).padStart(2, "0")}</span>
          <div className="flex flex-col gap-3">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden className="text-accent">
              {STEP_ICONS[s.icon]}
            </svg>
            <div className="flex flex-col gap-1.5">
              <h3 className="text-h3 text-primary">{s.title}</h3>
              {s.desc && <p className="text-body text-secondary">{s.desc}</p>}
            </div>
          </div>
        </li>
      ))}
    </ol>
  );
}

/*
 * ── 과정 · 순서 단계 칸 — 2026-12-08 사용자 "치료 프로세스나 순서 있는 것은 이런 식으로"(헬로웰 '치료 프로세스' 칸).
 * 칸끼리 1px 선을 나눠 쓰는 붙은 격자(사이 틈 · 둥근 모서리 · 그림자 없음) · 큰 번호(1~, accent 700) → 큰 제목(가는 400) → 회색 설명.
 * 12-06 의 떨어진 둥근 카드(모서리 10 · 사이 16 · 번호 01 작게)를 갈음한다.
 * 1 열(모바일) → 2 열(768 이상) → 넓은 화면은 단계 수에 맞춰(3개 3열, 4개 4열 · 5개 5열은 1280 이상, 6개 이상 3열). 화살표 · 가로 넘김 없음.
 * size="sm" 은 접힌 칸(작용 기전) 안의 작은 글자. tone="panel" 은 큰 면(bg-panel) 위.
 * 원고 문장은 그대로(말줄임 · 축소 없음). 마우스 올림 효과 없음(링크가 아님).
 */
const PROCESS_COLS: Record<number, string> = {
  1: "",
  2: "md:grid-cols-2",
  3: "md:grid-cols-2 lg:grid-cols-3",
  4: "md:grid-cols-2 xl:grid-cols-4",
  5: "md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5",
};

export function ProcessSteps({
  steps,
  size = "md",
  tone = "light",
  className = "",
}: {
  steps: readonly { title: string; notes?: readonly string[] }[];
  size?: "sm" | "md";
  tone?: "light" | "panel";
  className?: string;
}) {
  const panel = tone === "panel";
  const cols = steps.length > 5 ? "md:grid-cols-2 lg:grid-cols-3" : PROCESS_COLS[steps.length];
  const sm = size === "sm";
  const line = panel ? "border-on-panel/25" : "border-line";
  return (
    <ol className={`grid border-l border-t ${line} ${panel ? "" : "bg-white"} ${cols} ${className}`}>
      {steps.map((s, i) => (
        <li key={i} className={`flex flex-col border-b border-r text-left ${line} ${sm ? "gap-2 px-5 py-5 md:px-6 md:py-6" : "gap-3 px-6 py-7 md:px-8 md:py-9 xl:px-7"}`}>
          <span
            className={`font-[family-name:var(--font-en)] font-bold leading-none tabular-nums ${sm ? "text-[26px]" : "text-[34px] md:text-[40px]"} ${panel ? "text-on-panel-accent" : "text-accent"}`}
          >
            {i + 1}
          </span>
          <h3
            className={`font-[family-name:var(--font-display)] font-normal tracking-[-0.02em] ${sm ? "text-body-16" : "mt-1 text-[21px] leading-[1.4] md:text-[24px]"} ${panel ? "text-on-panel" : "text-primary"}`}
          >
            {s.title}
          </h3>
          {s.notes?.map((n, j) => (
            <p key={j} className={`text-body leading-[1.7] ${panel ? "text-on-panel" : "text-secondary"}`}>
              {n}
            </p>
          ))}
        </li>
      ))}
    </ol>
  );
}

/*
 * ── 소식 줄 목록 — 이벤트 · 공지(2026-12-05 G1: 카드 → 줄). [분류] 제목 …… 오른쪽 '카카오톡으로 문의하기 ↗'.
 * 위아래 가는 선, 줄 사이 선. link 가 비면 카카오톡 상담으로. 한 건이어도 컨테이너 폭 한 줄이라 어색하지 않다.
 */
export function NoticeList({ notices, className = "" }: { notices: Notice[]; className?: string }) {
  return (
    <ul className={`border-y border-line ${className}`}>
      {notices.map((n) => {
        const href = n.link || CLINIC.kakaoChat;
        const external = /^https?:/.test(href);
        const cls =
          "tlink-host group grid gap-3 py-6 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink md:grid-cols-[auto_minmax(0,1fr)_auto] md:items-center md:gap-8 md:py-7";
        const body = (
          <>
            {/* 칩은 글자 폭만큼 — 모바일 한 단 grid 에서 가로로 늘어나지 않게 justify-self-start · w-fit */}
            <span className="inline-flex w-fit self-start justify-self-start rounded-sm bg-tint px-3 py-1 text-caption font-semibold text-accent md:self-center">{n.category}</span>
            <span className="text-h3 text-primary group-hover:text-accent">{n.title}</span>
            <span className="tlink inline-flex items-center gap-1.5 text-body font-bold text-accent">
              <span className="tlink-label">{n.link ? "자세히 보기" : "카카오톡으로 문의하기"}</span>
              {external ? <ExternalIcon /> : <Chevron className="tlink-arrow" />}
            </span>
          </>
        );
        return (
          <li key={n.title} className="reveal border-t border-line first:border-t-0">
            {external ? (
              <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
                {body}
              </a>
            ) : (
              <Link href={href} className={cls}>
                {body}
              </Link>
            )}
          </li>
        );
      })}
    </ul>
  );
}

/* ── 진료시간 목록 — 요일 왼쪽 · 시간 오른쪽, 줄 사이 가는 선. 홈 오시는 길(2026-12-06 레퍼런스 적용: 진한 판 → 흰 바탕 줄 목록, 전화는 구간 가운데 큰 글자로 따로) ── */

export function HoursList({ className = "" }: { className?: string }) {
  return (
    <dl className={`flex flex-col border-b border-line ${className}`}>
      {HOURS.map((h) => (
        <div key={h.label} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-t border-line py-4">
          <dt className="text-body-16 text-secondary">{h.label}</dt>
          <dd className="text-right text-[20px] font-semibold leading-[1.4] tabular-nums text-primary">{h.value}</dd>
        </div>
      ))}
    </dl>
  );
}

/*
 * ── 바로 가기 타일 — 2026-12-06 레퍼런스(헬로웰) 적용. 항목 하나가 링크 하나.
 * PC(1024 이상): 화면 반반 타일 — 한쪽은 가장자리까지 꽉 찬 실사, 다른 쪽은 흰 바탕 가운데 정렬 글(영문 라벨 → 이름 → 포인트 색 '자세히 보기' → 한 줄). 좌우 번갈아. 카드 · 테두리 없음.
 * 1024 미만: 가는 선 줄 목록 — 작은 사진(88) + 이름 · 한 줄 + 오른쪽 꺾쇠. 사진이 비면(관리자에서 비운 경우) 같은 자리를 단색 면으로.
 */

/** en — PC 타일 위 영문 라벨(2026-12-07 헬로웰 톤). 없으면 라벨 없이 */
export type Shortcut = { title: string; desc: string; en?: string; href: string; external?: boolean; photo?: { src: string; alt: string } };

export function ShortcutTiles({ items, className = "" }: { items: Shortcut[]; className?: string }) {
  return (
    <ul className={`border-t border-line lg:border-t-0 ${className}`}>
      {items.map((s, i) => {
        const cls =
          "tlink-host group flex items-center gap-4 border-b border-line py-4 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ink lg:grid lg:h-[clamp(520px,50vw,720px)] lg:grid-cols-2 lg:gap-0 lg:border-b-0 lg:py-0";
        const body = (
          <>
            <span className={`tile-photo media-flat relative block size-[88px] shrink-0 overflow-hidden rounded-media lg:size-auto lg:h-full lg:rounded-none ${s.photo ? "bg-paper" : "bg-panel"} ${i % 2 ? "lg:order-2" : ""}`}>
              {s.photo && (
                // 사진 층 — PC 에서 칸보다 위아래 6% 크게 두고 스크롤 시차 · 펼침(globals.css "효과 넷")
                <span className="tile-photo-in media-flat">
                  <Image src={s.photo.src} alt={s.photo.alt} fill sizes="(min-width: 1024px) 50vw, 88px" className="object-cover" />
                </span>
              )}
            </span>
            {/*
             * PC 타일 글: 영문 라벨 → 메뉴 이름(큰 제목) → '자세히 보기' → 한 줄 설명.
             * 12-07 에 헬로웰 순서(라벨 → 설명 문장 크게 → 메뉴 이름 링크)로 바꿨다가 12-08 사용자 결정으로 되돌림 —
             * 웰케어 설명은 광고 문구가 아니라 크게 키울 이유가 없고, 50~70대는 메뉴 이름이 커야 찾기 쉽다. 영문 라벨 · 가는 제목 서체는 유지.
             * 1024 미만 줄 목록은 예전 그대로(이름 + 한 줄).
             */}
            <span className="flex min-w-0 flex-1 flex-col gap-1 lg:items-center lg:justify-center lg:gap-0 lg:px-12 lg:text-center">
              {s.en && <span className="reveal label-en hidden text-primary lg:block">{s.en}</span>}
              <span className="text-h3 text-primary group-hover:text-accent lg:hidden">{s.title}</span>
              <span className="reveal hidden font-[family-name:var(--font-display)] text-[30px] font-semibold leading-[1.4] tracking-[-0.035em] text-primary lg:mt-5 lg:block xl:text-[34px]">{s.title}</span>
              <span className="reveal tlink hidden min-h-[44px] items-center gap-1.5 text-[19px] font-bold leading-[1.5] text-accent lg:mt-4 lg:inline-flex">
                <span className="tlink-label">자세히 보기</span>
                {s.external ? <ExternalIcon /> : <Chevron size={18} className="tlink-arrow" />}
              </span>
              <span className="reveal hidden max-w-[420px] text-body text-secondary [text-wrap:balance] lg:mt-3 lg:block">{tieDots(s.desc)}</span>
              <span className="text-body text-secondary [text-wrap:balance] lg:hidden"><DotList text={s.desc} /></span>
            </span>
            <span className="shrink-0 text-accent lg:hidden">{s.external ? <ExternalIcon size={16} /> : <Chevron size={20} />}</span>
          </>
        );
        return (
          <li key={s.title}>
            {s.external ? (
              <a href={s.href} target="_blank" rel="noopener noreferrer" className={cls}>
                {body}
              </a>
            ) : (
              <Link href={s.href} className={cls}>
                {body}
              </Link>
            )}
          </li>
        );
      })}
    </ul>
  );
}

/* ── 펼치기 행 — 검사 이름 · 긴 설명을 눌러 펼친다(11-30 요청서 2-3). <details> 라 접혀도 본문은 DOM 에 있다 ── */

export function ExpandRow({ title, children, open = false, id }: { title: ReactNode; children: ReactNode; open?: boolean; id?: string }) {
  return (
    <details id={id} open={open} className="group border-b border-line">
      <summary className="flex min-h-[60px] cursor-pointer list-none items-center justify-between gap-4 py-4 text-large font-semibold text-primary hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink [&::-webkit-details-marker]:hidden">
        <span>{title}</span>
        <span className="flex size-8 shrink-0 items-center justify-center text-accent" aria-hidden>
          <Plus size={18} className="group-open:hidden" />
          <Minus size={18} className="hidden group-open:block" />
        </span>
      </summary>
      <div className="flex flex-col gap-3 pb-6 text-body-16 text-secondary">{children}</div>
    </details>
  );
}

/*
 * ── 줄 묶음 — 한 문단 안의 원고 줄바꿈('/'). PC(md 이상)에서만 줄을 바꾸고, 모바일에서는 공백 하나로 이어 쓴다
 * (2026-12-04 작업 D: 좁은 화면에서 짧은 줄이 들쭉날쭉했다). 빈 줄로 나뉜 문단은 부르는 쪽이 LineBlock 을 따로 둔다.
 */

export function LineBlock({ lines, className = "" }: { lines: readonly string[]; className?: string }) {
  return (
    <p className={className}>
      {lines.map((l, i) => (
        <span key={i} className="md:block">
          {i > 0 && " "}
          {tieDots(l)}
        </span>
      ))}
    </p>
  );
}

/* ── 증상 체크 목록 — '이런 증상이 있으신가요?' (TABLE 25). 빈 네모는 원고의 □ ── */

// 2026-12-05 G2: 칸 테두리 · 흰 면 대신 가는 아래 선 목록(2열 유지)
export function Checklist({ items, className = "" }: { items: readonly string[]; className?: string }) {
  return (
    <ul className={`grid gap-x-10 md:grid-cols-2 ${className}`}>
      {items.map((t) => (
        <li key={t} className="flex items-start gap-3 border-b border-line py-4 text-body-16 text-primary">
          {/* 12-09: 관리 쪽에 적은 띄어쓰기 · 줄바꿈을 그대로 보인다(whitespace-pre-wrap) */}
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden className="mt-0.5 shrink-0 text-accent">
            <rect x="2.5" y="2.5" width="17" height="17" rx="3" stroke="currentColor" strokeWidth="1.5" />
            <path d="M6.5 11.2l3 3 6-6.4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className="min-w-0 whitespace-pre-wrap">{t}</span>
        </li>
      ))}
    </ul>
  );
}

/* ── 검사 표 — 검사 이름 | 무엇을 보나요. 준비 사항 · 결과 안내 · 비용이 있는 행만 눌러 펼친다(요청서 2-3). 빈 칸은 그리지 않는다 ── */

export type TestRow = {
  slug: string;
  name: string;
  desc: string;
  detail: { label: string; text: string }[];
  cost: Price[];
  /** 검사 상세 쪽(/tests/<slug>) — 있으면 펼친 행 안에 '검사 자세히 보기' 링크 (요청서 2-3 "펼쳐지거나 상세로 이동") */
  href?: string;
};

const ROW_GRID = "grid gap-1.5 py-4 sm:grid-cols-[minmax(0,240px)_minmax(0,1fr)_32px] sm:gap-6";

export function TestTable({ rows }: { rows: TestRow[] }) {
  return (
    <div className="border-t border-line-strong">
      <div className={`${ROW_GRID} hidden border-b border-line text-caption text-secondary sm:grid`} aria-hidden>
        <span>검사</span>
        <span>무엇을 보나요</span>
      </div>
      <ul>
        {rows.map((r) => {
          const hasCost = r.cost.some((c) => c.value.trim());
          const open = r.detail.length > 0 || hasCost || !!r.href;
          const cells = (
            <>
              <span className="text-large font-semibold text-primary">{r.name}</span>
              <span className="text-body text-secondary">{r.desc}</span>
            </>
          );
          return (
            <li key={r.slug} id={`test-${r.slug}`} className="scroll-mt-[calc(var(--header-h)_+_24px)] border-b border-line">
              {open ? (
                <details className="group">
                  <summary className={`${ROW_GRID} cursor-pointer list-none hover:[&>span:first-child]:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink [&::-webkit-details-marker]:hidden`}>
                    {cells}
                    <span className="hidden size-8 items-center justify-center self-start text-accent sm:flex" aria-hidden>
                      <Plus size={18} className="group-open:hidden" />
                      <Minus size={18} className="hidden group-open:block" />
                    </span>
                  </summary>
                  <div className="flex flex-col gap-4 pb-5 sm:pl-[264px]">
                    {r.detail.length > 0 && (
                      <dl className="flex flex-col gap-3 rounded-sm bg-paper p-4 text-body">
                        {r.detail.map((d) => (
                          <div key={d.label} className="flex flex-col gap-0.5">
                            <dt className="text-caption font-semibold text-accent">{d.label}</dt>
                            <dd className="text-primary">{d.text}</dd>
                          </div>
                        ))}
                      </dl>
                    )}
                    <PriceSlot prices={r.cost} />
                    {r.href && (
                      <Link href={r.href} className="link-line self-start text-small">
                        검사 자세히 보기
                        <Arrow />
                      </Link>
                    )}
                  </div>
                </details>
              ) : (
                <div className={ROW_GRID}>{cells}</div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/* ── 머리 띠 — 진료 분야 · 검진 머리글(TABLE 22). 큰 면(panel) 가운데 정렬, accent 번째 줄만 on-panel-accent ── */

export function BandHead({ eyebrow, lines, accent, desc }: { eyebrow?: string; lines: readonly string[]; accent?: number; desc?: readonly string[] }) {
  return (
    <section className="bg-panel">
      <div className="wrap flex flex-col items-center gap-5 py-20 text-center lg:py-28">
        {eyebrow && <p className="text-body-16 font-semibold text-on-panel">{eyebrow}</p>}
        <h1 className="text-h1 text-on-panel">
          {lines.map((l, i) => (
            <span key={l} className={`block ${i === accent ? "text-on-panel-accent" : ""}`}>
              {l}
            </span>
          ))}
        </h1>
        {desc && <LineBlock lines={desc} className="max-w-text text-lead font-medium text-on-panel" />}
      </div>
    </section>
  );
}

/** 예약 버튼 묶음 — [첫 진료 안내 보기]? [카카오톡 상담] [전화 02-2135-8360]. tone=panel 은 큰 면(bg-panel) 위 */
export function ReserveButtons({ tone = "light", firstVisit = false, phone = true, className = "" }: { tone?: "light" | "panel"; firstVisit?: boolean; phone?: boolean; className?: string }) {
  return (
    <div className={`flex flex-wrap justify-center gap-3 ${className}`}>
      {firstVisit && (
        <Link href="/consult/first-visit" className={`btn btn-lg ${tone === "panel" ? "btn-panel-cta" : "btn-brand"}`}>
          첫 진료 안내 보기
          <Arrow />
        </Link>
      )}
      <KakaoCta>카카오톡 상담</KakaoCta>
      {phone && (
        <a href={`tel:${CLINIC.telephoneE164}`} className={`btn btn-lg ${tone === "panel" ? "btn-onpanel" : ""}`}>
          <PhoneIcon />
          전화 {CLINIC.telephone}
        </a>
      )}
    </div>
  );
}

/*
 * ── 검진 카드 — 번호 · 이름 · 작은 영문(또는 대상) · 포함 검사 · 한 줄 · 비용 (TABLE 71 · 73).
 * base 가 있으면 앞 단계 한 줄('스탠다드 전체 +') 아래 '+ 추가 검사'만 적는다.
 */
export function TierCard({ n, name, en, target, base, tests, desc, cost }: { n: string; name: string; en?: string; target?: string; base?: string; tests: string[]; desc?: string; cost: Price[] }) {
  return (
    <article className="flex h-full flex-col gap-5 rounded-card bg-paper p-6 md:p-7">
      <header className="flex flex-col gap-1.5">
        <span className="text-small font-semibold text-accent">{n}</span>
        <h2 className="text-[22px] font-bold leading-[1.4] text-primary md:text-[24px]">{name}</h2>
        {en && (
          <span lang="en" className="text-caption font-semibold text-secondary">
            {en}
          </span>
        )}
        {target && <span className="text-body text-secondary">{target}</span>}
      </header>
      <div className="flex flex-col gap-2 border-t border-line pt-4">
        {base && <p className="text-body font-semibold text-primary">{base} +</p>}
        <ul className="flex flex-col gap-1.5 text-body text-primary">
          {tests.map((t) => (
            <li key={t} className="flex gap-2">
              <span aria-hidden className={base ? "font-semibold text-accent" : "text-accent"}>
                {base ? "+" : "·"}
              </span>
              <span>{t}</span>
            </li>
          ))}
        </ul>
      </div>
      {desc && <p className="text-body text-secondary">{desc}</p>}
      <PriceSlot prices={cost} className="mt-auto border border-line" />
    </article>
  );
}

/* ── 비용 칸 — 값은 관리자에서 넣는다(11-30 요청서 2-5). 구분(급여 · 비급여 · 외국인) 표시. 값이 없으면 칸을 그리지 않는다 ── */

export type Price = { kind: string; label: string; value: string };

/** 비용 칸. 값이 없으면 그리지 않는다. title 을 주면 칸 위에 작은 제목(12-08: 바닥글 앞에 상자만 덩그러니 놓이지 않게) */
export function PriceSlot({ prices, className = "", title }: { prices: Price[]; className?: string; title?: string }) {
  const filled = prices.filter((p) => p.value.trim());
  if (filled.length === 0) return null;
  const box = (
    <dl className={`flex flex-col rounded-card bg-paper p-5 md:p-6 ${title ? "" : className}`}>
      <dt className="sr-only">비용</dt>
      {filled.map((p, i) => (
        <dd key={i} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-t border-line py-3 first-of-type:border-t-0 first-of-type:pt-0 last:pb-0">
          <span className="flex items-center gap-2 text-body text-primary">
            {p.kind && <span className="rounded-sm border border-line-muted px-2 py-0.5 text-label text-secondary">{p.kind}</span>}
            {p.label}
          </span>
          <span className="text-large font-semibold text-primary">{p.value}</span>
        </dd>
      ))}
    </dl>
  );
  if (!title) return box;
  return (
    <div className={`flex flex-col gap-4 ${className}`}>
      <h2 className="text-h3 text-primary">{title}</h2>
      {box}
    </div>
  );
}
