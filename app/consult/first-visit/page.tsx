import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import PageHead from "@/components/PageHead";
import { DotList, ExpandRow, LineBlock, ReserveButtons, STEP_ICONS } from "@/components/blocks";
import { SectionHead } from "@/components/ui";
import { getCare } from "@/lib/care";
import { HOURS } from "@/lib/clinic";
import { FIRST_VISIT_STEPS } from "@/lib/first-visit";
import { faqJsonLd } from "@/lib/schema";

/*
 * 첫 진료 안내 — 2026-12-04 11-30 요청서 8-1 (TABLE 78).
 * 세로 5단계(아이콘 · 번호 · 제목 · 설명 · 준비물) → 방문 전 꼭 확인하세요 카드 넷 → 자주 묻는 질문(진료 분야 원고 재사용) → 예약 버튼 둘.
 * 단계 설명은 TABLE 78 '내용' 칸을 문장으로만 다듬었다(사실을 더하지 않음, 병원 확정 원고가 오면 바꾼다).
 * 준비물은 원문에 있는 2단계에만. 소요 시간 · 결과 받는 방법은 병원 원고가 필요하다.
 */

export const metadata: Metadata = {
  title: "첫 진료 안내",
  description: "웰케어클리닉 첫 진료는 예약 → 방문 준비 → 첫 상담 → 검사 → 결과 상담 · 관리 계획 순서로 진행합니다. 진료시간과 방문 전 확인할 것, 자주 묻는 질문.",
  alternates: { canonical: "/consult/first-visit" },
};

/** 단계 원고는 lib/first-visit.ts 한 곳 — 홈 '첫 진료 안내' 도 같은 것을 읽는다 */
const STEPS = FIRST_VISIT_STEPS;

/** 진료 분야 원고의 자주 묻는 질문 중 첫 진료와 관련된 것 — 원문 그대로 다시 쓴다 */
const FAQ_PICKS: [slug: string, question: string][] = [
  ["fatigue", "건강검진 결과가 정상인데도 검사가 필요할까요?"],
  ["gut", "내시경 결과가 정상인데도 검사가 필요할까요?"],
  ["stress", "지금 먹고 있는 수면제나 약은 어떻게 하나요?"],
  ["glycation", "지금 먹는 영양제는 어떻게 하나요?"],
  ["gut", "마이크로바이옴 검사는 어떻게 하나요?"],
];

const FAQ = FAQ_PICKS.flatMap(([slug, q]) => getCare(slug)?.faq.filter((f) => f.question === q) ?? []);

/** 사이트 컨테이너(2026-12-05 G2: 옛 1080 가운데 단 → wrap, PageHead 와 같은 왼쪽 선) */
const INNER = "wrap";

export default function FirstVisitPage() {
  const qeeg = getCare("stress")?.faq.find((f) => f.question === "뇌파 검사는 어떻게 하나요?");
  return (
    <>
      <JsonLd data={faqJsonLd(FAQ)} />
      <PageHead crumbs={[{ label: "첫 진료 안내" }]} title="첫 진료 안내" />

      {/*
       * 세로 5단계 — 2026-12-05 G2: 왼쪽 번호(01~05, 16 · 700 · accent — 2026-12-06 언슬롭: 장식용 큰 숫자 36 을 홈 단계 줄과 같은 작은 번호로) + 선 아이콘(원 배경 없음) / 오른쪽 제목 · 설명 · 준비물.
       * 단계 사이 가는 선, 컨테이너 왼쪽 정렬, 단 860. PageHead 선 바로 아래라 첫 단계는 위 선을 긋지 않는다.
       */}
      <section aria-label="첫 진료 다섯 단계" className={`${INNER} pb-section`}>
        <ol className="flex max-w-[860px] flex-col border-b border-line">
          {STEPS.map((s, i) => (
            <li key={s.title} className="grid grid-cols-[64px_minmax(0,1fr)] gap-5 border-t border-line py-8 first:border-t-0 first:pt-0 md:grid-cols-[96px_minmax(0,1fr)] md:gap-8">
              <div className="flex flex-col gap-3 md:flex-row md:items-start md:gap-4">
                <span className="text-body font-bold tabular-nums text-accent md:pt-1">{String(i + 1).padStart(2, "0")}</span>
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden className="shrink-0 text-accent md:mt-1">
                  {STEP_ICONS[s.icon]}
                </svg>
              </div>
              <div className="flex flex-col gap-2">
                <h2 className="text-h3 text-primary">{s.title}</h2>
                <p className="text-body-16 text-secondary">{s.desc}</p>
                {s.bring && (
                  <p className="mt-1 flex flex-wrap gap-x-3 text-body text-primary">
                    <span className="font-semibold text-accent">준비물</span>
                    <span><DotList text={s.bring} /></span>
                  </p>
                )}
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* 방문 전 꼭 확인하세요 — 카드 넷 */}
      <section aria-labelledby="before-visit" className="bg-sand">
        <div className={`${INNER} flex flex-col gap-8 py-section`}>
          <SectionHead id="before-visit" title="방문 전 꼭 확인하세요" />
          <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            <li className="flex flex-col gap-3 rounded-card bg-white p-6 md:p-7">
              <h3 className="text-h3 text-primary">진료시간</h3>
              <dl className="flex flex-col gap-1.5">
                {HOURS.map((h) => (
                  <div key={h.label} className="flex flex-wrap justify-between gap-x-4 text-body-16">
                    <dt className="text-secondary">{h.label}</dt>
                    <dd className="font-semibold text-primary">{h.value}</dd>
                  </div>
                ))}
              </dl>
            </li>
            <li className="flex flex-col gap-3 rounded-card bg-white p-6 md:p-7">
              <h3 className="text-h3 text-primary">소요 시간</h3>
              <p className="text-body-16 text-secondary">예약할 때 안내해 드립니다.</p>
            </li>
            <li className="flex flex-col gap-3 rounded-card bg-white p-6 md:p-7">
              <h3 className="text-h3 text-primary">비용 안내</h3>
              <p className="text-body-16 text-secondary">비용은 검사 결과와 상담 내용에 따라 개별적으로 안내합니다.</p>
            </li>
            <li className="flex flex-col gap-3 rounded-card bg-white p-6 md:p-7">
              <h3 className="text-h3 text-primary">결과 받는 방법</h3>
              {qeeg && (
                <div className="flex flex-col gap-1 text-body-16 text-secondary">
                  <span className="font-semibold text-primary">뇌파 검사</span>
                  <LineBlock lines={qeeg.answer.slice(1)} />
                </div>
              )}
              <p className="text-body-16 text-secondary">그 밖의 검사는 첫 상담 때 안내해 드립니다.</p>
            </li>
          </ul>
        </div>
      </section>

      {/* 자주 묻는 질문 */}
      <section aria-labelledby="first-visit-faq">
        <div className={`${INNER} flex flex-col gap-8 py-section`}>
          <SectionHead id="first-visit-faq" title="자주 묻는 질문" />
          <div className="max-w-[860px] border-t border-line">
            {FAQ.map((f) => (
              <ExpandRow key={f.question} title={f.question}>
                <LineBlock lines={f.answer} />
              </ExpandRow>
            ))}
          </div>
        </div>
      </section>

      {/* 예약 버튼 둘 */}
      <section aria-label="예약" className="bg-panel">
        <div className={`${INNER} flex flex-col items-center gap-6 py-16 text-center lg:py-20`}>
          <p className="text-h2 text-on-panel">예약</p>
          <ReserveButtons tone="panel" />
        </div>
      </section>
    </>
  );
}
