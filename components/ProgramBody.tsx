import type { ReactNode } from "react";
import type { LabelledItem, ProgramDoc, ProgramSection, QA } from "@/lib/content";
import { Checklist, ExpandRow, ProcessSteps } from "./blocks";
import { Band, CheckColumns, InfoCards, IntroSplit, StepCards, WhoList, type Tone } from "./program/frame";
import { H3, Note, Paras } from "./program/parts";

/**
 * 특수 프로그램 원고(`content/programs/*.json`) → 상세 공통 틀 (2026-11-16 수정 요청서 3번).
 *
 * - `lead`                                   → 소개 (사진 + 글 2단)
 * - `mechanism` + `mechanism_flow`           → 작용 원리 (카드 + "→" 단계 줄)
 * - `features` / `life_services` / `life_outcomes` / `life_features` → 제 이름의 카드 절
 * - `symptoms` + `indications` / `life_targets` → 이런 분께 권해요 (번호 목록 하나로 합침)
 * - `procedure` / `life_steps`               → 진행 과정 (Step 가로 카드)
 * - `contraindication_*` + `visit_notes`     → 확인 사항 (한 절에 나란히)
 * - `summary_faq` + `safety` + `faq`         → 자주 묻는 질문 (펼치기)
 *
 * 문장은 원고 그대로다. 배치만 정한다.
 */

type Kind = ProgramSection["kind"];
type Paragraphs = Extract<ProgramSection, { paragraphs: string[] }>;
type Labelled = Extract<ProgramSection, { items: LabelledItem[] }>;
type Listed = Extract<ProgramSection, { items: string[] }>;
type Stepped = Extract<ProgramSection, { steps: unknown[] }>;
type FlowSection = Extract<ProgramSection, { kind: "mechanism_flow" }>;
type Mechanism = Extract<ProgramSection, { kind: "mechanism" }>;
type Faq = Extract<ProgramSection, { kind: "faq" }>;

/** 원고에서 그 종류의 절 하나. 모양(T)은 부르는 쪽이 종류에 맞춰 정한다 */
function pick<T extends ProgramSection>(doc: ProgramDoc, kind: Kind): T | undefined {
  return doc.sections.find((s) => s.kind === kind) as T | undefined;
}

function pairUp(items: LabelledItem[]): { title: string; body: string[] }[] {
  if (items.every((it) => it.label)) return items.map((it) => ({ title: it.label!, body: it.text }));
  const out: { title: string; body: string[] }[] = [];
  for (let i = 0; i < items.length; i += 2) {
    out.push({ title: items[i].text.join(" "), body: items[i + 1]?.text ?? [] });
  }
  return out;
}

/* 작용 기전 "A → B → C" — 2026-12-06 화살표 칩 → 번호 단계(작은 글자, 진행 과정과 같은 디자인) */
function Flow({ text }: { text: string }) {
  const steps = text.split("→").map((s) => s.trim()).filter(Boolean);
  return <ProcessSteps steps={steps.map((s) => ({ title: s }))} size="sm" />;
}

const q = (s: string) => (/[?.]$/.test(s) ? s : `${s}?`);

/**
 * 소개부터 확인 사항까지 — 2026-12-04 11-30 요청서 2-3 · 7: 한 쪽이 너무 길지 않게.
 * 펼쳐 두는 것: 소개 · 이런 분께 권해요 · 진행 과정. 접어 두는 것(누르면 펼침, 글은 DOM 에 있다): 작용 원리 · 특징 · 확인 사항.
 * 안전성 · 한눈에 보기 문답 · Q&A 는 아래 FaqBand 에서 접는다.
 */
