"use client";

import { createContext, useContext, useEffect, useMemo, useState, useTransition } from "react";
import type { SaveResult } from "@/lib/admin/actions";
import { SPECIAL } from "@/lib/programs";

/**
 * 원고 JSON 을 그 모양대로 폼으로 펼치는 편집기.
 * - 글은 입력칸/여러 줄 칸, 목록은 항목 추가·삭제·순서 바꾸기, 묶음은 접히는 칸.
 * - 항목 이름(키)은 바꾸거나 더할 수 없다. 쪽이 그 이름으로 읽기 때문.
 * - 아래 "원본 JSON" 에서 통째로 고칠 수도 있다.
 */

type J = string | number | boolean | null | J[] | { [k: string]: J };
type Path = (string | number)[];

/** 주소·파일 이름으로 쓰이는 키 — 바꾸면 링크가 끊기니 읽기 전용 */
const READONLY = new Set(["slug", "source", "id", "href", "kind", "key", "status"]);
const COST_KINDS = ["비급여", "급여", "외국인"];

/** 자주 나오는 키의 한글 이름 */
const LABEL: Record<string, string> = {
  title: "제목",
  page_title: "쪽 제목",
  subtitles: "부제",
  subtitle: "부제",
  lead: "리드",
  summary: "요약",
  body: "본문",
  text: "글",
  heading: "소제목",
  items: "항목",
  sections: "절",
  quote: "인용",
  note: "메모",
  notes: "메모",
  name: "이름",
  en: "영문",
  ko: "한글",
  label: "라벨",
  value: "값",
  question: "질문",
  answer: "답",
  steps: "단계",
  number: "번호",
  baseDate: "고지 기준일",
  groupName: "분류 이름",
  min: "최소 금액(원)",
  max: "최대 금액(원)",
  faq: "자주 묻는 질문",
  summary_faq: "요약 Q&A",
  figures: "그림",
  figure: "그림",
  src: "파일 경로",
  alt: "대체 글(설명)",
  width: "너비",
  height: "높이",
  photo: "사진",
  cover: "표지",
  image: "이미지",
  programs: "관련 프로그램",
  groups: "묶음",
  featured: "대표",
  videos: "영상",
  pages: "관련 쪽",
  categories: "분류",
  held: "감수 메모",
  credential: "자격",
  education: "학력",
  career: "경력",
  week: "진료표",
  sat: "토요 진료 주차",
  books: "저서",
  coBooks: "공동 저서",
  research: "연구",
  papers: "논문",
  tv: "영상",
  frame: "틀",
  stats: "숫자 카드",
  posted: "게시일",
  hours: "진료시간",
  hoursLine: "상단 띠 한 줄",
  notices: "홈 소식 카드 (이벤트 · 공지)",
  category: "분류 (소식: 이벤트 · 공지 / 글: 증상 · 검사 · 용어 · 생활)",
  articles: "글",
  date: "날짜 (2026-12-04 형식)",
  youtube: "원장님 유튜브 영상 주소 또는 id (비우면 안 보임 · 소식 글은 채널 링크)",
  link: "누르면 갈 주소 (비우면 카카오톡 상담)",
  highlights: "홈 약력 3줄",
  cost: "비용 (값이 있을 때만 보임)",
  kind: "구분 (급여 · 비급여 · 외국인)",
  how: "검사 방법",
  prep: "준비 사항",
  result: "결과 안내",
  symptoms: "이런 증상이 있으신가요?",
  learn: "알아보기",
  tests: "기능의학 검사 항목",
  test: "검사 (검사 항목 slug)",
  desc: "무엇을 보나요",
  approach: "기능의학적 접근",
  related: "관련 특수 프로그램 (고른 것만 쪽에 보임)",
  intro: "소개 문단 (줄바꿈 = 화면 줄바꿈)",
  weeks: "일부 주만 진료하는 요일 (주차)",
  adult: "성인 검진",
  kids: "어린이 검진",
  custom: "맞춤 검진",
  tiers: "검진 카드",
  base: "앞 단계 한 줄 (예: 스탠다드 전체)",
  target: "대상",
  guide: "검사 안내",
  blood: "혈액검사 항목 표",
  group: "구분",
  plus: "키즈 플러스 ○",
  growth: "그로스 ○",
  social: "소셜",
  address: "주소",
  street: "도로명",
  locality: "구",
  region: "시",
  country: "국가",
  full: "전체 주소",
  telephone: "전화",
  telephoneDots: "전화(점 표기)",
  telephoneE164: "전화(국제 표기)",
  fax: "팩스",
  email: "이메일",
  legalName: "상호",
  director: "대표원장",
  businessNumber: "사업자등록번호",
  naverPlaceId: "네이버 플레이스 ID",
  kakaoChat: "카톡 상담 주소",
  kakaoChannel: "카톡 채널 주소",
  enFull: "영문 전체",
  channelUrl: "채널 주소",
  channelName: "채널 이름",
  featuredCover: "대표 영상 표지",
  functional: "기능의학",
  special: "특수 프로그램",
  short: "짧은 이름",
  caption: "표 제목",
  head: "표 머리",
  rows: "표 줄",
  uses: "쓰임",
  tag: "태그",
  effects: "효과",
  mechanism: "작용 기전",
  procedure: "치료 과정",
  phase: "단계",
  state: "상태",
  description: "설명",
  n: "번호",
  after: "몇 번째 문단 뒤",
  fit: "맞춤(contain/cover)",
  from: "시작 줄",
  titles: "제목들",
  cards: "카드",
  noteLines: "메모 줄 번호",
};

