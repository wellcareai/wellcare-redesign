/**
 * 상세 쪽의 원고 밖 자산 — 피그마 "리디자인 · 기능의학 상세" (314:4033) 가 자율신경 쪽에 더 얹은 것과,
 * 열두 쪽의 머리 사진·관련 검사 버튼. fs 없는 순수 상수.
 */

export type Media = { src: string; alt: string; width: number; height: number };

/* 상세 첫 화면 사진(HERO)은 2026-12-04 작업 F 로 content/data/photos.json 의 special.<slug> 로 옮겼다(관리자 '사진 바꾸기') */

/**
 * 첫 화면 아래 요약 바 (2026-11-16 수정 요청). 값은 원고에 적힌 사실만 옮긴다.
 * 2026-12-06 대표 "중복 내용 지워": 아래 '치료 과정' 단계에 같은 말이 있는 칸은 뺐다(HBOT · PBM 진행 방식, FMT 사전 평가 · 복용 후).
 * 여기 없는 쪽(기능의학 일곱)은 원고의 검사·치료 이름에서 자동으로 만든다 (`functionalSummary`).
 */
export const SUMMARY: Record<string, { label: string; value: string }[]> = {
  tms: [
    { label: "소요 시간", value: "1회 약 25분" },
    { label: "치료 주기", value: "주 1~2회" },
    { label: "치료 횟수", value: "총 16회 내외" },
    { label: "진행 방식", value: "마취 없이 진행" },
  ],
  hbot: [
    { label: "소요 시간", value: "1회 약 50~60분" },
    { label: "치료 횟수", value: "약 10회 내외" },
    { label: "프로그램", value: "단기 체험 · 반복 프로그램" },
  ],
  pbm: [
    { label: "소요 시간", value: "1회 약 10분" },
    { label: "회복 시간", value: "별도 회복시간 없이" },
    { label: "치료 횟수", value: "개별 설계" },
  ],
  fmt: [
    { label: "복용 방식", value: "경구용 캡슐" },
    { label: "진행 방식", value: "내시경 없이 진행" },
  ],
  life: [
    { label: "구성", value: "5가지 프로그램" },
    { label: "대상", value: "아동·청소년 · 성인" },
    { label: "설계", value: "개인 맞춤 설계" },
    { label: "진행", value: "5단계" },
  ],
};

/**
 * 특수 프로그램 '자주 묻는 질문'에서 빼는 질문 — 2026-12-06 대표 "중복 내용 점검 후 전체 지워".
 * 원고 맨 앞 한눈에 보기 문답 셋(어떤 분들 · 진행 과정 · 받으면 안 되는 경우)이 같은 쪽 '이런 분께' · '치료 과정' · 요약 칸 · '확인 사항'과 겹친다.
 * 답의 핵심 내용이 본문에 모두 있는 것만 뺐다. 본문에 없는 사실이 있는 문답은 남겼다
 * (FMT 어떤 분들 — C. difficile, FMT 받으면 안 되는 경우 — 기증자 선별검사, PBM 어떤 분들 — 주관적 인지저하, PBM 진행 과정 — QEEG · 자율신경검사).
 */
export const SPECIAL_FAQ_DUP: Record<string, string[]> = {
  hbot: ["어떤 분들이 받으면 좋나요?", "진행 과정은 어떻게 되나요?", "받으면 안 되는 경우도 있나요?"],
  tms: ["어떤 분들이 받으면 좋나요?", "진행 과정은 어떻게 되나요?", "받으면 안 되는 경우도 있나요?"],
  fmt: ["진행 과정은 어떻게 되나요?"],
  pbm: ["받으면 안 되는 경우도 있나요?"],
};
/* 함께 볼 프로그램 · 원장님 한마디 · 관련 검사 버튼 값은 2026-12-04 해당 절을 빼면서 지웠다 */

export type FunctionalExtras = {
  /** 인용 아래 "자율신경치료" 증상 카드 여섯 — 인용 노트의 문장을 카드로 펼치고, 그 문장(noteLines)은 카드 아래 맺음으로 내린다 */
  symptomCards?: { title: string; cards: string[]; noteLines: number[] };
  /** "~이란?" 절 본문 사이에 끼우는 도해. `after` 번째 문단 뒤 */
  whoFigure?: Media & { after: number };
  /** 원고의 figures 키 → 피그마가 그 자리에 둔 그림 */
  figureOverride?: Record<string, Media>;
  /** 절 제목 → 본문 뒤쪽 문장(from 부터)을 제목 달린 카드로 펼친다 */
  bodyCards?: Record<string, { from: number; titles: string[] }>;
  /** 절 제목 → 긴 줄글을 소제목 토막으로 (from 번째 문단부터 새 토막). 소제목은 원고 문장의 말로만 — 뜻을 더하지 않는다 */
  bodyParts?: Record<string, { label: string; from: number }[]>;
};

