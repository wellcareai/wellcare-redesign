import { CLINIC } from "@/lib/clinic";
import { KakaoCta } from "./ui";

/*
 * 예약 안내 띠 — 2026-12-09 사용자가 준 시안 사이트 모양: 진한 면 가운데 제목 · 한 줄 · 카카오톡 버튼 · 전화.
 * 홈과 검진 쪽 맨 아래(바닥글 바로 위). 예약은 카카오톡 채널로만 받는다는 문구는 11-28 병원 요청 그대로.
 */
export default function ReserveBand() {
  return (
    <section aria-labelledby="reserve-band" className="bg-panel text-on-panel">
      <div className="wrap flex flex-col items-center gap-4 py-16 text-center md:py-20">
        <h2 id="reserve-band" className="text-[26px] font-bold leading-[1.35] tracking-[-0.03em] md:text-[30px]">
          예약 안내
        </h2>
        <p className="text-body-16">카카오톡 채널에서 진료 예약과 상담을 도와드립니다.</p>
        <KakaoCta className="mt-3">카카오톡으로 예약하기</KakaoCta>
        <p className="mt-1 text-body">
          전화 예약{" "}
          <a href={`tel:${CLINIC.telephoneE164}`} className="font-bold tabular-nums underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
            {CLINIC.telephone}
          </a>
        </p>
      </div>
    </section>
  );
}
