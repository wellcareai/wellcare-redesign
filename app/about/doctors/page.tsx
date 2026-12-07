import type { Metadata } from "next";
import Image from "next/image";
import type { ReactNode } from "react";
import Consult from "@/components/Consult";
import PageHead from "@/components/PageHead";
import { BookGrid, TvList } from "@/components/WorksTv";
import { LineBlock } from "@/components/blocks";
import { DOCTORS, LEAD_DOCTOR, scheduleText, splitCareer, type Doctor } from "@/lib/doctors";
import { photo } from "@/lib/photos";

/* 피그마 "리디자인 · 의료진" 314:4982. 2026-12-04 11-30 요청서 4-1: 대표원장 소개 문단 · 진료 일정 · 저서 & 학술 활동 · 웰케어TV */

export const metadata: Metadata = {
  title: "의료진 소개",
  description:
    "웰케어클리닉 의료진 소개. 김경철 대표원장(가정의학과 전문의, 노화과학 박사)과 유은혜 원장(가정의학과 전문의)의 학력, 경력, 진료 일정, 저서와 학술 활동, 웰케어TV.",
  alternates: { canonical: "/about/doctors" },
};

/** 사이트 컨테이너(2026-12-05 G1) — 머리말 · 홈과 같은 왼쪽 선 */
const PAD = "wrap";

export default function DoctorsPage() {
  return (
    <>
      <PageHead
        crumbs={[{ label: "병원소개", href: "/about" }, { label: "의료진 소개" }]}
        title="의료진 소개"
        desc="전문성과 임상경험을 갖춘 기능의학 의료진이 상담부터 예방과 치료까지 전과정을 함께합니다."
      />

      {DOCTORS.map((d, i) => (
        <DoctorSection key={d.slug} doctor={d} divided={i > 0} />
      ))}

      <Consult />
    </>
  );
}

function DoctorSection({ doctor: d, divided }: { doctor: Doctor; divided: boolean }) {
  const career = d.career.map(splitCareer);
  // 저서 · 웰케어TV 는 대표원장 칸에만
  const lead = d.slug === LEAD_DOCTOR.slug;
  // 사진은 content/data/photos.json 의 doctors.<slug> 한 곳이 원본 (관리자 '사진 바꾸기')
  const pic = photo(`doctors.${d.slug}`);
  return (
    <section id={d.slug} className={`scroll-mt-[calc(var(--header-h)_+_40px)] ${divided ? "border-t border-line-strong" : ""}`}>
      {/* 첫 의료진은 PageHead 선 · 여백 바로 아래라 위 여백을 두지 않는다 (2026-12-05 G2) */}
      <div className={`${PAD} grid gap-12 pb-24 lg:grid-cols-[450px_minmax(0,750px)] lg:gap-0 lg:pb-[140px] ${divided ? "pt-16 lg:pt-[100px]" : ""}`}>
        {/* 좌측 — 사진과 이름. 데스크톱에서 고정 */}
        <div className="flex flex-col gap-6 lg:sticky lg:top-[calc(var(--header-h)_+_40px)] lg:self-start">
          <div className="relative aspect-[103/140] w-full" style={{ maxWidth: d.frame.w }}>
            <Image
              src={pic.src}
              alt={pic.alt}
              fill
              sizes={`(min-width: 1024px) ${d.frame.w}px, 100vw`}
              className="object-cover object-top"
            />
          </div>
          <div className="flex flex-col gap-1 pt-3">
            <h2 className="text-h2 text-primary">
              {d.name} {d.title}
            </h2>
            <p className="text-body text-secondary">{d.credential}</p>
          </div>
          {/* 진료 일정 한 줄 — 11-30 요청서 4-1 (요일표는 진료시간 및 오시는 길 쪽) */}
          <dl className="flex flex-col gap-1 rounded-sm bg-paper p-4">
            <dt className="text-caption font-semibold text-accent">진료 일정</dt>
            <dd className="text-body text-primary">{scheduleText(d)}</dd>
          </dl>
          {/* 학력·경력 건수 상자는 뺐다 — 오른쪽 목록을 숫자로 한 번 더 적은 것이었다 (2026-11-27 병원 검토) */}
        </div>

        {/* 우측 — 소개 문단(있으면) → 그룹 제목 + 1px 선 행 */}
        <div className="flex min-w-0 flex-col">
          {d.intro.length > 0 && (
            <>
              <GroupTitle first>
                {d.name} {d.title} 소개
              </GroupTitle>
              <div className="flex flex-col gap-5 pb-4 text-body-16 text-primary md:leading-[1.7]">
                {d.intro.map((p, i) => (
                  <LineBlock key={i} lines={p.split("\n")} />
                ))}
              </div>
            </>
          )}
          <GroupTitle first={d.intro.length === 0}>학력</GroupTitle>
          <Rows items={d.education} />

          <GroupTitle>주요 경력사항</GroupTitle>
          <ul>
            {career.map((c, i) => (
              <li key={i} className="flex gap-4 border-b border-line py-3.5 text-body">
                {/* 11-30 요청서 TABLE 7: '현웰케어' 처럼 붙어 읽히지 않게 '현) ' 으로 적는다 (복사·검색에도 띄어 쓴 글이 남는다) */}
                <span className="w-[36px] shrink-0 text-tertiary">{c.status ? `${c.status}) ` : ""}</span>
                <span className="min-w-0 flex-1 text-primary">{c.text}</span>
              </li>
            ))}
          </ul>

          {/* 진료 스케줄표는 뺐다 — 진료시간 및 오시는 길 쪽 한 곳에서만 보여 준다 (2026-11-28 병원 요청) */}

          {/* 저서 & 학술 활동 · 웰케어TV — 11-30 요청서 4-1: 웰케어 스토리에서 대표원장 표 아래로 옮겼다. 표지 격자가 저서 목록을 대신한다 */}
          {lead && (
            <section id="works" aria-labelledby="works-title" className="scroll-mt-[calc(var(--header-h)_+_40px)]">
              <GroupTitle id="works-title">저서 &amp; 학술 활동</GroupTitle>
              <BookGrid />
            </section>
          )}

          {d.research.length > 0 && (
            <>
              <GroupTitle count={d.research.length}>학술활동 · 주요 연구업적</GroupTitle>
              <Fold items={d.research} numbered />
            </>
          )}

          {d.papers.length > 0 && (
            <>
              <GroupTitle count={d.papers.length}>학술활동 · 주요 논문업적</GroupTitle>
              <Fold items={d.papers} lang="en" />
            </>
          )}
          {lead && (
            <section id="tv" aria-labelledby="tv-title" className="scroll-mt-[calc(var(--header-h)_+_40px)]">
              <GroupTitle id="tv-title">웰케어TV</GroupTitle>
              <TvList />
            </section>
          )}
        </div>
      </div>
    </section>
  );
}