export function SpecialMain({ doc }: { doc: ProgramDoc }) {
  const parts: ((tone: Tone) => ReactNode)[] = [];
  const folded: { key: string; title: string; node: ReactNode }[] = [];

  const mech = pick<Mechanism>(doc, "mechanism");
  const flow = pick<FlowSection>(doc, "mechanism_flow");
  if (mech || flow) {
    folded.push({
      key: "mechanism",
      title: mech?.heading ?? flow?.heading ?? "작용 원리",
      node: (
      <div className="flex flex-col gap-8">
        {mech?.intro && <Paras lines={mech.intro} tone="primary" />}
        {mech && <InfoCards items={mech.items.map((it) => ({ title: it.label ?? it.text[0], body: it.label ? it.text : it.text.slice(1) }))} />}
        <Note lines={mech?.note} />
        {flow && (flow.flow?.length || flow.groups?.length) ? (
          <div className="flex flex-col gap-5">
            {mech && <H3>{flow.heading}</H3>}
            {flow.flow?.map((f, i) => <Flow key={i} text={f} />)}
            {flow.groups?.map((g) => (
              <div key={g.label ?? g.text[0]} className="flex flex-col gap-3 pt-2">
                {g.label && <p className="text-lead text-primary">{g.label}</p>}
                {g.text.map((t, i) => (t.includes("→") ? <Flow key={i} text={t} /> : <p key={i} className="text-body text-secondary">{t}</p>))}
              </div>
            ))}
            <Note lines={flow.note} />
          </div>
        ) : null}
      </div>
      ),
    });
  }

  for (const [kind, label] of [
    ["life_services", "구성 프로그램"],
    ["features", "특징"],
    ["life_outcomes", "기대할 수 있는 변화"],
  ] as const) {
    const s = pick<Labelled>(doc, kind);
    if (!s) continue;
    folded.push({
      key: kind,
      title: s.heading ?? label,
      node: (
        <div className="flex flex-col gap-6">
          <InfoCards items={pairUp(s.items)} />
          <Note lines={s.note} />
        </div>
      ),
    });
  }

  const symptoms = pick<Paragraphs>(doc, "symptoms");
  const who = pick<Labelled>(doc, "indications") ?? pick<Labelled>(doc, "life_targets");
  if (symptoms || who) {
    // 2026-12-04 작업 D: 체크 목록과 권유 환자군을 한 목록에 섞지 않는다.
    // 원고의 체크 문장은 짧은 한 줄이고, 끝의 긴 문단('이러한 증상은 …')은 설명이라 체크 아래 글로 둔다
    const checks = symptoms?.paragraphs.filter((p) => p.length <= 60) ?? [];
    const explain = symptoms?.paragraphs.filter((p) => p.length > 60) ?? [];
    const whoItems = who?.items.map((it) => (it.label ? { title: it.label, text: it.text.join(" ") } : { text: it.text.join(" ") })) ?? [];
    parts.push((tone) => (
      <Band key="who" id="who" label="이런 분께 권해요" title={symptoms ? q(symptoms.title) : who!.heading} tone={tone}>
        {checks.length > 0 && <Checklist items={checks} />}
        <Paras lines={explain} />
        <Note lines={symptoms?.note} />
        {whoItems.length > 0 && (
          <div className="flex flex-col gap-5 pt-4">
            <H3>이런 분께 권해요</H3>
            <WhoList items={whoItems} />
            <Note lines={who?.note} />
          </div>
        )}
      </Band>
    ));
  }

  const proc = pick<Stepped>(doc, "procedure") ?? pick<Stepped>(doc, "life_steps");
  if (proc) {
    const per = proc.note && proc.note.length === proc.steps.length * 2 ? 2 : proc.note && proc.note.length === proc.steps.length ? 1 : 0;
    parts.push((tone) => (
      <Band key="steps" id="steps" label="진행 과정" title={proc.heading} tone={tone}>
        {proc.intro && <Paras lines={proc.intro} tone="primary" />}
        <StepCards
          steps={proc.steps.map((s, i) => ({ n: s.number || String(i + 1).padStart(2, "0"), title: s.text, notes: per ? proc.note!.slice(i * per, i * per + per) : undefined }))}
        />
        {per === 0 && proc.note?.length ? <Paras lines={proc.note} /> : null}
      </Band>
    ));
  }

  const lifeFeatures = pick<Labelled>(doc, "life_features");
  if (lifeFeatures) {
    parts.push((tone) => (
      <Band key="life-features" id="life-features" label="특징" title={lifeFeatures.heading} tone={tone}>
        <InfoCards items={pairUp(lifeFeatures.items)} />
        <Note lines={lifeFeatures.note} />
      </Band>
    ));
  }

  const checks = [pick<Listed>(doc, "contraindication_absolute"), pick<Listed>(doc, "contraindication_review"), pick<Listed>(doc, "visit_notes")].filter((s): s is Listed => !!s);
  if (checks.length) {
    folded.push({
      key: "checks",
      title: "치료 전에 꼭 확인해 주세요",
      node: <CheckColumns groups={checks.map((s) => ({ title: s.heading, items: s.items, note: s.note }))} />,
    });
  }

  if (folded.length) {
    parts.push((tone) => (
      <Band key="more" id="more" label="자세히 알아보기" tone={tone}>
        <div className="border-t border-line-strong">
          {folded.map((f) => (
            <ExpandRow key={f.key} id={`more-${f.key.replace(/_/g, "-")}`} title={f.title}>
              {f.node}
            </ExpandRow>
          ))}
        </div>
      </Band>
    ));
  }

  return (
    <>
      <IntroSplit title={doc.subtitles.at(-1) ?? doc.title}>
        <div className="flex flex-col gap-4">
          <p className="text-large text-primary">{doc.lead[0]}</p>
          <Paras lines={doc.lead.slice(1)} />
        </div>
      </IntroSplit>
      {parts.map((p, i) => p(i % 2 === 0 ? "sand" : "base"))}
    </>
  );
}

/** 자주 묻는 질문 — 한눈에 보기 문답 + 안전성 + Q&A 를 한 목록으로 */
export function specialFaq(doc: ProgramDoc): QA[] {
  const safety = pick<Paragraphs>(doc, "safety");
  const faq = pick<Faq>(doc, "faq");
  return [
    ...doc.summary_faq,
    ...(safety ? [{ question: safety.heading, answer: safety.paragraphs, note: safety.note }] : []),
    ...(faq?.items ?? []),
  ];
}

/** 자주 묻는 질문 — 모두 접어 두고 질문을 눌러 펼친다 (2026-12-04 요청서 7) */
export function FaqBand({ items, tone = "base" }: { items: QA[]; tone?: Tone }) {
  if (!items.length) return null;
  return (
    <Band id="faq" label="자주 묻는 질문" tone={tone}>
      <div className="border-t border-line-strong">
        {items.map((qa) => (
          <ExpandRow key={qa.question} title={qa.question}>
            <Paras lines={qa.answer} />
            <Note lines={qa.note} />
          </ExpandRow>
        ))}
      </div>
    </Band>
  );
}
