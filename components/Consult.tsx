import { CLINIC } from "@/lib/clinic";
import { KakaoIcon } from "./ui";

/**
 * 예약 안내 — 쪽 맨 아래 공통 띠.
 * 2026-11-28 병원 요청: '빠른 상담'(사진 + 카카오톡·전화 두 버튼)을 지우고 예약 안내 하나로, 카카오톡 채널로만 잇는다.
 * 사진을 깔지 않는다 (병원이 AI 느낌 사진을 빼 달라고 했다).
 */
export default function Consult() {
  return (
    <section className="wrap pb-section pt-6">
      <div className="flex flex-col gap-8 rounded-card bg-tint px-7 py-10 md:flex-row md:items-center md:justify-between md:px-14 md:py-14">
        <div className="flex flex-col gap-3">
          <h2 className="text-h2 text-primary">예약 안내</h2>
          <p className="text-body-16 text-secondary">
            예약은 카카오톡 채널에서 받습니다. 진료 시간을 확인하시고 예약 후 내원하시면 더 빠르고 원활한 진료가 가능합니다.
          </p>
        </div>
        <a href={CLINIC.kakaoChat} target="_blank" rel="noopener noreferrer" className="btn btn-lg btn-kakao shrink-0 self-start md:self-auto">
          <KakaoIcon />
          카카오톡으로 예약하기
        </a>
      </div>
    </section>
  );
}
