import type { Metadata } from "next";
import Link from "next/link";
import CheckupFrame, { CheckupSection } from "@/components/checkup/Frame";
import { ExpandRow, PriceSlot } from "@/components/blocks";
import { Arrow, KakaoCta } from "@/components/ui";
import { KIDS } from "@/lib/checkups";

/*
 * 웰케어 어린이 검진 — 11-30 요청서 6-2 (TABLE 72~75).
 * 2026-12-09 검진 틀(왼쪽 메뉴 + 사진 띠 제목, 사용자가 준 시안 사이트 모양)로 옮김.
 * 머리말 → 키즈 · 키즈 플러스 · 그로스 카드 셋 → 검사 안내(이름을 누르면 펼침) → 혈액검사 항목 표(키즈 플러스 · 그로스 ○ 비교).
 * 표는 좁은 화면에서 가로로 넘겨 보고, 첫 열(구분)은 고정한다.
 */

export const metadata: Metadata = {
  title: KIDS.title,
  description: KIDS.lead.join(" "),
  alternates: { canonical: "/checkup/kids" },
};

function Mark({ on, label }: { on: boolean; label: string }) {
  return on ? (
    <span role="img" aria-label={`${label} 포함`} className="text-lead text-accent">
      ○
    </span>
  ) : (
    <span className="sr-only">{label} 미포함</span>
  );
}

export default function KidsCheckupPage() {
  return (
    <CheckupFrame slug="kids" title={KIDS.title} lead={KIDS.lead}>
      <section aria-label="어린이 검진 세 가지" className="pt-10 md:pt-14">
        <ol className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {KIDS.tiers.map((t) => (
            <li key={t.n} className="flex flex-col rounded-card border border-line bg-white p-6 md:p-7">
              <p className="flex flex-wrap items-baseline gap-x-2.5 text-body text-secondary">
                <span className="font-[family-name:var(--font-en)] font-bold tabular-nums text-accent">{t.n}</span>
                {t.target}
              </p>
              <h2 className="mt-2 border-b border-line pb-4 text-[22px] font-bold leading-[1.4] tracking-[-0.03em] text-primary">{t.name}</h2>
              <ul className="flex flex-1 flex-col gap-2 py-5 text-body text-primary">
                {t.tests.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
              {t.cost.length > 0 ? (
                <PriceSlot prices={t.cost} className="border border-line" />
              ) : (
                <p className="border-t border-dashed border-line pt-4 text-body text-secondary">비용 · 상담 시 안내</p>
              )}
            </li>
          ))}
        </ol>
      </section>

      <CheckupSection id="kids-guide-title" title="검사 안내" rule>
        {KIDS.guide.map((g) => (
          <ExpandRow key={g.name} title={g.name}>
            <p>{g.desc}</p>
          </ExpandRow>
        ))}
      </CheckupSection>

      <CheckupSection id="kids-blood-title" title="혈액검사 항목" desc="키즈 플러스 · 그로스 검진" rule>
        <div className="relative overflow-x-auto" tabIndex={0} role="region" aria-labelledby="kids-blood-title">
          <table className="w-full min-w-[640px] border-collapse text-left">
            <thead>
              <tr className="border-b border-ink text-body text-primary">
                <th scope="col" className="sticky left-0 w-[170px] bg-white px-3 py-4 font-bold">
                  구분
                </th>
                <th scope="col" className="px-3 py-4 font-bold">
                  항목
                </th>
                <th scope="col" className="w-[110px] px-3 py-4 text-center font-bold">
                  키즈 플러스
                </th>
                <th scope="col" className="w-[110px] px-3 py-4 text-center font-bold">
                  그로스
                </th>
              </tr>
            </thead>
            <tbody>
              {KIDS.blood.map((r) => (
                <tr key={r.group} className="border-b border-line text-body">
                  <th scope="row" className="sticky left-0 bg-white px-3 py-3.5 font-semibold text-primary">
                    {r.group}
                  </th>
                  <td className="px-3 py-3.5 text-secondary">{r.items}</td>
                  <td className="px-3 py-3.5 text-center">
                    <Mark on={r.plus} label="키즈 플러스" />
                  </td>
                  <td className="px-3 py-3.5 text-center">
                    <Mark on={r.growth} label="그로스" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/consult/first-visit" className="btn btn-lg">
            첫 진료 안내 보기
            <Arrow />
          </Link>
          <KakaoCta>카카오톡 상담</KakaoCta>
        </div>
      </CheckupSection>
    </CheckupFrame>
  );
}
