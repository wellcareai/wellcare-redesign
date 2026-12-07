import type { ReactNode } from "react";
import { Section } from "@/components/DetailFrame";
import type { Figure, Functional, FunctionalSection, NumberedSection, ShotsSection, TestItem, Titled } from "@/lib/content";
import { FUNCTIONAL_EXTRAS, TMS_PHOTOS, type FunctionalExtras, type Media } from "@/lib/program-extras";
import { CaptionCards, FigureBlock, H3, ItemAccordion, Note, NumberCards, Paras, Parts, PhotoCard, PhotoRow, Rows, TitledCards, slugify } from "./program/parts";

/**
 * 기능의학 원고(`content/functional/*.json`) → 피그마 상세 프레임의 절 패턴.
 *
 * 원고 절 종류와 화면 패턴의 짝:
 * - `quote`            → "웰케어 맞춤 처방" 절 (리드 22px + 노트)
 * - `who`              → "~이란?" 절 (문단. leadLen 앞부분은 Primary, 뒤는 Secondary)
 * - `intro`            → 맨 앞 정의 절 (당독소)
 * - `band` level 1     → 묶음 절(차례 줄) + 그 아래 번호 절 하나하나가 제 절 (피그마 "진단과 치료" → "자율신경 (HRV) 검사")
 * - `band` level 2     → 한 절 안에 번호 절들을 아코디언 카드로 (피그마 "맞춤형 치료")
 * - 띠 없는 번호 절     → `묶음` 값으로 가짜 띠: WHAT WE DO BEFORE → "진단과 치료"(level 1), WHAT WE OFFER → "맞춤형 치료"(level 2)
 * - 번호 없는 번호 절   → 제 절 ("이 곳에서는 어떤 검사를 하나요?")
 * - `tests`/`shotCards` → 제 절 (아코디언 / 주사 카드 격자)
 * - `shots`            → 묶음 안 아코디언 (사진 + 이름 + 설명 줄)
 * - `lists` TMS 묶음    → "권유 드리는 환자군"·"안전성"·"작용기전"·"TMS 치료 권장" 네 절로 승격 (피그마)
 * - `photo`/`figure`   → 사진 카드 / 도해 + 캡션,  `effects`·`lists` → 번호 카드,  `pairs` → 카드 둘,  `table` → 표
 */

export type Block = { id: string; label: string; node: ReactNode };

type Ctx = { doc: Functional; extras: FunctionalExtras; uid: (base: string) => string };

const TMS_HEAD = {
  who: "권유 드리는 환자군",
  ind: "적응 질환",
  rec: "이런 분들께 TMS 치료를 권장합니다.",
  safety: "경두개 자기 자극술의 안전성",
  contra: "경두개 자기자극술의 금기군",
  mech: "작용기전",
  method: "방법 및 소요시간",
} as const;

const TMS_SET = new Set<string>(Object.values(TMS_HEAD));
const isTms = (item: NumberedSection) => !!item.lists?.some((l) => l.heading === TMS_HEAD.mech);

function media(ctx: Ctx, key?: string): (Media & Partial<Figure>) | undefined {
  if (!key) return undefined;
  const base = ctx.doc.figures[key];
  const over = ctx.extras.figureOverride?.[key];
  if (!base && !over) return undefined;
  return { ...base, ...over } as Media & Partial<Figure>;
}