function labelOf(key: string | number): string {
  if (typeof key === "number") return `${key + 1}`;
  return LABEL[key] ? `${LABEL[key]} (${key})` : key;
}

function setAt(root: J, path: Path, value: J): J {
  if (path.length === 0) return value;
  const [head, ...rest] = path;
  if (Array.isArray(root)) {
    const next = root.slice();
    next[head as number] = setAt(root[head as number], rest, value);
    return next;
  }
  const obj = root as { [k: string]: J };
  return { ...obj, [head]: setAt(obj[head as string], rest, value) };
}

/** 비어 있는 목록에 처음 더할 항목의 모양 — 본뜰 항목이 없을 때 (2026-12-04 비용 칸) */
const TEMPLATE: Record<string, J> = {
  cost: { kind: "비급여", label: "", value: "" },
  articles: { slug: "", title: "", category: "증상", date: "", summary: "", body: [""], youtube: "" },
};

/** 처음 불러온 문서 — 읽기 전용 키(slug 등)는 원래 값이 있을 때만 잠근다. 새로 더한 항목의 slug 는 적을 수 있다 */
const InitialDoc = createContext<J>(null);

function getAt(root: J, path: Path): J | undefined {
  let cur: J | undefined = root;
  for (const k of path) {
    if (cur === null || cur === undefined || typeof cur !== "object") return undefined;
    cur = Array.isArray(cur) ? cur[k as number] : (cur as { [k: string]: J })[k as string];
  }
  return cur;
}

/** 짧은 글자 · 숫자 값만 가진 객체 목록(비용 칸, 진료시간 등) — 표(한 줄 = 한 항목)로 편집한다. 긴 문장이 있으면 카드 폼 그대로 */
function isFlatRows(value: J[], key: string | number | undefined): boolean {
  const rows = value.length ? value : typeof key === "string" && TEMPLATE[key] ? [TEMPLATE[key]] : [];
  return (
    rows.length > 0 &&
    rows.every(
      (v) =>
        v !== null &&
        typeof v === "object" &&
        !Array.isArray(v) &&
        Object.values(v).every((x) => typeof x === "number" || typeof x === "boolean" || (typeof x === "string" && x.length <= 60)),
    )
  );
}

/** 새 항목 틀 — 같은 목록의 마지막 항목 모양을 비워서 복사 */
function blank(sample: J): J {
  if (Array.isArray(sample)) return [];
  if (sample === null) return "";
  if (typeof sample === "object") return Object.fromEntries(Object.entries(sample).map(([k, v]) => [k, blank(v)]));
  if (typeof sample === "number") return 0;
  if (typeof sample === "boolean") return false;
  return "";
}

/** 접힌 항목의 요약 한 줄 */
function summaryOf(v: J, i: number): string {
  if (v && typeof v === "object" && !Array.isArray(v)) {
    const o = v as { [k: string]: J };
    for (const k of ["title", "heading", "name", "groupName", "question", "label", "lead", "text", "id", "slug"]) {
      const x = o[k];
      if (typeof x === "string" && x) return x.length > 60 ? `${x.slice(0, 60)}…` : x;
      if (Array.isArray(x) && typeof x[0] === "string") return `${(x[0] as string).slice(0, 60)}…`;
    }
  }
  if (typeof v === "string") return v.slice(0, 60);
  return `${i + 1}번째`;
}

