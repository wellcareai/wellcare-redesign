import type { Metadata } from "next";
import Link from "next/link";
import CheckupFrame, { CheckupSection } from "@/components/checkup/Frame";
import { PriceSlot, tieDots } from "@/components/blocks";
import { Arrow, KakaoCta } from "@/components/ui";
import { ADULT } from "@/lib/checkups";

/*
 * 웰케어 검진 — 2026-12-09 사용자가 준 시안 사이트 모양 · 내용(병원 확인 대기).
 * 검진 틀(CheckupFrame) → 기본 검진(번호 붙은 네 칸, 위 굵은 선 · 칸 사이 가는 선) → 추가 검진 패키지(둥근 선 카드, 3열)
 * → [첫 진료 안내 보기] · [카카오톡 상담] + 비용 한 줄. 값은 content/data/checkups.json(관리 쪽에서 고침).
 * 시안의 '검사 프로그램 자세히 보기' 버튼은 그 쪽(/tests)이 없어 첫 진료 안내로 이었다.
 */

export const metadata: Metadata = {
  title: ADULT.title,
  description: `${ADULT.lead.join(" ")} ${ADULT.basic.title}: ${ADULT.basic.steps.map((s) => s.name).join(" · ")}. ${ADULT.plus.title}: ${ADULT.plus.packages.map((p) => p.name).join(", ")}.`,
  alternates: { canonical: "/checkup/adult" },
};

export default function AdultCheckupPage() {
  const { basic, plus } = ADULT;
  return (
    <CheckupFrame slug="adult" title={ADULT.title} lead={ADULT.lead}>
      <CheckupSection id="basic-title" title={basic.title} desc={basic.desc} rule>
        <ol className="grid md:grid-cols-2 xl:grid-cols-4">
          {basic.steps.map((s, i) => (
            <li key={s.name} className="flex flex-col gap-2 border-b border-line py-7 md:px-6 md:[&:nth-child(odd)]:pl-0 md:[&:nth-child(even)]:border-l xl:border-b-0 xl:border-l xl:px-5 xl:first:border-l-0 xl:first:pl-0 xl:[&:nth-child(odd)]:pl-5 xl:first:[&:nth-child(odd)]:pl-0">
              <span className="font-[family-name:var(--font-en)] text-[16px] font-bold tabular-nums text-accent">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="text-[20px] font-bold leading-[1.4] tracking-[-0.03em] text-primary">{s.name}</h3>
              <p className="text-body leading-[1.75] text-secondary">{tieDots(s.desc)}</p>
            </li>
          ))}
        </ol>
      </CheckupSection>

      <CheckupSection id="plus-title" title={plus.title} desc={plus.desc}>
        <ul className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {plus.packages.map((p) => (
            <li key={p.name} className="flex flex-col rounded-card border border-line bg-white p-6 md:p-7">
              <h3 className="text-[20px] font-bold leading-[1.4] tracking-[-0.03em] text-primary">{p.name}</h3>
              <p className="mt-1 text-body text-secondary">{p.when}</p>
              <ul className="mt-5 flex flex-col gap-2 border-t border-line pt-5 text-body text-primary">
                {p.tests.map((t) => (
                  <li key={t} className="flex gap-2">
                    <span aria-hidden className="text-accent">
                      ·
                    </span>
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/consult/first-visit" className="btn btn-lg">
            첫 진료 안내 보기
            <Arrow />
          </Link>
          <KakaoCta>카카오톡 상담</KakaoCta>
        </div>
        <PriceSlot prices={ADULT.cost} title="비용" className="mt-6 max-w-[560px] border border-line" />
        {ADULT.cost.length === 0 && ADULT.costNote && <p className="mt-4 text-body text-secondary">{ADULT.costNote}</p>}
      </CheckupSection>
    </CheckupFrame>
  );
}