function figureCaption(f: Partial<Figure>): ReactNode {
  const lines: ReactNode[] = [];
  if (f.caption) lines.push(<p key="c" className="text-primary">{f.caption}</p>);
  if (f.axisY) lines.push(<p key="y">세로축 · {f.axisY}{f.unit ? ` (${f.unit})` : ""}</p>);
  if (f.axes?.length) lines.push(<p key="a">{f.axes.join(" · ")}</p>);
  if (f.ranges?.length) lines.push(<p key="r">{f.ranges.join(" → ")}</p>);
  if (f.arrows?.length) lines.push(<p key="w">{f.arrows.join(" · ")}</p>);
  if (f.rows?.length) {
    lines.push(
      <ul key="rows" className="flex flex-col gap-0.5">
        {f.rows.map((r, i) => (
          <li key={i}>
            <span className="text-primary">{r.phase}</span>
            {r.state && ` · ${r.state}`}
            {r.note && ` — ${r.note}`}
          </li>
        ))}
      </ul>,
    );
  }
  if (f.items?.length) {
    const Tag = f.ordered ? "ol" : "ul";
    lines.push(
      <Tag key="items" className={`flex flex-wrap gap-x-3 gap-y-0.5 ${f.ordered ? "list-inside list-decimal" : ""}`}>
        {f.items.map((it, i) => (
          <li key={i}>{it}</li>
        ))}
      </Tag>,
    );
  }
  if (f.source) lines.push(<p key="s" className="text-tertiary">출처 · {f.source}</p>);
  return lines.length ? lines : undefined;
}

function FigureOf({ ctx, k, max }: { ctx: Ctx; k?: string; max?: number }) {
  const f = media(ctx, k);
  if (!f) return null;
  return <FigureBlock figure={f} caption={figureCaption(f)} maxWidth={max} />;
}

function PhotoOf({ ctx, k }: { ctx: Ctx; k?: string }) {
  const f = media(ctx, k);
  return f ? <PhotoCard photo={f} /> : null;
}

function TitledLists({ lists, compact }: { lists: Titled[]; compact: boolean }) {
  if (compact) {
    return (
      <div className="flex flex-col gap-3 text-caption text-tertiary">
        {lists.map((l) => (
          <div key={l.heading} className="flex flex-col gap-0.5">
            <p>✓ {l.heading}</p>
            {l.items.map((it, i) => (
              <p key={i}>{it}</p>
            ))}
          </div>
        ))}
      </div>
    );
  }
  if (lists.length === 1) {
    const l = lists[0];
    return (
      <div className="flex flex-col gap-4">
        <H3>{l.heading}</H3>
        <Rows items={l.items} />
      </div>
    );
  }
  return <NumberCards cols={lists.length >= 6 ? 3 : 2} items={lists.map((l) => ({ title: l.en ? `${l.heading} ${l.en}` : l.heading, body: l.items }))} />;
}

