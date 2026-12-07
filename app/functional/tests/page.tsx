import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Consult from "@/components/Consult";
import DetailFrame from "@/components/DetailFrame";
import { Minus, Plus } from "@/components/ui";
import { FUNCTIONAL } from "@/lib/programs";
import { FEATURED_TESTS, TEST_COUNT, TEST_GROUPS, findTest, type ClinicalTest, type TestImage } from "@/lib/tests";

/* 피그마 "리디자인 · 검사 전체" 314:4604 */

export const metadata: Metadata = {
  title: "임상 검사",
  description:
    "개인맞춤영양을 위한 임상 검사. 자율신경(HRV), 정량적 뇌파(QEEG), 연속혈당측정(CGM), 근감소 검사 등 웰케어클리닉의 기능의학 검사 21가지를 분야별로 안내합니다.",
  alternates: { canonical: "/functional/tests" },
};

/** 피그마 머리말·목록의 좌우 여백 120 (1440 기준). 좁은 화면은 wrap 과 같다 */
const INSET = "mx-auto w-full max-w-[1440px] px-5 md:px-gutter lg:px-[120px]";

/** slug → 프로그램. 이름은 lib/programs 의 짧은 표기 */
function programOf(slug: string) {
  return FUNCTIONAL.find((p) => p.slug === slug);
}

/** 1px 선 안의 사진. 크롭은 흰 바탕에 contain, 정방형 사진은 cover */
function Thumb({ image, sizes, className = "" }: { image: TestImage; sizes: string; className?: string }) {
  return (
    <div className={`relative overflow-hidden bg-white ${className}`}>
      <Image src={image.src} alt={image.alt} fill sizes={sizes} className={image.fit === "cover" ? "object-cover" : "object-contain"} />
    </div>
  );
}

/** 검사 한 항목 — <details> 아코디언 카드. 접혀도 본문은 DOM 에 있다 */
function TestCard({ test, open }: { test: ClinicalTest; open: boolean }) {
  const programs = test.programs.map(programOf).filter((p): p is NonNullable<typeof p> => !!p);
  return (
    <details id={test.id} open={open} className="group card scroll-mt-[calc(var(--header-h)_+_40px)] px-2.5 pb-2.5 pt-1">
      <summary className="flex min-h-[60px] cursor-pointer list-none items-center justify-between gap-4 py-3 pl-4 pr-1.5 [&::-webkit-details-marker]:hidden">
        <h3 className="text-large text-primary">{test.title}</h3>
        <span
          className="flex h-[30px] w-[30px] shrink-0 items-center justify-center rounded-pill bg-ink text-white"
          aria-hidden
        >
          <Plus size={14} className="group-open:hidden" />
          <Minus size={14} className="hidden group-open:block" />
        </span>
      </summary>
      <div className="mt-1 flex flex-col gap-5 px-4 pb-4 pt-3 md:flex-row md:gap-[22px] md:px-[22px] md:py-[18px]">
        {test.image && <Thumb image={test.image} sizes="168px" className="card h-[112px] w-[168px] shrink-0" />}
        <div className="flex min-w-0 flex-1 flex-col gap-2.5">
          <div className="flex flex-col text-body text-secondary">
            {test.body.map((line, i) => (
              <p key={i}>{line}</p>
            ))}
          </div>
          {programs.length > 0 && (
            <p className="text-caption text-accent">
              관련 프로그램 ·{" "}
              {programs.map((p, i) => (
                <span key={p.slug}>
                  {i > 0 && " / "}
                  <Link href={p.href} className="hover:underline">
                    {p.short}
                  </Link>
                </span>
              ))}
            </p>
          )}
        </div>
      </div>
    </details>
  );
}

export default function TestsPage() {
  const featured = FEATURED_TESTS.map((f, i) => {
    const test = findTest(f.id);
    if (!test) return null;
    const image = f.image ?? test.image;
    return { n: String(i + 1).padStart(2, "0"), test, image };
  }).filter((f): f is NonNullable<typeof f> => !!f);

  const toc = TEST_GROUPS.map((g) => ({ id: g.id, label: g.label, count: g.items.length }));

  return (
    <>
      {/* 머리말 */}
      <section className={`${INSET} flex flex-col gap-5 pb-[60px] pt-[96px] lg:pt-[140px]`}>
        <h1 className="text-h1 text-primary">
          개인맞춤영양을 위한
          <br />
          임상 검사
        </h1>
        <p className="max-w-[750px] text-h3 text-secondary">
          가정의학 전문의, 항노화 박사, 영양유전학, 헬시에이징 분야 전문의료진에 의한 1:1 맞춤 진료
        </p>
        <p className="max-w-[750px] text-body text-tertiary">
          강남 헬시에이징 클리닉에선 다양한 임상 데이터를 기반으로 꼭 필요한 영양소를 추천하여 건강을 증진시키고 있습니다.
        </p>
      </section>

      {/* 대표 검사 4 */}
      <section className={`${INSET} pb-[30px] pt-2.5`}>
        <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map(({ n, test, image }) => (
            <li key={test.id}>
              <a href={`#${test.id}`} className="card flex h-full flex-col items-center px-4 pb-2 pt-4 transition-colors hover:border-line-muted">
                {image && <Thumb image={image} sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="h-[212px] w-full" />}
                <div className="flex w-full flex-col items-center gap-2 py-5 text-center">
                  <span className="text-caption text-accent">{n}</span>
                  <span className="text-lead text-primary">{test.title}</span>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </section>

      {/* 목록 — 좌 고정 목차 + 우 분야별 아코디언 */}
      <div className="pb-[96px] pt-[60px] lg:pb-[140px]">
        <DetailFrame
          toc={toc}
          aside={<p className="text-caption text-tertiary">기능의학 검사 {TEST_COUNT}</p>}
          className="lg:px-[120px]"
        >
          <div className="flex flex-col gap-12">
            {TEST_GROUPS.map((g) => (
              <section key={g.id} id={g.id} className="flex scroll-mt-[calc(var(--header-h)_+_40px)] flex-col gap-2.5">
                <h2 className="flex items-baseline gap-2 pb-2.5 text-h3">
                  <span className="text-primary">{g.label}</span>
                  <span className="text-secondary">{g.items.length}</span>
                </h2>
                {g.items.map((t, i) => (
                  <TestCard key={t.id} test={t} open={i === 0} />
                ))}
              </section>
            ))}
          </div>
        </DetailFrame>
      </div>

      <Consult />
    </>
  );
}
