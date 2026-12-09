import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import JsonLd from "@/components/JsonLd";
import PageHead from "@/components/PageHead";
import Toc, { type TocItem } from "@/components/Toc";
import { Checklist, ExpandRow, LineBlock, PriceSlot, TestTable, type TestRow } from "@/components/blocks";
import { Arrow } from "@/components/ui";
import { findTestItem, getCare, type CareDoc } from "@/lib/care";
import { photoOrNone } from "@/lib/photos";
import { FUNCTIONAL, findProgram, type Program } from "@/lib/programs";
import { faqJsonLd } from "@/lib/schema";

/*
 * 진료 분야 여섯 — 2026-12-04 11-30 병원 요청서 5-1 (TABLE 24·25·26). 원고는 content/care/<slug>.json 만 읽는다.
 * 순서: 제목 → 한 줄 설명 → 이런 증상이 있으신가요? → 알아보기 → 진단과 치료(검사 표 · 기능의학적 접근) → 관련 특수 프로그램
 *       → 자주 묻는 질문 → 진료 흐름 + 버튼 셋.
 * 2026-12-09 병원 회의(만성피로 기준, 여섯 쪽 공통): 맨 위 대표 사진(photos.json care.<slug>, 관리자 사진 바꾸기 · 비면 안 그림) → 제목 · 글,
 *       진단과 치료 안에 원장님 유튜브 영상(원고 youtube, 비면 안 그림), 관련 특수 프로그램은 관리 쪽에서 고른다. 아래 "뺀 것"의 사진 전부는 이것으로 대체.
 * 뺀 것(TABLE 24): 사진 전부, 경로 표시, 상단 문구, 첫 화면 카카오 · 전화 버튼, 정보 바, '소개' 절, 적용 대상 목록,
 *       함께 볼 프로그램 카드, TMS · 영양주사 반복 절, 대표원장 사진 · 원장님 한마디.
 */

/** 본문이 서버 HTML 로 통째로 나와야 한다 (네이버 크롤러). 스트리밍 셸 대신 막고 렌더링한다 */
export const instant = false;

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return FUNCTIONAL.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const program = FUNCTIONAL.find((p) => p.slug === slug);
  const doc = getCare(slug);
  if (!program || !doc) return {};
  return { title: program.name, description: doc.lead.join(" "), alternates: { canonical: program.href } };
}

/** 유튜브 주소 · id → 영상 id (못 읽으면 빈 값) */
function youtubeId(v: string): string {
  const s = v.trim();
  if (!s) return "";
  const m = s.match(/(?:youtu\.be\/|[?&]v=|\/embed\/|\/shorts\/|\/live\/)([\w-]{11})/);
  if (m) return m[1];
  return /^[\w-]{11}$/.test(s) ? s : "";
}

/** 검사 표 한 줄 — 이 쪽의 '무엇을 보나요' + 공용 검사 항목의 방법 · 준비 사항 · 결과 안내 · 비용 */
function testRows(doc: CareDoc): TestRow[] {
  return doc.tests.map(({ test, desc }) => {
    const item = findTestItem(test);
    const detail = item
      ? [
          { label: "검사 방법", text: item.how },
          { label: "준비 사항", text: item.prep },
          { label: "결과 안내", text: item.result },
        ].filter((d) => d.text.trim())
      : [];
    return { slug: test, name: item?.name ?? test, desc, detail, cost: item?.cost ?? [], href: item ? `/tests/${item.slug}` : undefined };
  });
}

/*
 * 한 구간 — 2026-12-05 G2: 흰 바탕 하나(회색/흰 면 교대 없음). 구간 사이 여백 96(모바일 64), 구간 제목(h2) 위 가는 선.
 * 첫 구간은 PageHead 아래 선이 이미 있어 위 선을 긋지 않는다.
 */
function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="flex scroll-mt-[calc(var(--header-h)_+_24px)] flex-col gap-8 border-t border-line pt-8 first:border-t-0 first:pt-0">
      <h2 id={`${id}-title`} className="text-h2 text-primary">
        {title}
      </h2>
      {children}
    </section>
  );
}