const INPUT = "w-full rounded-sm border border-[#d5dae1] bg-white px-3 py-2 text-[16px] text-primary outline-none transition-colors focus:border-accent focus:ring-2 focus:ring-accent/20 disabled:bg-[#f1f3f5] disabled:text-tertiary";

function Field({ value, path, label, readonly, multiline, onChange }: { value: J; path: Path; label: string; readonly: boolean; multiline?: boolean; onChange: (p: Path, v: J) => void }) {
  if (typeof value === "string" || value === null) {
    const s = value ?? "";
    const long = multiline || s.length > 60 || s.includes("\n");
    return (
      <label className="flex flex-col gap-1.5">
        <span className="text-caption text-secondary">{label}</span>
        {long ? (
          <textarea className={`${INPUT} field-sizing-content ${multiline ? "min-h-[44px]" : "min-h-[72px]"} leading-[1.6]`} value={s} disabled={readonly} onChange={(e) => onChange(path, e.target.value)} />
        ) : (
          <input className={INPUT} value={s} disabled={readonly} onChange={(e) => onChange(path, value === null && e.target.value === "" ? null : e.target.value)} />
        )}
      </label>
    );
  }
  if (typeof value === "number") {
    return (
      <label className="flex flex-col gap-1.5">
        <span className="text-caption text-secondary">{label}</span>
        <input type="number" className={`${INPUT} max-w-[200px]`} value={value} disabled={readonly} onChange={(e) => onChange(path, Number(e.target.value))} />
      </label>
    );
  }
  if (typeof value === "boolean") {
    return (
      <label className="flex items-center gap-2 text-small text-primary">
        <input type="checkbox" checked={value} disabled={readonly} onChange={(e) => onChange(path, e.target.checked)} />
        {label}
      </label>
    );
  }
  return null;
}

