import type { STEP_ICONS } from "@/components/blocks";

/*
 * 첫 진료 다섯 단계 — 11-30 요청서 8-1 (TABLE 78). 이름은 원문 그대로, 설명은 TABLE 78 '내용' 칸을 문장으로만 다듬었다
 * (사실을 더하지 않음, 병원 확정 원고가 오면 여기만 바꾼다). /consult/first-visit 과 홈 '첫 진료 안내' 가 같이 읽는다.
 * 준비물은 원문에 있는 2단계에만.
 */
export type FirstVisitStep = { icon: keyof typeof STEP_ICONS; title: string; desc: string; bring?: string };

export const FIRST_VISIT_STEPS: FirstVisitStep[] = [
  { icon: "book", title: "예약", desc: "카카오톡 또는 전화로 예약 가능 시간을 확인하고 예약합니다." },
  { icon: "prepare", title: "방문 준비", desc: "진료 전에 챙겨 오실 것을 정리합니다.", bring: "최근 검진 결과 · 복용 중인 약과 영양제" },
  { icon: "consult", title: "첫 상담", desc: "증상과 생활 습관, 식사, 수면에 대해 이야기 나눕니다." },
  { icon: "test", title: "검사", desc: "필요한 기능의학 검사를 함께 고릅니다." },
  { icon: "plan", title: "결과 상담 · 관리 계획", desc: "검사 결과를 설명하고 생활 · 영양 관리 계획을 세웁니다." },
];
