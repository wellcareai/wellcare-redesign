import type { Metadata } from "next";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import { FaqBand, SpecialMain, specialFaq } from "@/components/ProgramBody";
import { PriceSlot } from "@/components/blocks";
import { DetailHero, SummaryBar } from "@/components/program/frame";
import { getProgram } from "@/lib/content";
import { photoOrNone } from "@/lib/photos";
import { SPECIAL_FAQ_DUP, SUMMARY } from "@/lib/program-extras";
import { SPECIAL } from "@/lib/programs";
import { faqJsonLd } from "@/lib/schema";

/*
 * 특수 프로그램 넷 — 11/16 상세 공통 틀(`components/program/frame.tsx`) + 2026-12-04 11-30 요청서 7.
 * 첫 화면(장비 실사진, programs/site) → 요약 4칸 → 소개 → 이런 분께 → 진행 과정 → 자세히 알아보기(작용 원리 · 특징 · 확인 사항, 접힘)
 * → 자주 묻는 질문(접힘, FAQPage JSON-LD) → 비용(값이 있을 때만). 진료 흐름 띠는 2026-12-06 진행 과정과 겹쳐 뺐다.
 * 뺀 것: 원장님 한마디, 함께 보면 좋은 프로그램 카드, 예약 안내 띠, 프로그램 사이 띠. 영양주사 표는 원장님 확인 전이라 어디에도 없다.
 */

/** 본문이 서버 HTML 로 통째로 나와야 한다 (네이버 크롤러). 스트리밍 셸 대신 막고 렌더링한다 */
export const instant = false;

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return SPECIAL.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const program = SPECIAL.find((p) => p.slug === slug);
  if (!program) return {};
  return { title: program.name, description: program.summary, alternates: { canonical: program.href } };
}

export default async function SpecialDetail({ params }: Props) {
  const { slug } = await params;
  const program = SPECIAL.find((p) => p.slug === slug);
  if (!program) notFound();

  const doc = getProgram(slug);
  // 본문과 겹치는 문답은 뺀다(SPECIAL_FAQ_DUP, 2026-12-06) — 화면 · FAQ 구조화 데이터 모두
  const faq = specialFaq(doc).filter((q) => !(SPECIAL_FAQ_DUP[slug] ?? []).includes(q.question));

  return (
    <>
      {faq.length > 0 && <JsonLd data={faqJsonLd(faq)} />}
      <DetailHero program={program} group="특수 프로그램" lead={[program.summary]} photo={photoOrNone(`special.${slug}`)} />
      <SummaryBar cells={SUMMARY[slug] ?? []} />
      <SpecialMain doc={doc} />
      <FaqBand items={faq} tone="sand" />
      {program.cost?.some((c) => c.value.trim()) && (
        <div className="wrap py-14">
          <PriceSlot prices={program.cost} title="비용" className="max-w-[560px]" />
        </div>
      )}
    </>
  );
}