function Node({ value, path, label, depth, onChange }: { value: J; path: Path; label: string; depth: number; onChange: (p: Path, v: J) => void }) {
  const key = path[path.length - 1];
  const initialDoc = useContext(InitialDoc);
  const original = getAt(initialDoc, path);
  const readonly = typeof key === "string" && READONLY.has(key) && typeof value === "string" && typeof original === "string" && original !== "";

  if (Array.isArray(value)) {
    const primitive = value.every((v) => typeof v !== "object" || v === null);
    const template = typeof key === "string" ? TEMPLATE[key] : undefined;
    const add = () => onChange(path, [...value, value.length ? blank(value[value.length - 1]) : (template ?? "")]);
    const remove = (i: number) => onChange(path, value.filter((_, k) => k !== i));
    const move = (i: number, d: -1 | 1) => {
      const j = i + d;
      if (j < 0 || j >= value.length) return;
      const next = value.slice();
      [next[i], next[j]] = [next[j], next[i]];
      onChange(path, next);
    };
    // 12-09: 관련 특수 프로그램은 slug 를 적는 대신 이름을 보고 고른다(순서는 프로그램 목록 순)
    if (key === "related") {
      const picked = new Set(value.filter((v): v is string => typeof v === "string"));
      return (
        <fieldset className="flex flex-col gap-2">
          <legend className="mb-2 text-caption font-semibold text-secondary">{label}</legend>
          {SPECIAL.map((p) => (
            <label key={p.slug} className="flex min-h-[40px] items-center gap-3 text-[16px] text-primary">
              <input
                type="checkbox"
                className="size-5"
                checked={picked.has(p.slug)}
                onChange={(e) => {
                  const next = new Set(picked);
                  if (e.target.checked) next.add(p.slug);
                  else next.delete(p.slug);
                  onChange(path, SPECIAL.filter((x) => next.has(x.slug)).map((x) => x.slug));
                }}
              />
              {p.name}
            </label>
          ))}
        </fieldset>
      );
    }
    if (isFlatRows(value, key)) {
      const cols = Object.keys((value[0] ?? template) as { [k: string]: J });
      return (
        <fieldset className="flex flex-col gap-3">
          <legend className="mb-2 text-caption font-semibold text-secondary">
            {label} <span className="font-normal text-tertiary">{value.length}</span>
          </legend>
          {value.length > 0 && (
            <table className="w-full border-collapse text-left">
              <thead>
                <tr>
                  {cols.map((c) => (
                    <th key={c} scope="col" className="border-b border-line bg-[#f6f7f9] px-2 py-2.5 text-[16px] font-semibold text-secondary">
                      {labelOf(c)}
                    </th>
                  ))}
                  <th scope="col" className="w-[120px] border-b border-line bg-[#f6f7f9] pb-2">
                    <span className="sr-only">순서 · 삭제</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {value.map((row, i) => (
                  <tr key={i} className="align-top">
                    {cols.map((c) => {
                      const cell = (row as { [k: string]: J })[c];
                      const ro = READONLY.has(c);
                      return (
                        <td key={c} className="border-b border-line px-1 py-2">
                          {key === "cost" && c === "kind" ? (
                            /* 12-08: 비용 구분은 고를 수 있게(다른 문서의 kind 는 그대로 읽기 전용) */
                            <select
                              aria-label={`${i + 1}번째 ${labelOf(c)}`}
                              className={INPUT}
                              value={typeof cell === "string" ? cell : ""}
                              onChange={(e) => onChange([...path, i, c], e.target.value)}
                            >
                              {COST_KINDS.map((k) => (
                                <option key={k} value={k}>
                                  {k}
                                </option>
                              ))}
                            </select>
                          ) : typeof cell === "boolean" ? (
                            <input
                              type="checkbox"
                              aria-label={`${i + 1}번째 ${labelOf(c)}`}
                              checked={cell}
                              onChange={(e) => onChange([...path, i, c], e.target.checked)}
                              className="size-5"
                            />
                          ) : (
                          <input
                            aria-label={`${i + 1}번째 ${labelOf(c)}`}
                            className={INPUT}
                            type={typeof cell === "number" ? "number" : "text"}
                            value={cell === null ? "" : String(cell)}
                            disabled={ro && typeof cell === "string" && cell !== ""}
                            onChange={(e) => onChange([...path, i, c], typeof cell === "number" ? Number(e.target.value) : e.target.value)}
                          />
                          )}
                        </td>
                      );
                    })}
                    <td className="border-b border-line py-2 text-caption text-tertiary">
                      <button type="button" onClick={() => move(i, -1)} className="px-1.5 hover:text-accent" aria-label="위로">↑</button>
                      <button type="button" onClick={() => move(i, 1)} className="px-1.5 hover:text-accent" aria-label="아래로">↓</button>
                      <button type="button" onClick={() => remove(i)} className="px-1.5 hover:text-[#b4453a]">삭제</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
          <button type="button" onClick={add} className="self-start rounded-sm border border-dashed border-[#c5ccd6] px-3 py-1.5 text-[16px] font-semibold text-accent hover:border-accent hover:bg-tint">
            + 줄 추가
          </button>
        </fieldset>
      );
    }
    return (
      <fieldset className="flex flex-col gap-3">
        <legend className="mb-2 text-caption font-semibold text-secondary">
          {label} <span className="font-normal text-tertiary">{value.length}</span>
        </legend>
        {value.map((item, i) => (
          <div key={i} className={primitive ? "flex items-start gap-2" : "flex flex-col gap-3 rounded-[10px] border border-line bg-[#fafbfc] p-4"}>
            {primitive ? (
              <div className="min-w-0 flex-1">
                <Field value={item} path={[...path, i]} label={`${i + 1}`} readonly={false} multiline onChange={onChange} />
              </div>
            ) : (
              <details open={value.length <= 3 || depth > 1}>
                <summary className="cursor-pointer text-small text-primary">
                  <span className="mr-2 text-tertiary">{i + 1}</span>
                  {summaryOf(item, i)}
                </summary>
                <div className="mt-4">
                  <Node value={item} path={[...path, i]} label="" depth={depth + 1} onChange={onChange} />
                </div>
              </details>
            )}
            <div className={`flex shrink-0 gap-1 text-caption text-tertiary ${primitive ? "pt-7" : "justify-end"}`}>
              <button type="button" onClick={() => move(i, -1)} className="px-1.5 hover:text-accent" aria-label="위로">↑</button>
              <button type="button" onClick={() => move(i, 1)} className="px-1.5 hover:text-accent" aria-label="아래로">↓</button>
              <button type="button" onClick={() => remove(i)} className="px-1.5 hover:text-[#b4453a]">삭제</button>
            </div>
          </div>
        ))}
        <button type="button" onClick={add} className="self-start rounded-sm border border-dashed border-[#c5ccd6] px-3 py-1.5 text-[16px] font-semibold text-accent hover:border-accent hover:bg-tint">
          + 항목 추가
        </button>
      </fieldset>
    );
  }

  if (value && typeof value === "object") {
    const entries = Object.entries(value);
    const inner = (
      <div className="grid gap-4">
        {entries.map(([k, v]) => (
          <Node key={k} value={v} path={[...path, k]} label={labelOf(k)} depth={depth + 1} onChange={onChange} />
        ))}
      </div>
    );
    if (!label) return inner;
    return (
      <fieldset className="flex flex-col gap-3 border-l-2 border-line pl-4">
        <legend className="mb-2 text-caption font-semibold text-secondary">{label}</legend>
        {inner}
      </fieldset>
    );
  }

  return <Field value={value} path={path} label={label || String(key)} readonly={readonly} onChange={onChange} />;
}

export default function JsonEditor({
  id,
  initialText,
  sha,
  save,
}: {
  id: string;
  initialText: string;
  sha?: string;
  save: (id: string, text: string, sha: string | undefined, memo: string) => Promise<SaveResult>;
}) {
  const initial = useMemo(() => JSON.parse(initialText) as J, [initialText]);
  const [doc, setDoc] = useState<J>(initial);
  const [raw, setRaw] = useState("");
  const [rawError, setRawError] = useState("");
  const [memo, setMemo] = useState("");
  const [result, setResult] = useState<SaveResult | null>(null);
  const [pending, start] = useTransition();
  const [savedText, setSavedText] = useState(JSON.stringify(initial));

  const text = JSON.stringify(doc);
  const dirty = text !== savedText;

  useEffect(() => {
    if (!dirty) return;
    const h = (e: BeforeUnloadEvent) => {
      e.preventDefault();
    };
    window.addEventListener("beforeunload", h);
    return () => window.removeEventListener("beforeunload", h);
  }, [dirty]);

  const onChange = (p: Path, v: J) => setDoc((d) => setAt(d, p, v));

  const applyRaw = () => {
    try {
      setDoc(JSON.parse(raw) as J);
      setRawError("");
    } catch {
      setRawError("JSON 이 깨져 있습니다. 괄호나 따옴표를 확인해 주세요.");
    }
  };

  const submit = () =>
    start(async () => {
      const r = await save(id, JSON.stringify(doc), sha, memo);
      setResult(r);
      if (r.ok) {
        window.dispatchEvent(new Event("admin:saved")); // 미리보기 판이 다시 불러온다
        setSavedText(JSON.stringify(doc));
        setMemo("");
      }
    });

  return (
    <div className="flex max-w-[980px] flex-col gap-4">
      <div className="admin-panel sticky top-3 z-10 flex flex-wrap items-center gap-3 px-4 py-3">
        <input
          className={`${INPUT} max-w-[360px] flex-1`}
          placeholder="변경 메모 (선택) — 예: 토요일 진료시간 변경"
          value={memo}
          onChange={(e) => setMemo(e.target.value)}
        />
        <button type="button" onClick={submit} disabled={pending || !dirty} className="btn btn-brand disabled:opacity-50">
          {pending ? "저장 중…" : "저장"}
        </button>
        {dirty && !pending && <span className="text-caption text-accent">저장하지 않은 변경이 있습니다</span>}
        {result && <span className={`text-small ${result.ok ? "text-accent" : "text-[#b4453a]"}`}>{result.message}</span>}
      </div>

      <div className="admin-panel p-5 md:p-7">
        <InitialDoc.Provider value={initial}>
          <Node value={doc} path={[]} label={Array.isArray(doc) ? "항목" : ""} depth={0} onChange={onChange} />
        </InitialDoc.Provider>
      </div>

      <details className="admin-panel px-5 py-4 md:px-7">
        <summary className="cursor-pointer text-[16px] font-semibold text-secondary">원본 JSON 으로 고치기</summary>
        <div className="mt-4 flex flex-col gap-3">
          <p className="text-caption text-tertiary">항목 이름은 바꾸지 말고 값만 고치세요. 적용을 누르면 위 폼에 반영되고, 저장은 따로 눌러야 합니다.</p>
          <textarea
            className={`${INPUT} min-h-[320px] font-mono text-[13px] leading-[1.5]`}
            value={raw}
            onFocus={() => raw === "" && setRaw(JSON.stringify(doc, null, 2))}
            onChange={(e) => setRaw(e.target.value)}
            placeholder="누르면 지금 내용이 나타납니다"
          />
          {rawError && <p className="text-small text-[#b4453a]">{rawError}</p>}
          <button type="button" onClick={applyRaw} className="btn self-start">
            폼에 적용
          </button>
        </div>
      </details>
    </div>
  );
}