function TableView({ table }: { table: NonNullable<NumberedSection["table"]> }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[560px] text-small">
        {table.caption && <caption className="sr-only">{table.caption}</caption>}
        <thead>
          <tr className="border-b border-line-strong text-left text-tertiary">
            {table.head.map((h) => (
              <th key={h} className="py-3 pr-4 font-normal">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((r, i) => (
            <tr key={i} className="border-b border-line align-top">
              {r.map((c, j) => (
                <td key={j} className={`py-3 pr-4 ${j === 0 ? "text-primary" : "text-secondary"}`}>
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** 번호 절 하나의 알맹이. `own` 이면 제 절(사진 카드 → 본문 → 카드), 아니면 아코디언 안(본문 → 사진 → ✓ 목록) */
function ItemContent({ ctx, item, own }: { ctx: Ctx; item: NumberedSection; own: boolean }) {
  const cards = own ? ctx.extras.bodyCards?.[item.title] : undefined;
  let body = own && item.body.length > 1 ? item.body.slice(1) : item.body;
  let cardBody: string[] = [];
  if (cards) {
    const cut = cards.from - (item.body.length - body.length);
    cardBody = body.slice(cut);
    body = body.slice(0, cut);
  }
  const lists = item.lists?.filter((l) => !TMS_SET.has(l.heading)) ?? [];
  // 긴 줄글은 소제목 토막으로. from 은 원고 문단 번호 — own 이면 첫 문단이 묶음 차례로 빠졌으니 그만큼 당긴다
  const offset = own && item.body.length > 1 ? 1 : 0;
  const partDefs = ctx.extras.bodyParts?.[item.title];
  const parts = partDefs
    ? partDefs
        .map((pt, i) => {
          const start = Math.max(pt.from - offset, 0);
          const end = i + 1 < partDefs.length ? Math.max(partDefs[i + 1].from - offset, 0) : body.length;
          return { label: pt.label, lines: body.slice(start, end) };
        })
        .filter((pt) => pt.lines.length > 0)
    : null;
  return (
    <>
      {own && <PhotoOf ctx={ctx} k={item.photo} />}
      {parts ? <Parts parts={parts} /> : <Paras lines={body} />}
      {item.note && <Note lines={[item.note]} />}
      {cardBody.length > 0 && <TitledCards items={cardBody.map((b, i) => ({ title: cards!.titles[i] ?? "", body: [b] }))} />}
      {!own && <PhotoOf ctx={ctx} k={item.photo} />}
      {item.pairs?.length ? (
        <ul className="grid gap-3 md:grid-cols-2">
          {item.pairs.map((p) => (
            <li key={p.en} className="card flex flex-col gap-3 p-6">
              <p className="eyebrow">{p.en}</p>
              <p className="text-large text-primary">{p.ko}</p>
              <Paras lines={p.body} size="text-small" />
            </li>
          ))}
        </ul>
      ) : null}
      {item.listHeading && !item.effects && <H3>{item.listHeading}</H3>}
      {item.effects?.length ? (
        <div className="flex flex-col gap-4">
          {item.listHeading && <H3>{item.listHeading}</H3>}
          <NumberCards cols={3} items={item.effects.map((e) => ({ title: e.label, body: [e.note] }))} />
        </div>
      ) : null}
      {lists.length > 0 && <TitledLists lists={lists} compact={!own} />}
      {item.table && <TableView table={item.table} />}
      <FigureOf ctx={ctx} k={item.figure} max={own ? undefined : 560} />
    </>
  );
}

function ShotsContent({ ctx, item }: { ctx: Ctx; item: ShotsSection }) {
  return (
    <ul className="flex flex-col">
      {item.items.map((s) => {
        const f = media(ctx, s.figure);
        return (
          <li key={s.name} className="rule flex gap-5 py-5">
            {f && (
              <span className="relative h-[72px] w-[72px] shrink-0 overflow-hidden">
                <FigureBlock figure={{ ...f, width: 1, height: 1 }} />
              </span>
            )}
            <div className="flex flex-col gap-1.5">
              <p className="text-large text-primary">{s.name}</p>
              <Paras lines={s.body} size="text-small" />
            </div>
          </li>
        );
      })}
    </ul>
  );
}

function TestContent({ ctx, t }: { ctx: Ctx; t: TestItem }) {
  return (
    <>
      {t.subheading && <p className="text-large text-primary">{t.subheading}</p>}
      <Paras lines={t.body} />
      {t.list?.length ? (
        <div className="flex flex-col gap-3">
          {t.listHeading && <p className="text-large text-primary">{t.listHeading}</p>}
          <ul className="flex flex-wrap gap-2">
            {t.list.map((l) => (
              <li key={l} className="chip">
                {l}
              </li>
            ))}
          </ul>
        </div>
      ) : null}
      <FigureOf ctx={ctx} k={t.figure} max={560} />
    </>
  );
}

/** TMS 원고 묶음 → 피그마의 네 절 */
function tmsBlocks(ctx: Ctx, item: NumberedSection): Block[] {
  const by = (h: string) => item.lists?.find((l) => l.heading === h);
  const out: Block[] = [];
  const who = by(TMS_HEAD.who);
  const ind = by(TMS_HEAD.ind);
  if (who || ind) {
    const id = ctx.uid("tms-who");
    out.push({
      id,
      label: TMS_HEAD.who,
      node: (
        <Section key={id} id={id} title={TMS_HEAD.who}>
          {who && <Paras lines={who.items} tone="primary" className="gap-0" />}
          {ind && (
            <div className="flex flex-col gap-4">
              <H3>{TMS_HEAD.ind}</H3>
              <Paras lines={ind.items} tone="primary" className="gap-0" />
            </div>
          )}
          <PhotoRow photos={TMS_PHOTOS.people} />
        </Section>
      ),
    });
  }
  const safety = by(TMS_HEAD.safety);
  const contra = by(TMS_HEAD.contra);
  const method = by(TMS_HEAD.method);
  if (safety || contra || method) {
    const id = ctx.uid("tms-safety");
    const q = safety?.items[0]?.endsWith("?") ? safety.items[0] : undefined;
    out.push({
      id,
      label: TMS_HEAD.safety,
      node: (
        <Section key={id} id={id} title={TMS_HEAD.safety}>
          <div className="-mt-4 flex flex-col gap-2.5">
            {safety && (
              <ItemAccordion title={q ?? safety.heading}>
                <Paras lines={q ? safety.items.slice(1) : safety.items} className="gap-0" />
              </ItemAccordion>
            )}
            {contra && (
              <ItemAccordion title={contra.heading}>
                <Paras lines={contra.items} />
              </ItemAccordion>
            )}
            {method && (
              <ItemAccordion title={method.heading} open={false}>
                <Paras lines={method.items} className="gap-0" />
              </ItemAccordion>
            )}
          </div>
        </Section>
      ),
    });
  }
  const mech = by(TMS_HEAD.mech);
  if (mech) {
    const id = ctx.uid("tms-mechanism");
    out.push({
      id,
      label: TMS_HEAD.mech,
      node: (
        <Section key={id} id={id} title={TMS_HEAD.mech}>
          <div className="flex flex-col gap-8">
            <FigureBlock figure={TMS_PHOTOS.mechanism[0]} caption={mech.items.slice(0, 2).map((l, i) => <p key={i}>{l}</p>)} />
            <FigureBlock figure={TMS_PHOTOS.mechanism[1]} caption={mech.items.slice(2).map((l, i) => <p key={i}>{l}</p>)} />
          </div>
        </Section>
      ),
    });
  }
  const rec = by(TMS_HEAD.rec);
  if (rec) {
    const id = ctx.uid("tms-recommend");
    const note = rec.items.filter((l) => l.startsWith("단,"));
    const lines = rec.items.filter((l) => !l.startsWith("단,"));
    const cards = TMS_PHOTOS.recommend.map((photo, i) => ({ photo, lines: lines.slice(i * 2, i * 2 + 2) }));
    out.push({
      id,
      label: "TMS 치료 권장",
      node: (
        <Section key={id} id={id} title={rec.heading}>
          {note.length > 0 && <Paras lines={note} tone="primary" />}
          <CaptionCards items={cards} round />
        </Section>
      ),
    });
  }
  return out;
}

type Group = { id: string; title: string; en?: string; level: 1 | 2; key: string; items: (NumberedSection | ShotsSection)[] };

function groupBlocks(ctx: Ctx, g: Group): Block[] {
  const out: Block[] = [];
  const tms: Block[] = [];
  const label = (it: NumberedSection | ShotsSection) => (it.n ? `${it.n} ${it.title}` : it.title);

  if (g.level === 1) {
    const children = g.items.map((it) => ({ it, id: ctx.uid(slugify(it.title, "item")) }));
    // 항목이 하나뿐이면 차례 줄을 그리지 않는다 — 바로 아래 절 제목을 한 번 더 적는 셈이었다 (2026-11-27 병원 검토)
    if (children.length > 1) out.push({
      id: g.id,
      label: g.title,
      node: (
        <Section key={g.id} id={g.id} title={g.title}>
          <ul className="-mt-4 flex flex-col">
            {children.map(({ it, id }) => (
              <li key={id} className="flex flex-col gap-2 border-b border-line py-6">
                <a href={`#${id}`} className="text-h3 text-primary hover:text-accent">
                  {label(it)}
                </a>
                {it.kind === "numbered" && it.body[0] && <Paras lines={[it.body[0]]} />}
              </li>
            ))}
          </ul>
        </Section>
      ),
    });
    for (const { it, id } of children) {
      out.push({
        id,
        label: it.title,
        node: (
          <Section key={id} id={id} title={it.title}>
            {it.kind === "numbered" ? <ItemContent ctx={ctx} item={it} own /> : <ShotsContent ctx={ctx} item={it} />}
          </Section>
        ),
      });
      if (it.kind === "numbered" && isTms(it)) tms.push(...tmsBlocks(ctx, it));
    }
    return [...out, ...tms];
  }

  out.push({
    id: g.id,
    label: g.title,
    node: (
      <Section key={g.id} id={g.id} title={g.title}>
        <div className="flex flex-col gap-2.5">
          {g.items.map((it, i) => {
            if (it.kind === "numbered" && !it.title) {
              return (
                <div key={i} className="flex flex-col gap-5">
                  <ItemContent ctx={ctx} item={it} own />
                </div>
              );
            }
            if (it.kind === "numbered" && isTms(it)) tms.push(...tmsBlocks(ctx, it));
            return (
              <ItemAccordion key={i} n={it.n || undefined} title={it.title}>
                {it.kind === "numbered" ? <ItemContent ctx={ctx} item={it} own={false} /> : <ShotsContent ctx={ctx} item={it} />}
              </ItemAccordion>
            );
          })}
        </div>
      </Section>
    ),
  });
  return [...out, ...tms];
}

function standalone(ctx: Ctx, s: FunctionalSection): Block | null {
  if (s.kind === "tests") {
    const id = ctx.uid("tests");
    return {
      id,
      label: s.heading,
      node: (
        <Section key={id} id={id} title={s.heading}>
          <div className="-mt-4 flex flex-col gap-2.5">
            {s.items.map((t) => (
              <ItemAccordion key={t.n} n={t.n} title={t.title}>
                <TestContent ctx={ctx} t={t} />
              </ItemAccordion>
            ))}
          </div>
        </Section>
      ),
    };
  }
  if (s.kind === "shotCards") {
    const id = ctx.uid("injections");
    return {
      id,
      label: s.heading,
      node: (
        <Section key={id} id={id} title={s.heading}>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {s.items.map((c) => (
              <li key={c.name} className="card flex flex-col gap-2 p-5">
                <p className="eyebrow">{c.en}</p>
                <p className="text-large text-primary">{c.name}</p>
                <p className="text-caption text-tertiary">{c.tag}</p>
                <ul className="pt-2 text-small text-secondary">
                  {c.uses.map((u) => (
                    <li key={u}>{u}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </Section>
      ),
    };
  }
  if (s.kind === "numbered") {
    const id = ctx.uid(slugify(s.title, "section"));
    return {
      id,
      label: s.title,
      node: (
        <Section key={id} id={id} title={s.title}>
          <ItemContent ctx={ctx} item={s} own />
        </Section>
      ),
    };
  }
  return null;
}

export function buildFunctional(doc: Functional): Block[] {
  const used = new Set<string>();
  const uid = (base: string) => {
    let id = base;
    for (let i = 2; used.has(id); i++) id = `${base}-${i}`;
    used.add(id);
    return id;
  };
  const ctx: Ctx = { doc, extras: FUNCTIONAL_EXTRAS[doc.slug] ?? {}, uid };
  const blocks: Block[] = [];

  if (doc.intro) {
    const id = uid("intro");
    blocks.push({
      id,
      label: doc.intro.heading,
      node: (
        <Section key={id} id={id} title={doc.intro.heading}>
          <Paras lines={doc.intro.body} tone="primary" />
        </Section>
      ),
    });
  }

  if (doc.quote) {
    const id = uid("quote");
    const moved = new Set(ctx.extras.symptomCards?.noteLines ?? []);
    const rest = doc.quote.note.filter((_, i) => !moved.has(i));
    const tagline = rest.filter((l) => l.includes("1:1 맞춤 진료"));
    const main = rest.filter((l) => !l.includes("1:1 맞춤 진료"));
    blocks.push({
      id,
      label: "웰케어 맞춤 처방",
      node: (
        <Section key={id} id={id} title="웰케어 맞춤 처방">
          <div className="-mt-4 flex flex-col gap-4">
            <p className="text-h3 text-primary">{doc.quote.lead}</p>
            <Paras lines={tagline} />
            <Paras lines={main} tone="primary" className="gap-0" />
          </div>
        </Section>
      ),
    });
    const sc = ctx.extras.symptomCards;
    if (sc) {
      const cid = uid("symptoms");
      blocks.push({
        id: cid,
        label: sc.title,
        node: (
          <Section key={cid} id={cid} title={sc.title}>
            <NumberCards items={sc.cards.map((c) => ({ title: c }))} />
            <Paras lines={sc.noteLines.map((i) => doc.quote!.note[i]).filter(Boolean)} className="gap-0" />
          </Section>
        ),
      });
    }
  }

  if (doc.who) {
    const id = uid("who");
    const wf = ctx.extras.whoFigure;
    const para = (text: string, i: number, tone: "primary" | "secondary") => {
      const cut = doc.who!.leadLen?.[i] ?? text.length;
      const head = text.slice(0, cut);
      const tail = text.slice(cut);
      return (
        <p key={i} className={`text-body-16 text-${tone}`}>
          {tail && tone === "primary" ? (
            <>
              <span className="text-primary">{head}</span>
              <span className="text-secondary">{tail}</span>
            </>
          ) : (
            text
          )}
        </p>
      );
    };
    const items = doc.who.items;
    blocks.push({
      id,
      label: doc.who.heading,
      node: (
        <Section key={id} id={id} title={doc.who.heading}>
          <div className="-mt-4 flex flex-col gap-3.5">
            {wf ? (
              <>
                <div className="flex flex-col gap-0">{items.slice(0, wf.after).map((t, i) => para(t, i, "primary"))}</div>
                <div className="card p-4 md:p-7">
                  <FigureBlock figure={wf} />
                </div>
                <div className="flex flex-col gap-0">{items.slice(wf.after).map((t, i) => para(t, i + wf.after, "secondary"))}</div>
              </>
            ) : (
              <div className="flex flex-col gap-2">{items.map((t, i) => para(t, i, "primary"))}</div>
            )}
          </div>
        </Section>
      ),
    });
  }

  let cur: Group | null = null;
  let pending: Block[] = [];
  const flush = () => {
    if (cur && cur.items.length) blocks.push(...groupBlocks(ctx, cur));
    cur = null;
    blocks.push(...pending);
    pending = [];
  };
  const pseudo = (name?: string): Group => {
    const before = name !== "WHAT WE OFFER";
    const title = before ? "진단과 치료" : "맞춤형 치료";
    return { id: uid(slugify(title, "group")), title, level: before ? 1 : 2, key: `pseudo:${name}`, items: [] };
  };

  for (const s of doc.sections) {
    if (s.kind === "band") {
      flush();
      cur = { id: uid(slugify(s.ko, "group")), title: s.ko, en: s.en, level: s.level === 1 ? 1 : 2, key: `band:${s.ko}`, items: [] };
      continue;
    }
    if (s.kind === "tests" || s.kind === "shotCards" || (s.kind === "numbered" && !s.n && s.title && !cur)) {
      const b = standalone(ctx, s);
      if (!b) continue;
      if (cur) pending.push(b);
      else blocks.push(b);
      continue;
    }
    if (s.kind === "numbered" && !s.n && s.title && cur?.level === 1) {
      // 묶음 안의 번호 없는 절 — 묶음을 닫고 제 절로 (장건강 "장내 미생물의 기능")
      flush();
      const b = standalone(ctx, s);
      if (b) blocks.push(b);
      continue;
    }
    // numbered | shots
    if (!cur) cur = pseudo(s.묶음);
    else if (cur.key.startsWith("pseudo:") && cur.key !== `pseudo:${s.묶음}`) {
      flush();
      cur = pseudo(s.묶음);
    }
    cur.items.push(s);
  }
  flush();

  return blocks;
}
