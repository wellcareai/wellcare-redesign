/*
 * 약도 — 2026-12-04 작업 D: 옛 약도 그림(photos/visit/visit-map.jpg)의 금빛 경로 · 출구 · 안내 글자를 테마 포인트 색(accent)으로 다시 그렸다.
 * 역 표시 두 원은 실제 노선색(수인분당선 노랑 · 9호선 금색)이라 그대로 둔다 — 노선을 알아보는 표시다.
 * 거리 · 공원은 옛 그림의 배치를 따랐다. 서버에서 그려지는 SVG 라 글자도 DOM 에 있다.
 */

const LINE_SUIN = "#e3a000"; // 수인분당선
const LINE_9 = "#a08350"; // 9호선

export default function VisitMap({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 180 960 640" preserveAspectRatio="xMidYMid slice" role="img" aria-label="선정릉역 4번 출구에서 선릉역 방향으로 걸어오는 약도. 선릉역 방향 건물 5층" className={className}>
      <rect x="0" y="0" width="960" height="960" fill="#f5f5f5" />
      {/* 공원 */}
      <path d="M622 708 L960 588 L960 960 L700 960 Z" fill="#cfe2c3" />
      {/* 가는 길 */}
      <g stroke="#dcd9d9" strokeWidth="4" fill="none">
        <path d="M0 260 L960 70" />
        <path d="M100 0 L190 715 L620 568" />
        <path d="M0 775 L240 850 L620 730" />
        <path d="M620 345 L760 665" />
        <path d="M760 0 L960 590" />
        <path d="M150 0 L300 470" />
        <path d="M490 0 L540 70" />
        <path d="M240 850 L290 960" />
      </g>
      {/* 큰 길 */}
      <g stroke="#dad6d6" strokeWidth="26" fill="none">
        <path d="M310 0 L680 960" />
        <path d="M0 560 L960 210" />
      </g>
      {/* 걷는 길 — 4번 출구에서 선릉역 방향 */}
      <path d="M370 455 L272 492 Q258 500 266 514 L278 522 L455 460 L548 690" fill="none" stroke="var(--color-accent)" strokeOpacity="0.45" strokeWidth="14" strokeLinejoin="round" strokeLinecap="round" />
      <path d="M535 676 L552 702 L566 672" fill="none" stroke="var(--color-accent)" strokeOpacity="0.45" strokeWidth="8" strokeLinejoin="round" strokeLinecap="round" />
      {/* 4번 출구 */}
      <circle cx="370" cy="453" r="16" fill="#ffffff" stroke="var(--color-accent)" strokeWidth="5" />
      <text x="370" y="459" textAnchor="middle" fontSize="16" fontWeight="700" fill="var(--color-accent)">
        4
      </text>
      {/* 역 — 노선색 */}
      <circle cx="432" cy="323" r="45" fill="#ffffff" stroke={LINE_SUIN} strokeWidth="10" />
      <text x="432" y="331" textAnchor="middle" fontSize="22" fontWeight="700" fill="#9a6b00">
        선정릉
      </text>
      <circle cx="460" cy="397" r="45" fill="#ffffff" stroke={LINE_9} strokeWidth="10" />
      <text x="460" y="405" textAnchor="middle" fontSize="22" fontWeight="700" fill="#6e5a33">
        선정릉
      </text>
      {/* 건물 */}
      <g>
        <path d="M478 660 L512 646 L540 660 L540 716 L506 730 L478 716 Z" fill="#eef1f3" stroke="#c9ced3" strokeWidth="2" />
        <path d="M506 674 L506 730" stroke="#c9ced3" strokeWidth="2" />
      </g>
      <text x="572" y="540" fontSize="16" fill="#5b636a">
        선릉역
      </text>
      <text x="572" y="562" fontSize="16" fill="#5b636a">
        방향 ↓
      </text>
      <text x="466" y="752" textAnchor="end" fontSize="24" fontWeight="700" fill="var(--color-accent)">
        선정릉역 4번 출구
      </text>
      <text x="466" y="786" textAnchor="end" fontSize="24" fill="#1d2226">
        선릉역방향 건물 5층
      </text>
    </svg>
  );
}
