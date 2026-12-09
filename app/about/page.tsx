import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { LineBlock, tieDots } from "@/components/blocks";
import { Arrow, SectionHead } from "@/components/ui";
import { FIRST_VISIT_HREF } from "@/lib/nav";
import { photo } from "@/lib/photos";
import {
  DIRECTOR_QUOTE,
  FIVE_P,
  FIVE_P_HEAD,
  FIVE_P_TITLE,
  PHILOSOPHY_POINTS,
  PHILOSOPHY_TITLE,
  SIX_CLOSING,
  SIX_ELEMENTS,
  SIX_LEAD,
  SIX_TITLE,
} from "@/lib/philosophy";

/*
 * 웰케어클리닉 소개 — 2026-12-04 11-30 병원 요청서 3 (TABLE 8~19).
 * 위에서부터: 상단 타이틀 → 웰케어의원 → 진료 철학(제목 · 대표원장 인용 | 번호 세 줄) → 6가지 요소 → 5P.
 * 뺀 것: 2가지 소명 · 초록 박스(TABLE 19 → 진료 철학 번호 세 줄로), 첫머리 사진, 수액실 소개, 의료진 메시지, 예약 안내 띠.
 * 공간 사진 넘겨 보기는 홈에만 있다. 영문 작은 글씨는 원고 요소라 산세리프로 둔다.
 */

export const metadata: Metadata = {
  title: "웰케어클리닉 소개",
  description: "가정의학과 전문의 · 항노화 박사가 이끄는 예방의학 · 기능의학 클리닉. 웰케어의원의 진료 철학, 건강하게 나이 드는 6가지 요소, 진료 키워드 5P.",
  alternates: { canonical: "/about" },
};

/** 본문 폭 1200 — 사이트 컨테이너(2026-12-05 G1) */
const INNER = "wrap";

/** 웰케어의원 본문 네 문단 (TABLE 10) — 한 줄 = 원문의 한 줄 */
const INTRO = [
  [
    "웰케어의원은 선정릉역 1분에 있는 예방의학 · 기능의학 클리닉입니다.",
    "가정의학과 전문의이자 항노화 박사인 김경철 대표원장을 중심으로,",
    "아직 질병은 아니지만 피로 · 수면 · 소화 · 체중 · 호르몬 변화 등 여러 불편을 겪는 분들을 진료합니다.",
    "증상 하나만 따로 보기보다, 몸 전체를 하나로 이어서 봅니다.",
  ],
  [
    "기능의학 검사로 대사 · 호르몬 · 자율신경 · 장 · 면역 상태를 살피고,",
    "임상 데이터와 생체 데이터를 함께 분석해 한 사람에게 맞는 영양 진료와 항노화 진료를 설계합니다.",
  ],
  [
    "치료보다 조기 발견, 조기 발견보다 예방.",
    "진료실 밖에서도 스스로 건강을 지킬 수 있도록 식사 · 수면 · 움직임 · 마음 관리까지 함께 안내합니다.",
    "같은 건물 4층 웰케어 라이프에서는 배운 것을 클래스로 직접 해 보고, 일상으로 이어 갈 수 있습니다.",
  ],
  ["검사 결과를 충분히 설명하고, 변화를 함께 확인하며 오래 곁에 있는 주치의가 되겠습니다.", "당신의 인생 오후를 함께합니다."],
] as const;

