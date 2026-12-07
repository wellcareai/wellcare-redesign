import type { Metadata } from "next";
import PageHead from "@/components/PageHead";
import { Arrow, KakaoIcon } from "@/components/ui";
import { CLINIC, HOURS } from "@/lib/clinic";

export const metadata: Metadata = {
  title: "상담 · 예약",
  description: `${CLINIC.name} 상담과 예약은 카카오톡 채널과 전화 ${CLINIC.telephone}으로 받습니다. 진행 중인 이벤트와 제휴 안내.`,
  alternates: { canonical: "/contact" },
};

const PAD = "mx-auto w-full max-w-[1440px] px-5 md:px-gutter lg:px-[120px]";

export default function ContactPage() {
  return (
    <>
      {/* 상담 · 예약 — 2026-11-28 병원 요청: 예약은 카카오톡 채널 하나로. 전화번호는 안내로만 둔다 */}
      <PageHead
        crumbs={[{ label: "상담 · 예약" }]}
        title="상담 · 예약"
        desc="예약은 카카오톡 채널에서 받습니다. 진료 시간을 확인하시고 예약 후 내원하시면 더 빠르고 원활한 진료가 가능합니다."
      />
      <section className={`${PAD} flex flex-col gap-10 pb-[60px] xl:flex-row xl:items-start xl:justify-between`}>
        <div className="flex max-w-[600px] flex-col gap-[18px]">
          <div className="flex flex-col gap-3 sm:flex-row">
            <a href={CLINIC.kakaoChat} target="_blank" rel="noopener noreferrer" className="btn btn-lg btn-kakao">
              <KakaoIcon />
              카카오톡으로 예약하기
            </a>
          </div>
        </div>
        <dl className="w-full shrink-0 xl:w-[560px]">
          {HOURS.map((h) => (
            <div key={h.label} className="rule flex items-start justify-between gap-4 py-3.5 text-small">
              <dt className="text-secondary">{h.label}</dt>
              <dd className="text-right text-primary">{h.value}</dd>
            </div>
          ))}
          <div className="rule flex items-start justify-between gap-4 py-3.5 text-small">
            <dt className="text-secondary">전화</dt>
            <dd className="text-right text-primary">
              <a href={`tel:${CLINIC.telephoneE164}`}>{CLINIC.telephone}</a>
            </dd>
          </div>
        </dl>
      </section>

      {/* 이벤트 · 제휴 안내 — 메뉴의 #event, #partnership */}
      <section className={`${PAD} grid gap-5 pb-[80px] pt-5 md:grid-cols-2`}>
        <article id="event" className="card flex scroll-mt-[calc(var(--header-h)_+_40px)] flex-col gap-3.5 p-3.5">
          <div className="px-1 pt-1">
            <span className="flex h-9 items-center px-[18px] text-caption text-secondary">이벤트</span>
          </div>
          <h2 className="px-2 pt-1 text-large text-primary">진행 중인 이벤트</h2>
          <div className="flex flex-1 flex-col items-start gap-6 p-5 text-body text-secondary">
            <p>진행 중인 이벤트는 카카오톡 채널에서 안내합니다.</p>
            <a href={CLINIC.kakaoChannel} target="_blank" rel="noopener noreferrer" className="btn">
              카카오톡 채널 보기
              <Arrow />
            </a>
          </div>
        </article>
        <article id="partnership" className="card flex scroll-mt-[calc(var(--header-h)_+_40px)] flex-col gap-3.5 p-3.5">
          <div className="px-1 pt-1">
            <span className="flex h-9 items-center px-[18px] text-caption text-secondary">제휴 안내</span>
          </div>
          <h2 className="px-2 pt-1 text-large text-primary">기업 · 단체 제휴</h2>
          <div className="flex flex-1 flex-col items-start gap-6 p-5 text-body text-secondary">
            <p>기업과 단체의 건강검진, 임직원 건강관리 프로그램 제휴는 이메일로 문의해 주세요. 내용을 확인한 뒤 연락드립니다.</p>
            <a href={`mailto:${CLINIC.email}`} className="btn">
              {CLINIC.email}
              <Arrow />
            </a>
          </div>
        </article>
      </section>

      {/* 오시는 길 · 진료 일정은 /about/visit 한 곳에만 둔다 (2026-11-28 병원 검토 "한 내용은 한 곳에만") */}
    </>
  );
}
