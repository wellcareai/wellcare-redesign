/**
 * 의료진 — 피그마 "리디자인 · 의료진" (314:4982) 의 내용.
 *
 * 학력·경력·저서·연구·논문은 병원이 쓴 사실이라 문장을 고치지 않는다.
 * `현)` `전)` 표시도 원문 그대로 둔다 — 지금 맡고 있는 것과 지난 것은 다른 사실이다.
 * 두 분이다 (김경철 대표원장, 유은혜 원장).
 *
 * 값은 `content/data/doctors.json` 에 있고 admin 에서 고친다.
 * 진료일은 반나절 단위의 주간 자료(`week`)와 일부 주만 진료하는 요일(`weeks`)이 원천이고, 진료시간·오시는 길 쪽의 진료 일정
 * (`components/VisitView.tsx`)과 의료진 소개의 일정 한 줄(`scheduleText`)이 여기서 나온다. 바뀌면 이 한 곳만 고친다.
 * 2026-11-28 병원 정정: 김경철 대표원장 토요일 5주차 추가, 유은혜 원장 화요일 휴진 · 수요일 진료.
 */

import data from "@/content/data/doctors.json";

/** "진료" — 진료하는 날이지만 오전·오후 시간을 아직 병원에서 받지 못한 날 (2026-11-28 유은혜 원장 수요일) */
export type Session = "종일" | "오전" | "오후" | "진료" | "휴진";
export const WEEKDAYS = ["월", "화", "수", "목", "금"] as const;
export type Weekday = (typeof WEEKDAYS)[number];
/** 평일은 반나절 단위, 토요일은 진료하는 주차 */
export type Week = Record<Weekday, Session> & { sat: number[] };

export type Career = { status: "현" | "전" | ""; text: string };

export type TvPick = {
  /** 유튜브 영상 ID */
  id: string;
  /** 병원이 채널에 올린 제목 그대로 */
  title: string;
  thumb: string;
};

export type Doctor = {
  slug: string;
  name: string;
  title: string;
  /** 이름 아래 한 줄. 학위 약어와 전문의 */
  credential: string;
  /** 홈 의료진 구간의 약력 3줄 — 학력·경력 원문에서 고른 것 (2026-12-04) */
  highlights: string[];
  education: string[];
  /** `현) …` `전) …` 원문. 화면에서는 `splitCareer` 로 접두를 뗀다 */
  career: string[];
  /** 의료진 소개 쪽 '○○ 소개' 문단 — 문단 안 \n 이 원문 줄바꿈 (11-30 요청서 TABLE 21). 비면 절을 안 그린다 */
  intro: string[];
  week: Week;
  /** 일부 주만 진료하는 요일 — 예: 김경철 { 수: [1] } = 첫째 주 수요일 진료 */
  weeks?: Partial<Record<Weekday, number[]>>;
  books: string[];
  coBooks: string[];
  research: string[];
  papers: string[];
  tv: TvPick[];
  /** 사진 아래 자리 (피그마 crop 틀). 사진 자체는 content/data/photos.json 의 doctors.<slug> (2026-12-04 작업 F) */
  frame: { w: number; h: number };
  /** 이름 아래 숫자 카드(학력 수 / 경력 수) */
  stats?: boolean;
};

/** `현) 웰케어클리닉 대표원장` → { status: "현", text: "웰케어클리닉 대표원장" } */
export function splitCareer(line: string): Career {
  const m = /^(현|전)\)\s*(.*)$/.exec(line);
  if (!m) return { status: "", text: line };
  return { status: m[1] as "현" | "전", text: m[2] };
}

const ORDINAL = ["첫째", "둘째", "셋째", "넷째", "다섯째"];

/** [2,3,4,5] → "둘째 · 셋째 · 넷째 · 다섯째" */
export function weekOrdinals(weeks: number[]): string {
  return weeks.map((n) => ORDINAL[n - 1] ?? `${n}째`).join(" · ");
}

/**
 * 진료 일정 한 줄 — 의료진 소개 · 진료시간 쪽(화면 낭독기용)이 함께 쓴다.
 * 김경철: "월 · 화 · 목 · 금 종일 · 토요일 진료 (둘째 · 셋째 · 넷째 · 다섯째 주) · 첫째 주는 수요일 진료"
 * (2026-12-04 11-30 요청서 4-1 문구 형식)
 */
export function scheduleText(d: Pick<Doctor, "week" | "weeks">): string {
  const w = d.week;
  const partial = d.weeks ?? {};
  const regular = WEEKDAYS.filter((day) => !partial[day]?.length);
  const full = regular.filter((day) => w[day] === "종일");
  const half = regular.filter((day) => w[day] === "오전" || w[day] === "오후" || w[day] === "진료");
  const parts = [
    full.length ? `${full.join(" · ")} 종일` : "",
    ...half.map((day) => `${day} ${w[day]}`),
    w.sat.length ? `토요일 진료 (${weekOrdinals(w.sat)} 주)` : "",
    ...WEEKDAYS.filter((day) => partial[day]?.length).map((day) => `${weekOrdinals(partial[day]!)} 주는 ${day}요일 진료`),
  ];
  return parts.filter(Boolean).join(" · ");
}

export const DOCTORS = data as unknown as Doctor[];

export const LEAD_DOCTOR = DOCTORS[0];
