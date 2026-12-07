/**
 * 웰케어의 진료 원칙 문구 — 2026-12-04 11-30 병원 요청서 3-3 ~ 3-5 (TABLE 11~18) 원문.
 * 병원소개(/about) 한 곳에서 쓴다. 문장은 병원이 쓴 것이라 고치지 않는다.
 */

/** 진료 철학 제목 — 둘째 줄만 포인트 색 (TABLE 11) */
export const PHILOSOPHY_TITLE = ["치료하는 의사보다", "질병을 먼저 발견하고 예방하는", "의사"] as const;

/** 진료 철학 오른쪽 번호 세 줄 (TABLE 13) */
export const PHILOSOPHY_POINTS = [
  { n: "01", title: "조기 발견", desc: "질병이 되기 전 몸이 보내는 작은 신호를 기능의학 검사로 먼저 확인합니다." },
  { n: "02", title: "예방", desc: "검사 결과를 바탕으로 식사 · 수면 · 움직임 · 영양 관리 계획을 세워 질병을 미리 예방하는 방향으로 관리합니다." },
  { n: "03", title: "맞춤 헬스 케어", desc: "임상 데이터와 생체 데이터를 분석해 한 사람에게 맞춘 영양 진료와 항노화 진료를 제공합니다." },
] as const;

/** 김경철 대표원장 인용 (TABLE 12) */
export const DIRECTOR_QUOTE = {
  lines: [
    "질병을 조기에 발견하고, 더 나아가 미리 예방하는 일에 조금이라도 기여할 수 있다면",
    "의사로서의 삶에 후회가 없을 것입니다.",
    "그 일관된 노력으로 건강한 100세 인생을 함께 만드는 것이 저의 꿈입니다.",
  ],
  by: "김경철 대표원장 · 가정의학과 전문의 · 항노화 박사",
} as const;

/** 건강하게 나이 드는 6가지 요소 (TABLE 14 · 15 · 16) */
export const SIX_TITLE = "건강하게 나이 드는 6가지 요소";
export const SIX_LEAD = "여섯 가지가 함께 채워질 때, 건강하고 아름다운 삶이 완성됩니다.";
export const SIX_CLOSING = "여섯 가지를 함께 돌볼 때, 건강하고 아름답게 나이 들 수 있습니다.";
export const SIX_ELEMENTS = [
  { n: "01", en: "Better Health", ko: "건강", desc: "정기 검사로 지금 내 몸을 알고, 미리 관리합니다" },
  { n: "02", en: "Better Fitness", ko: "움직임", desc: "나에게 맞는 강도로 꾸준히 움직입니다" },
  { n: "03", en: "Better Nutrition", ko: "영양", desc: "부족한 영양은 채우고, 몸에 맞는 식사를 합니다" },
  { n: "04", en: "Better Appearance", ko: "안에서부터 아름다움", desc: "피부와 모발은 몸속 건강의 거울, 장 · 호르몬 · 영양 균형부터 살핍니다" },
  { n: "05", en: "Better Sleep", ko: "수면", desc: "깊고 규칙적인 잠으로 하루를 회복합니다" },
  { n: "06", en: "Better Mindfulness", ko: "마음", desc: "스트레스를 다루고 마음의 평온을 지킵니다" },
] as const;

/** 5P (TABLE 17 · 18) */
export const FIVE_P_HEAD = "웰케어의원의 진료 키워드 5P";
export const FIVE_P_TITLE = ["예방에서 정밀까지,", "다섯 가지 진료 원칙"] as const;
export const FIVE_P = [
  { n: "01", en: "Prevention", ko: "예방", desc: "질병을 치료하는 의학에서 예방하는 의학으로. 병이 되기 전 작은 신호부터 살핍니다." },
  { n: "02", en: "Prediction", ko: "예측", desc: "유전자 검사와 건강 데이터를 바탕으로 앞으로의 건강 위험을 미리 살피고 관리합니다." },
  { n: "03", en: "Personalized", ko: "맞춤", desc: "한 사람의 데이터에 맞춰 영양 · 생활 관리를 설계합니다." },
  { n: "04", en: "Participatory", ko: "참여", desc: "식사 · 수면 · 운동 등 생활 기록을 함께 보며, 환자가 진료에 직접 참여합니다." },
  { n: "05", en: "Precision", ko: "정밀", desc: "여러 검사 데이터를 종합해 더 세밀하게 살피고 진료합니다." },
] as const;
