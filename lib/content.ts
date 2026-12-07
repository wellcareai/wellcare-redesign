import fs from "node:fs";
import path from "node:path";

/**
 * 병원 원고 JSON 읽기 — 서버 전용. 클라이언트 컴포넌트에서 import 하지 않는다.
 *
 * 두 갈래의 원고가 모양이 다르다.
 * - `content/functional/*.json` 기능의학 일곱 — 디자인 PSD 의 텍스트 조각을 절로 묶은 것. `sections` 는
 *   `band`(묶음 띠) / `numbered`(번호 절) / `tests` / `shots` / `shotCards` 다섯 종류.
 * - `content/programs/*.json` 특수 다섯 — 병원이 워드로 쓴 선형 원고. `sections` 는 `mechanism`,
 *   `procedure`, `faq` 등 열여섯 종류.
 *
 * **문장은 병원이 쓴 것이라 고치지 않는다.** 여기서 손대는 것은 둘뿐이다.
 * 1. 의료광고 표현 순화 — "권위자" → "전문의료진", "국내 최고" → "전문성과 임상경험을 갖춘" (의료법 제56조)
 * 2. 사진 경로 — 원고의 `/photos/x.jpg` 를 지금 자리인 `/photos/programs/x.jpg` 로 옮긴다
 */

/* ───────── 기능의학 ───────── */

export type FigureRow = { phase: string; state: string; note: string };

export type Figure = {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
  axisY?: string;
  axes?: string[];
  ranges?: string[];
  arrows?: string[];
  rows?: FigureRow[];
  items?: string[];
  ordered?: boolean;
  source?: string;
  unit?: string;
  fromImage?: boolean;
  band?: boolean;
};

export type TestItem = {
  n: string;
  title: string;
  body: string[];
  subheading?: string;
  listHeading?: string;
  list?: string[];
  figure?: string;
};

export type Effect = { label: string; note: string };
export type Titled = { heading: string; en?: string; items: string[]; n?: string };
export type Table = { caption?: string; head: string[]; rows: string[][] };
export type Pair = { en: string; ko: string; body: string[] };
export type Shot = { name: string; body: string[]; figure?: string };
export type ShotCard = { name: string; en: string; tag: string; uses: string[] };
export type GroupName = "WHAT WE DO BEFORE" | "WHAT WE OFFER";

export type NumberedSection = {
  kind: "numbered";
  묶음?: GroupName;
  eyebrow?: string;
  n: string;
  title: string;
  body: string[];
  listHeading?: string;
  effects?: Effect[];
  pairs?: Pair[];
  lists?: Titled[];
  table?: Table;
  figure?: string;
  photo?: string;
  side?: "left" | "right";
  square?: boolean;
  note?: string;
  ours?: boolean;
  부속?: boolean;
};

export type ShotsSection = { kind: "shots"; n: string; title: string; items: Shot[]; 묶음?: GroupName };

export type FunctionalSection =
  | { kind: "tests"; eyebrow: string; heading: string; items: TestItem[]; 묶음?: GroupName }
  | { kind: "band"; en: string; ko: string; 묶음?: GroupName; level?: 1 | 2 }
  | NumberedSection
  | ShotsSection
  | { kind: "shotCards"; eyebrow: string; heading: string; items: ShotCard[]; 묶음?: GroupName };

export type Functional = {
  slug: string;
  source: string;
  title: string;
  intro?: { heading: string; body: string[] };
  subtitles: string[];
  quote?: { lead: string; note: string[] };
  who?: { eyebrow: string; heading: string; items: string[]; leadLen?: number[] };
  sections: FunctionalSection[];
  figures: Record<string, Figure>;
};

/* ───────── 특수 프로그램 ───────── */

export type LabelledItem = { label: string | null; text: string[] };
export type Step = { number: string; text: string };
export type QA = { question: string; answer: string[]; note?: string[] };

type Base = { heading: string; title: string; note?: string[]; accent?: string };