function GroupTitle({ children, count, first = false, id }: { children: ReactNode; count?: number; first?: boolean; id?: string }) {
  return (
    <h3 id={id} className={`flex items-start gap-2 pb-5 text-h3 text-primary ${first ? "" : "pt-12"}`}>
      {children}
      {count !== undefined && <span className="text-secondary">{count}</span>}
    </h3>
  );
}

/**
 * 저서·학술활동 — 앞의 몇 줄만 보이고 나머지는 '전체 보기'를 눌러 편다 (2026-11-28 병원 요청 "요약 → 클릭하면 상세").
 * 접힌 줄도 <details> 안에 DOM 으로 둔다 (검색 로봇이 읽는다).
 */
function Fold({ items, lang, numbered = false, show = 3 }: { items: readonly string[]; lang?: string; numbered?: boolean; show?: number }) {
  const row = (t: string, i: number) => (
    <li key={i} className="flex gap-4 border-b border-line py-3.5 text-body">
      {numbered && <span className="w-[30px] shrink-0 text-tertiary">{String(i + 1).padStart(2, "0")}</span>}
      <span className="min-w-0 flex-1 text-primary">{t}</span>
    </li>
  );
  const head = items.slice(0, show);
  const rest = items.slice(show);
  return (
    <div lang={lang}>
      <ul>{head.map((t, i) => row(t, i))}</ul>
      {rest.length > 0 && (
        <details className="group">
          <summary className="link-line mt-4 cursor-pointer list-none text-small [&::-webkit-details-marker]:hidden">
            <span className="group-open:hidden">전체 {items.length}건 보기</span>
            <span className="hidden group-open:inline">접기</span>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden className="shrink-0 transition-transform group-open:rotate-180">
              <path d="M3.5 5.25 7 8.75l3.5-3.5" stroke="currentColor" strokeWidth="1.2" />
            </svg>
          </summary>
          <ul className="mt-2">{rest.map((t, i) => row(t, i + show))}</ul>
        </details>
      )}
    </div>
  );
}

function Rows({ items, lang }: { items: readonly string[]; lang?: string }) {
  return (
    <ul lang={lang}>
      {items.map((t, i) => (
        <li key={i} className="border-b border-line py-3.5 text-body text-primary">
          {t}
        </li>
      ))}
    </ul>
  );
}
