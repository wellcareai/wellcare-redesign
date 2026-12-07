import type { Metadata } from "next";
import Image from "next/image";
import Consult from "@/components/Consult";

/* 피그마 "리디자인 · 웰케어 소개" 314:3583 의 사회공헌 절 (314:3836) 을 한 쪽으로 */

export const metadata: Metadata = {
  title: "웰케어 사회공헌",
  description:
    "웰케어클리닉은 러빙핸즈와 함께 한부모, 조부모 가정 청소년을 위한 정서 지원 멘토링 후원사업을 이어가고 있습니다.",
};

/** 피그마 본문 폭 1200 — 좌우 120 (태블릿 40, 모바일 20) */
const INNER = "mx-auto w-full max-w-[1440px] px-5 md:px-gutter lg:px-[120px]";

export default function CommunityPage() {
  return (
    <>
      {/* 머리 — 소개 쪽 철학 절과 같은 구성: 라벨 → H1 / 우측 리드 */}
      <section className={`${INNER} grid gap-10 pb-16 pt-20 lg:grid-cols-[450px_1fr] lg:gap-0 lg:pb-20 lg:pt-[140px]`}>
        <div className="flex flex-col gap-6">
          <Label>웰케어 스토리</Label>
          <h1 className="text-h1 text-primary lg:w-[400px]">웰케어 사회공헌</h1>
        </div>
        <div className="flex flex-col gap-5 text-h3 lg:pt-[42px]">
          <p className="text-accent">러빙핸즈 X WellCare Clinic</p>
          <p className="text-primary">
            웰케어클리닉은 공동의 사회 발전과 더 나은 미래를 위해 사회 공헌 활동에도 노력을 아끼지 않습니다.
          </p>
        </div>
      </section>

      {/* 본문 — 좌 450 라벨 / 우 750 */}
      <section id="community" className={`${INNER} flex flex-col gap-10 pb-24 pt-10 lg:flex-row lg:gap-0 lg:pb-[140px]`}>
        {/* 왼쪽 450 은 비워 둔다 — 여기 있던 "웰케어 사회공헌 / 러빙핸즈 X WellCare Clinic" 은 바로 위 머리말과 같은 말이었다 (2026-11-27 병원 검토) */}
        <div className="hidden lg:block lg:w-[450px] lg:shrink-0" aria-hidden />
        <div className="flex flex-col gap-7 lg:w-[750px]">
          <p className="text-h3 text-primary">
            웰케어클리닉은 어려운 환경에서 자라가고 있는
            <br className="hidden md:block" /> 한부모가정 청소년들을 위한 행복 나눔을 실천하고 있습니다.
          </p>
          <p className="text-body text-secondary">
            웰케어클리닉은 러빙핸즈와 함께 정서 지원 멘토링 후원사업이라는 장기간 프로젝트를 통해 한부모, 조부모 가정
            아이들의 멘토가 되어 더 많은 아이들이 미소 지을 수 있도록 노력하고 있습니다.
          </p>
          <div className="relative aspect-[750/547] w-full">
            <Image
              src="/photos/about/love-kim.jpg"
              alt="러빙핸즈 후원 활동 중인 김경철 대표원장"
              fill
              priority
              sizes="(min-width: 1024px) 750px, 100vw"
              className="object-cover"
            />
          </div>
          <blockquote className="flex flex-col gap-2.5 border-l-2 border-brand pl-5">
            <p className="text-large text-primary">
              작은 관심과 사랑의 손길 한번으로도
              <br />
              우리 아이들의 하루가 행복해질 수 있습니다.
            </p>
            <p className="text-body text-secondary">
              마음을 나누는 것이 꼭 거창할 필요는 없을 것입니다. 건강한 오후의 삶을 위한 의료적인 노력만큼 꿈을 꿀 수 있는
              오전의 행복한 삶을 응원하는 것 또한 더 나은 세상을 만들어갈 수 있는 바탕이 되리라 믿습니다.
            </p>
            <footer className="text-caption text-tertiary">가정의학과 전문의 | 노화과학 박사 김경철 대표원장</footer>
          </blockquote>
          <div className="card flex flex-col gap-5 px-6 py-6 md:flex-row md:items-center md:gap-7 md:px-7">
            <div className="relative h-[43px] w-[160px] shrink-0">
              <Image src="/photos/about/love-logo.jpg" alt="러빙핸즈" fill sizes="160px" className="object-contain" />
            </div>
            <div className="flex flex-col gap-1.5 text-small">
              <p className="text-accent">Loving Hands · 러빙핸즈 소개</p>
              <p className="text-secondary">
                한 명의 아동·청소년을 끝까지 돕자 라는 마음을 품고, 한부모, 조부모 가정의 청소년 멘티와 동성의 성인 멘토가
                1:1로 만나 4~10년간의 장기간(멘티가 고등학교 졸업까지) 정서지원 멘토링을 하고 있는 청소년 멘토링전문
                사회복지NGO &lsquo;러빙핸즈&rsquo; 입니다.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Consult />
    </>
  );
}

/** 5px 브랜드 점 + 12px 라벨 (피그마 "섹션 라벨") */
function Label({ children }: { children: string }) {
  return (
    <p className="flex items-center gap-2 text-label text-secondary">
      <span className="size-[5px] shrink-0 rounded-pill bg-brand" aria-hidden />
      {children}
    </p>
  );
}