export default async function FunctionalDetail({ params }: Props) {
  const { slug } = await params;
  const program = FUNCTIONAL.find((p) => p.slug === slug);
  const doc = getCare(slug);
  if (!program || !doc) notFound();

  const hero = photoOrNone(`care.${slug}`);
  const video = youtubeId(doc.youtube ?? "");
  const related = doc.related.map(findProgram).filter((p): p is Program => !!p);
  // 2026-12-06 대표 "중복 내용 점검 후 전체 지워": 답 문장이 모두 위 검사 표(방법 · 준비 · 결과)에 이미 있는 질문은 뺀다(원고는 그대로)
  const shown = new Set(testRows(doc).flatMap((r) => r.detail.map((d) => d.text.trim())));
  const faq = doc.faq.filter((f) => !f.answer.every((a) => shown.has(a.trim())));
  // 목차 — 실제 있는 구간만, 이름은 구간 제목 그대로
  const toc: TocItem[] = [
    doc.symptoms.length > 0 && { id: "symptoms", label: "이런 증상이 있으신가요?" },
    doc.learn.length > 0 && { id: "learn", label: "알아보기" },
    { id: "care", label: "진단과 치료" },
    faq.length > 0 && { id: "faq", label: "자주 묻는 질문" },
  ].filter((t): t is TocItem => !!t);

  return (
    <>
      {faq.length > 0 && <JsonLd data={faqJsonLd(faq)} />}

      {/* 대표 사진 — 메인처럼 화면 폭 사진을 먼저, 글은 그 아래 */}
      {hero && (
        <div className="media-flat relative h-[52vw] max-h-[520px] min-h-[220px] w-full overflow-hidden bg-paper">
          <Image src={hero.src} alt={hero.alt} fill priority sizes="100vw" className="object-cover object-[center_25%]" />
        </div>
      )}

      {/* 제목 + 한 줄 설명 — 경로 표시는 TABLE 24 에서 뺐다 */}
      <PageHead title={program.name} desc={<LineBlock lines={doc.lead} className="[&>span:first-child]:text-primary" />} />

      {/* PC(1024 이상) 2열: 왼쪽 240 목차(sticky) + 오른쪽 본문 최대 760. 모바일은 목차 없이 한 단 */}
      <div className="wrap pb-section lg:grid lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-16">
        <aside className="hidden lg:block">
          <Toc items={toc} className="sticky top-[calc(var(--header-h)_+_40px)]" />
        </aside>
        <div className="flex min-w-0 max-w-text flex-col gap-16 lg:gap-24">
          {doc.symptoms.length > 0 && (
            <Section id="symptoms" title="이런 증상이 있으신가요?">
              <Checklist items={doc.symptoms} />
            </Section>
          )}

          {doc.learn.length > 0 && (
            <Section id="learn" title="알아보기">
              <div className="flex flex-col gap-10">
                {doc.learn.map((b) => (
                  <div key={b.heading} className="flex flex-col gap-3">
                    <h3 className="text-h3 text-primary">{b.heading}</h3>
                    <LineBlock lines={b.body} className="text-body-16 text-secondary" />
                  </div>
                ))}
              </div>
            </Section>
          )}

          <Section id="care" title="진단과 치료">
            <div className="flex flex-col gap-4">
              <h3 className="text-h3 text-primary">기능의학 검사 항목</h3>
              <TestTable rows={testRows(doc)} />
            </div>
            <div className="flex flex-col gap-4 pt-6">
              <h3 className="text-h3 text-primary">기능의학적 접근</h3>
              <ol className="flex flex-col">
                {doc.approach.map((a, i) => (
                  <li key={a.title} className="grid gap-2 border-t border-line py-5 sm:grid-cols-[40px_minmax(0,1fr)]">
                    <span className="text-lead text-accent">{i + 1}.</span>
                    <div className="flex flex-col gap-2">
                      <h4 className="text-lead text-primary">{a.title}</h4>
                      <LineBlock lines={a.body} className="text-body-16 text-secondary" />
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            {video && (
              <div className="flex flex-col gap-4 pt-6">
                <h3 className="text-h3 text-primary">원장님 영상</h3>
                <div className="relative aspect-video w-full overflow-hidden rounded-[14px] bg-paper">
                  <iframe
                    src={`https://www.youtube-nocookie.com/embed/${video}`}
                    title={`${program.name} — 원장님 영상`}
                    loading="lazy"
                    allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    className="absolute inset-0 h-full w-full border-0"
                  />
                </div>
              </div>
            )}
            {related.length > 0 && (
              <p className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line pt-6 text-body-16">
                <span className="font-semibold text-primary">관련 특수 프로그램</span>
                {related.map((p) => (
                  <Link key={p.slug} href={p.href} className="inline-flex items-center gap-1.5 font-semibold text-accent underline-offset-4 hover:underline">
                    {p.name}
                    <Arrow />
                  </Link>
                ))}
              </p>
            )}
            <PriceSlot prices={doc.cost} />
          </Section>

          {faq.length > 0 && (
            <Section id="faq" title="자주 묻는 질문">
              <div className="border-t border-line">
                {faq.map((f) => (
                  <ExpandRow key={f.question} title={f.question}>
                    <LineBlock lines={f.answer} />
                  </ExpandRow>
                ))}
              </div>
            </Section>
          )}
        </div>
      </div>

    </>
  );
}