export default function AboutPage() {
  const director = photo("about.director");
  return (
    <>
      {/* 1. 상단 타이틀 (TABLE 8) — PageHead 와 같은 틀(컨테이너 선 · h1 · lead · 아래 가는 선). 경로 대신 원문의 작은 머리 '병원 소개' */}
      <header className={`${INNER} pt-12 lg:pt-20`}>
        <div className="flex flex-col items-start gap-5 border-b border-line pb-10 lg:pb-14">
          <p className="text-caption font-bold text-accent">병원 소개</p>
          <h1 className="text-h1 text-primary">
            <span className="block">건강하게 나이 드는 법을,</span>
            <span className="block">한 사람에게 맞춰 설계합니다</span>
          </h1>
          <p className="max-w-text text-lead font-medium text-secondary">{tieDots("가정의학과 전문의 · 항노화 박사가 이끄는 예방의학 · 기능의학 클리닉")}</p>
          <Link href={FIRST_VISIT_HREF} className="btn btn-lg btn-brand mt-2">
            첫 진료 안내 보기
            <Arrow />
          </Link>
        </div>
      </header>

      {/* 2. 웰케어의원 (TABLE 9 · 10) — 왼쪽 제목 4/12 · 오른쪽 본문 8/12(lead 크기). 2026-12-05 G2: 흰 바탕(머리 선 바로 아래라 회색 면을 두지 않음) */}
      <section aria-labelledby="about-clinic">
        <div className={`${INNER} grid gap-8 py-section lg:grid-cols-12 lg:gap-10`}>
          <h2 id="about-clinic" className="text-h2 text-primary lg:col-span-4">
            웰케어의원
          </h2>
          <div className="flex flex-col gap-8 text-lead font-medium text-primary lg:col-span-8">
            {INTRO.map((p, i) => (
              <LineBlock key={i} lines={p} />
            ))}
          </div>
        </div>
      </section>

      {/* 3. 진료 철학 — 왼쪽 제목 · 인용(대표원장 사진과 함께) / 오른쪽 번호 세 줄 (TABLE 11 · 12 · 13) */}
      <section aria-labelledby="about-philosophy" className="bg-sand">
        <div className={`${INNER} grid gap-14 py-section lg:grid-cols-2 lg:gap-20`}>
          <div className="flex flex-col gap-10">
            <div className="flex flex-col gap-3">
              <p className="text-caption font-bold text-accent">진료 철학</p>
              <h2 id="about-philosophy" className="text-h2 text-primary">
                <span className="block">{PHILOSOPHY_TITLE[0]}</span>
                {/* 12-09: 마지막 '의사' 한 단어가 따로 한 줄로 떨어지지 않게 앞줄에 잇는다(글자 · 강조는 그대로) */}
                <span className="block">
                  <span className="text-accent">{PHILOSOPHY_TITLE[1]}</span> {PHILOSOPHY_TITLE[2]}
                </span>
              </h2>
            </div>
            <figure className="flex flex-col gap-5 rounded-card bg-white p-6 sm:flex-row sm:items-start md:p-8">
              <div className="relative aspect-[4/5] w-[120px] shrink-0 md:w-[140px]">
                <Image src={director.src} alt={director.alt} fill sizes="140px" className="object-cover object-top" />
              </div>
              <div className="flex flex-col gap-4">
                <blockquote className="text-large text-primary md:leading-[1.7]">
                  <LineBlock lines={DIRECTOR_QUOTE.lines.map((l, i, all) => `${i === 0 ? "“" : ""}${l}${i === all.length - 1 ? "”" : ""}`)} />
                </blockquote>
                <figcaption className="text-small text-secondary">— {DIRECTOR_QUOTE.by}</figcaption>
              </div>
            </figure>
          </div>
          <ol className="flex flex-col lg:pt-12">
            {PHILOSOPHY_POINTS.map((p) => (
              <li key={p.n} className="grid gap-2 border-t border-line py-7 sm:grid-cols-[56px_minmax(0,1fr)]">
                <span className="text-lead text-accent">{p.n}</span>
                <div className="flex flex-col gap-2">
                  <h3 className="text-h3 text-primary">{p.title}</h3>
                  <p className="text-body-16 text-secondary">{p.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 4. 건강하게 나이 드는 6가지 요소 (TABLE 14 · 15 · 16) */}
      {/* 2026-12-05 G2: 흰 바탕 + paper 카드(진료 철학이 회색 면이라 번갈아), 제목은 SectionHead(링크 없음) 왼쪽 정렬 */}
      <section aria-labelledby="about-six">
        <div className={`${INNER} flex flex-col gap-10 py-section lg:gap-12`}>
          <div className="flex flex-col gap-4">
            <SectionHead id="about-six" title={SIX_TITLE} />
            <p className="max-w-text text-lead font-medium text-secondary">{SIX_LEAD}</p>
          </div>
          <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SIX_ELEMENTS.map((e) => (
              <li key={e.n} className="flex flex-col gap-2 rounded-card bg-paper p-6 md:p-7">
                <span className="text-small font-bold text-accent">{e.n}</span>
                <span lang="en" className="text-small font-semibold text-secondary">
                  {e.en}
                </span>
                <h3 className="text-h3 text-primary">{e.ko}</h3>
                <p className="text-body text-secondary">{e.desc}</p>
              </li>
            ))}
          </ol>
          <p className="text-lead text-accent">{SIX_CLOSING}</p>
        </div>
      </section>

      {/* 5. 진료 키워드 5P (TABLE 17 · 18) — 큰 면(panel) 띠 */}
      <section aria-labelledby="about-5p" className="bg-panel">
        <div className={`${INNER} flex flex-col gap-14 py-section`}>
          <div className="flex flex-col gap-4">
            <p className="text-caption font-bold text-on-panel-accent">{FIVE_P_HEAD}</p>
            <h2 id="about-5p" className="text-h2 text-on-panel">
              {FIVE_P_TITLE.map((l) => (
                <span key={l} className="block">
                  {l}
                </span>
              ))}
            </h2>
          </div>
          <ol className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
            {FIVE_P.map((p) => (
              <li key={p.n} className="flex flex-col gap-3 border-t border-on-panel/30 pt-6">
                <span className="text-small font-bold text-on-panel-accent">{p.n}</span>
                <span lang="en" className="text-small font-semibold text-on-panel-accent">
                  {p.en}
                </span>
                <h3 className="text-h3 text-on-panel md:text-[24px]">{p.ko}</h3>
                <p className="text-body text-on-panel">{p.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