export const FUNCTIONAL_EXTRAS: Record<string, FunctionalExtras> = {
  autonomic: {
    symptomCards: {
      title: "자율신경치료",
      cards: ["심박수 조절 문제", "혈압 조절 문제", "호흡 문제", "소화 문제", "체온 조절 문제", "통증"],
      noteLines: [2, 3],
    },
    whoFigure: {
      src: "/photos/programs/autonomic-ans-diagram.png",
      alt: "교감신경과 부교감신경이 뇌·눈물샘·심장·소화기·방광에 반대로 작용하는 것을 잇고, 좌우에 정상인과 스트레스 상태의 균형을 견주는 막대그래프를 둔 도해",
      width: 1199,
      height: 641,
      after: 2,
    },
    figureOverride: {
      "autonomic-balance": {
        src: "/photos/programs/autonomic-snepi.png",
        alt: "중추신경과 척수에서 교감·부교감 신경이 각 장기로 뻗어 나가는 자율신경계 도해",
        width: 645,
        height: 528,
      },
      "test-autonomic-hrv": {
        src: "/photos/programs/autonomic-hrv-device.png",
        alt: "자율신경 (HRV) 검사 장비 앞에 앉아 손가락과 발목에 센서를 붙이고 검사받는 모습",
        width: 576,
        height: 356,
      },
    },
    bodyCards: { "자율신경 (HRV) 검사": { from: 4, titles: ["시간 영역 분석", "주파수 영역 분석"] } },
    bodyParts: {
      "자율신경 (HRV) 검사": [
        { label: "심박간격의 변동성", from: 0 },
        { label: "ECG 센서로 측정", from: 2 },
      ],
    },
  },
  brain: {
    bodyParts: {
      "정량적 뇌파 검사 (QEEG)": [
        { label: "iSyncBrain 건식 뇌파 측정", from: 0 },
        { label: "자율신경검사 (HRV) · 경도인지장애", from: 3 },
        { label: "LED 광자극기", from: 5 },
        { label: "19채널 정량적 뇌파 (QEEG)", from: 6 },
      ],
    },
  },
  stress: {
    bodyParts: {
      "타액 호르몬 (코르티솔과 부신 호르몬) 측정": [
        { label: "코르티솔과 멜라토닌", from: 0 },
        { label: "부신 (코르티솔) 역전", from: 3 },
        { label: "하루 4회 타액호르몬 측정", from: 4 },
      ],
      "정량적 뇌파 검사 (QEEG)": [
        { label: "iSyncBrain 건식 뇌파 측정", from: 0 },
        { label: "자율신경검사 (HRV) · 경도인지장애", from: 3 },
        { label: "LED 광자극기", from: 5 },
        { label: "19채널 정량적 뇌파 (QEEG)", from: 6 },
      ],
    },
  },
  detox: {
    bodyParts: {
      "모발 미네랄 검사 (중금속, 미네랄)": [
        { label: "미네랄과 중금속 분석", from: 0 },
        { label: "모발 채취와 결과 해석", from: 3 },
      ],
    },
  },
  fatigue: {
    bodyParts: {
      "부신 호르몬 : cortisol, DHEA": [
        { label: "코르티솔 (cortisol)", from: 0 },
        { label: "스트레스가 지속되면", from: 4 },
        { label: "DHEA", from: 7 },
      ],
      성장호르몬: [
        { label: "성장기와 성인에서의 기능", from: 0 },
        { label: "밤에 분비 · 숙면", from: 4 },
        { label: "성장호르몬의 보충", from: 6 },
      ],
      "NK 면역 검사": [
        { label: "자연살해세포 (Natural Killer)", from: 0 },
        { label: "NK 수치와 면역", from: 2 },
        { label: "NK 활성도 정상 수치", from: 5 },
      ],
    },
  },
};

/** TMS 절에 공통으로 쓰는 피그마 사진 — 자율신경·불면·뇌집중 세 쪽이 같은 원고 묶음을 가진다 */
export const TMS_PHOTOS = {
  people: [
    { src: "/photos/programs/tms-face.png", alt: "머리 위에 TMS 코일을 대고 눈을 감은 사람", width: 304, height: 391 },
    { src: "/photos/programs/tms-device.png", alt: "화면이 달린 TMS 본체와 코일", width: 304, height: 391 },
    { src: "/photos/programs/tms-chair.png", alt: "치료 의자에 앉아 TMS 치료를 받는 모습", width: 304, height: 391 },
  ],
  mechanism: [
    { src: "/photos/programs/tms-mech1.png", alt: "활동전위 그래프 — 전위의 강도가 정상이면 신경전달물질이 이동하고, 낮으면 이동하지 못한다", width: 658, height: 151 },
    { src: "/photos/programs/tms-mech2.png", alt: "반복 자극으로 전위의 강도가 높아지고 뉴런 사이의 연결이 강화되는 그림", width: 714, height: 199 },
  ],
  recommend: [
    { src: "/photos/programs/tms-c1.png", alt: "여러 가지 알약", width: 302, height: 302 },
    { src: "/photos/programs/tms-c2.png", alt: "배를 감싸고 앉은 임산부", width: 302, height: 302 },
    { src: "/photos/programs/tms-c3.png", alt: "책상에서 모니터를 보며 일하는 사람", width: 302, height: 302 },
  ],
} satisfies Record<string, Media[]>;
