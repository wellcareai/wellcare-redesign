import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHead from "@/components/PageHead";
import { PriceSlot } from "@/components/blocks";
import { Arrow, SectionHead } from "@/components/ui";
import { TEST_ITEMS, careUsing, findTestItem } from "@/lib/care";
import { findProgram } from "@/lib/programs";

/*
 * 검사 상세 — 2026-12-04 요청서 2-3("펼쳐지거나 상세로 이동") · 2-7(영문 주소 예: /tests/gut-microbiome).
 * 내용은 content/data/test-items.json 의 칸만: 검사 방법 · 준비 사항 · 결과 안내 · 비용(값이 있을 때만).
 * '무엇을 보나요'는 진료 분야 원고마다 문장이 달라, 이 검사를 쓰는 진료 분야 쪽과 함께 그 쪽 원문을 그대로 보인다.
 * 목록 쪽(/tests)은 없다 — next.config.ts 에서 /functional 로 영구 이동.
 */

/** 본문이 서버 HTML 로 통째로 나와야 한다 (네이버 크롤러) */
export const instant = false;

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return TEST_ITEMS.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = findTestItem(slug);
  if (!item) return {};
  const first = careUsing(slug)[0];
  return { title: item.name, description: first ? `${item.name} — ${first.desc}` : item.name, alternates: { canonical: `/tests/${slug}` } };
}

export default async function TestPage({ params }: Props) {
  const { slug } = await params;
  const item = findTestItem(slug);
  if (!item) notFound();

  const detail = [
    { label: "검사 방법", text: item.how },
    { label: "준비 사항", text: item.prep },
    { label: "결과 안내", text: item.result },
  ].filter((d) => d.text.trim());
  const uses = careUsing(slug)
    .map((u) => ({ ...u, program: findProgram(u.slug) }))
    .filter((u) => u.program);

  return (
    <>
      <PageHead crumbs={[{ label: "진료 분야", href: "/functional" }, { label: item.name }]} title={item.name} />

      {/* 2026-12-05 G2: 컨테이너 왼쪽 선 + 단 860 (옛 1080 가운데 단) */}
      <div className="wrap pb-section">
        <div className="flex max-w-[860px] flex-col gap-12">
        {uses.length > 0 && (
          <section aria-labelledby="test-what" className="flex flex-col gap-5">
            <SectionHead id="test-what" title="무엇을 보나요" />
            <ul className="flex flex-col border-t border-line">
              {uses.map((u) => (
                <li key={u.slug} className="grid gap-2 border-b border-line py-5 md:grid-cols-[260px_minmax(0,1fr)] md:gap-8">
                  <Link href={`${u.program!.href}#test-${slug}`} className="inline-flex items-start gap-2 text-large font-semibold text-accent hover:underline hover:underline-offset-4">
                    {u.program!.name}
                    <Arrow className="mt-1.5" />
                  </Link>
                  <p className="text-body-16 text-secondary">{u.desc}</p>
                </li>
              ))}
            </ul>
          </section>
        )}

        {detail.length > 0 && (
          <dl className="flex flex-col gap-5 rounded-card bg-paper p-6 md:p-8">
            {detail.map((d) => (
              <div key={d.label} className="flex flex-col gap-1">
                <dt className="text-caption font-semibold text-accent">{d.label}</dt>
                <dd className="text-body-16 text-primary">{d.text}</dd>
              </div>
            ))}
          </dl>
        )}

        <PriceSlot prices={item.cost} title="비용" className="max-w-[560px]" />
        </div>
      </div>

    </>
  );
}