export type ProgramSection =
  | (Base & { kind: "symptoms" | "safety"; paragraphs: string[] })
  | (Base & { kind: "mechanism"; items: LabelledItem[]; intro?: string[] })
  | (Base & { kind: "mechanism_flow"; flow?: string[]; groups?: LabelledItem[] })
  | (Base & {
      kind: "indications" | "features" | "life_services" | "life_targets" | "life_outcomes" | "life_features";
      items: LabelledItem[];
    })
  | (Base & { kind: "procedure" | "life_steps"; steps: Step[]; intro?: string[] })
  | (Base & { kind: "contraindication_absolute" | "contraindication_review"; items: string[] })
  | (Base & { kind: "faq"; items: QA[]; intro?: string[] })
  | (Base & { kind: "visit_notes"; items: string[] });

export type ProgramDoc = {
  slug: string;
  page_title: string;
  source: string;
  title: string;
  subtitles: string[];
  lead: string[];
  summary_faq: QA[];
  sections: ProgramSection[];
};

/* ───────── 읽기 ───────── */

const ROOT = path.join(process.cwd(), "content");

/** 의료광고 표현 순화. 문장의 나머지는 그대로다 */
const SOFTEN: [RegExp, string][] = [
  [/권위자/g, "전문의료진"],
  [/국내 최고/g, "전문성과 임상경험을 갖춘"],
  // 2026-12-04 11-30 요청서 TABLE 7 표기 통일 — 원고 JSON 도 고쳤고, 관리자에서 옛 표기를 다시 넣어도 화면은 통일된다.
  // 이 치환은 content/functional · content/programs 원고에만 걸린다. 유튜브 영상 제목(videos.json, doctors.json tv)은 실제 제목 그대로 둔다

  [/웰케어 클리닉/g, "웰케어클리닉"],
  [/02\.2135\.8360/g, "02-2135-8360"],
  [/시작입니다/g, "시작합니다"],
  [/자연사세포/g, "자연살해세포"],
  [/미토콘트리아/g, "미토콘드리아"],
  [/코티졸/g, "코르티솔"],
];

function soften(value: unknown): unknown {
  if (typeof value === "string") return SOFTEN.reduce((s, [re, to]) => s.replace(re, to), value);
  if (Array.isArray(value)) return value.map(soften);
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, soften(v)]));
  }
  return value;
}

/** 원고의 `/photos/…` 는 지금 `/photos/programs/…` 에 있다 */
export function photoPath(src: string): string {
  return src.startsWith("/photos/") && !src.startsWith("/photos/programs/") ? src.replace("/photos/", "/photos/programs/") : src;
}

function readJson(dir: string, slug: string): unknown {
  if (!/^[a-z]+$/.test(slug)) throw new Error(`잘못된 slug: ${slug}`);
  return soften(JSON.parse(fs.readFileSync(path.join(ROOT, dir, `${slug}.json`), "utf-8")));
}

export function getFunctional(slug: string): Functional {
  const doc = readJson("functional", slug) as Functional;
  for (const key of ["slug", "title"] as const) {
    if (typeof doc[key] !== "string") throw new Error(`원고 구조가 어긋났습니다 (functional/${slug}.json): ${key}`);
  }
  if (!Array.isArray(doc.sections) || typeof doc.figures !== "object") {
    throw new Error(`원고 구조가 어긋났습니다 (functional/${slug}.json): sections/figures`);
  }
  for (const f of Object.values(doc.figures)) f.src = photoPath(f.src);
  return doc;
}

export function getProgram(slug: string): ProgramDoc {
  const doc = readJson("programs", slug) as ProgramDoc;
  if (typeof doc.title !== "string" || !Array.isArray(doc.sections) || !Array.isArray(doc.lead)) {
    throw new Error(`원고 구조가 어긋났습니다 (programs/${slug}.json)`);
  }
  doc.summary_faq ??= [];
  doc.subtitles ??= [];
  return doc;
}
