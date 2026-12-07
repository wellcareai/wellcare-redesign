import type { Metadata } from "next";
import { BandHead, ExpandRow, ReserveButtons, TierCard } from "@/components/blocks";
import { KIDS } from "@/lib/checkups";

/*
 * 웰케어 어린이 검진 — 11-30 요청서 6-2 (TABLE 72~75).
 * 머리말 → 키즈 · 키즈 플러스 · 그로스 카드 셋 → 검사 안내(이름을 누르면 펼침) → 혈액검사 항목 표(키즈 플러스 · 그로스 ○ 비교).
 * 표는 좁은 화면에서 가로로 넘겨 보고, 첫 열(구분)은 고정한다.
 */

export const metadata: Metadata = {
  title: KIDS.title,
  description: KIDS.lead.join(" "),
  alternates: { canonical: "/checkup/kids" },
};

const INNER = "wrap";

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
    <>
      <BandHead eyebrow="웰케어 검진 프로그램" lines={[KIDS.title]} desc={KIDS.lead} />

      <section aria-label="어린이 검진 세 가지" className={`${INNER} py-section`}>
        <ol className="grid gap-5 md:grid-cols-3">
          {KIDS.tiers.map((t) => (
            <li key={t.n}>
              <TierCard n={t.n} name={t.name} target={t.target} tests={t.tests} cost={t.cost} />
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="kids-guide" className="bg-sand">
        <div className={`${INNER} flex flex-col gap-8 py-section`}>
          <h2 id="kids-guide" className="text-h2 text-primary">
            검사 안내
          </h2>
          <div className="border-t border-line">
            {KIDS.guide.map((g) => (
              <ExpandRow key={g.name} title={g.name}>
                <p>{g.desc}</p>
              </ExpandRow>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="kids-blood" className={`${INNER} flex flex-col gap-8 py-section`}>
        <h2 id="kids-blood" className="text-h2 text-primary">
          혈액검사 항목 (키즈 플러스 · 그로스)
        </h2>
        <div className="overflow-x-auto rounded-card border border-line" tabIndex={0} role="region" aria-labelledby="kids-blood">
          <table className="w-full min-w-[640px] border-collapse text-left">
            <thead className="bg-paper">
              <tr className="text-caption text-secondary">
                <th scope="col" className="sticky left-0 w-[180px] bg-paper px-4 py-3 font-semibold">
                  구분
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  항목
                </th>
                <th scope="col" className="w-[110px] px-4 py-3 text-center font-semibold">
                  키즈 플러스
                </th>
                <th scope="col" className="w-[110px] px-4 py-3 text-center font-semibold">
                  그로스
                </th>
              </tr>
            </thead>
            <tbody>
              {KIDS.blood.map((r) => (
                <tr key={r.group} className="border-t border-line text-body">
                  <th scope="row" className="sticky left-0 bg-white px-4 py-3.5 font-semibold text-primary">
                    {r.group}
                  </th>
                  <td className="px-4 py-3.5 text-secondary">{r.items}</td>
                  <td className="px-4 py-3.5 text-center">
                    <Mark on={r.plus} label="키즈 플러스" />
                  </td>
                  <td className="px-4 py-3.5 text-center">
                    <Mark on={r.growth} label="그로스" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <ReserveButtons firstVisit className="pt-4" />
      </section>
    </>
  );
}
