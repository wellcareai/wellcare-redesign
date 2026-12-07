import type { Metadata } from "next";
import { BandHead, ReserveButtons, TierCard } from "@/components/blocks";
import { ADULT } from "@/lib/checkups";

/*
 * 웰케어 성인 검진 — 11-30 요청서 6-1 (TABLE 71). 카드 넷을 PC 에서 가로로 나란히(모바일 세로).
 * 둘째 카드부터는 앞 단계 한 줄('스탠다드 전체') + '+ 추가 검사'만 보여 비교하기 쉽게 한다. 비용 칸은 값이 있을 때만.
 */

export const metadata: Metadata = {
  title: ADULT.title,
  description: ADULT.tiers.map((t) => `${t.name}: ${t.desc}`).join(" "),
  alternates: { canonical: "/checkup/adult" },
};

export default function AdultCheckupPage() {
  return (
    <>
      <BandHead eyebrow="웰케어 검진 프로그램" lines={[ADULT.title]} />
      <section aria-label="성인 검진 네 단계" className="wrap flex flex-col items-center gap-12 py-section">
        <ol className="grid w-full max-w-[1320px] gap-5 md:grid-cols-2 lg:grid-cols-4">
          {ADULT.tiers.map((t) => (
            <li key={t.n}>
              <TierCard n={t.n} name={t.name} en={t.en} base={t.base} tests={t.tests} desc={t.desc} cost={t.cost} />
            </li>
          ))}
        </ol>
        <ReserveButtons firstVisit />
      </section>
    </>
  );
}
