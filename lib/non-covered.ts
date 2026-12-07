/**
 * 비급여 진료비용 고지. 옛 사이트의 고지표를 그대로 옮겼다 — 일곱 분류
 * 스물한 항목. 금액과 항목명과 기준일을 바꾸지 않는다. 항목명의 가운뎃점
 * (`처치·시술`, `[주의·기억]`)도 법정 고지의 표기이므로 그대로 둔다.
 */

export type NonCoveredItem = {
  name: string;
  /** 원본 표기 그대로다. 최소와 최대가 같으면 하나만 적는다 */
  min: number;
  max: number;
};

export type NonCoveredGroup = { category: string; items: NonCoveredItem[] };

/** 원본 표의 기준일이다. 이 값이 없으면 고지로서 뜻이 약해진다 */
export const NON_COVERED_BASE = "2026년 7월";

export const NON_COVERED: NonCoveredGroup[] = [
  {
    category: "문서",
    items: [
      { name: "진단서 (일반)", min: 10000, max: 10000 },
      { name: "영문진단서 (일반)", min: 20000, max: 20000 },
      { name: "통원확인서", min: 3000, max: 3000 },
      { name: "진료확인서", min: 3000, max: 3000 },
      { name: "제증명서 사본", min: 1000, max: 1000 },
      { name: "진료기록지 사본 (1~5매)", min: 10000, max: 10000 },
      { name: "초진기록지 사본 (1~5매)", min: 3000, max: 3000 },
    ],
  },
  {
    category: "검사",
    items: [
      { name: "자율신경계이상검사 (HRV)", min: 100000, max: 100000 },
      { name: "성호르몬결합글로불린 검사 (SHBG)", min: 20000, max: 20000 },
      { name: "비타민 D 검사", min: 11120, max: 11120 },
    ],
  },
  {
    category: "처치·시술",
    items: [{ name: "경두개자기자극술 (TMS)", min: 80000, max: 80000 }],
  },
  {
    category: "이학요법",
    items: [
      { name: "체외 자기장치료 (요실금, 1일당)", min: 30000, max: 30000 },
      { name: "전산화 인지재활치료 [주의·기억]", min: 60000, max: 60000 },
      { name: "증식치료 - 사지관절 (프롤로)", min: 50000, max: 100000 },
      { name: "증식치료 - 척추 (프롤로)", min: 150000, max: 200000 },
    ],
  },
  {
    category: "발달치료",
    items: [
      { name: "언어치료 (발달 바우처)", min: 68000, max: 68000 },
      { name: "감각통합치료 (1회)", min: 100000, max: 100000 },
    ],
  },
  {
    category: "예방접종",
    items: [
      { name: "대상포진 백신 (조스타박스)", min: 220000, max: 220000 },
      { name: "대상포진 백신 (싱그릭스)", min: 280000, max: 280000 },
      { name: "폐렴구균 백신 (프리베나 13)", min: 140000, max: 140000 },
    ],
  },
  {
    category: "주사",
    items: [{ name: "알레르겐 면역요법 (히스토불린주)", min: 180000, max: 180000 }],
  },
];

/** 최소와 최대가 같으면 하나만, 다르면 범위로 적는다 */
export function priceLabel(item: NonCoveredItem): string {
  const won = (n: number) => `${n.toLocaleString("ko-KR")}원`;
  return item.min === item.max ? won(item.min) : `${won(item.min)} ~ ${won(item.max)}`;
}
