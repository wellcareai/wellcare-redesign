import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { KakaoCta, PhoneLink } from "@/components/ui";
import { CLINIC } from "@/lib/clinic";
import type { Program } from "@/lib/programs";
import { ProcessSteps } from "@/components/blocks";
import { Note, Paras } from "./parts";

/*
 * 프로그램 상세 공통 틀 — 2026-11-16 수정 요청서 3번. 기능의학 일곱·특수 다섯이 같은 조각을 쓴다.
 * 첫 화면(전체 폭 사진) → 요약 바 4칸 → 소개(사진 + 글) → 작용 원리 카드 → 이런 분께 권해요(번호 목록 하나)
 * → 진행 과정(가로 카드) → 확인 사항 → 원장님 한마디 → 자주 묻는 질문 → 함께 볼 프로그램.
 * 왼쪽 목차는 뺐다. 원고에 없는 절은 그리지 않는다 — 문장을 지어내지 않는다.
 */

/** 본문 폭 — 사이트 컨테이너(2026-12-05 G1) */
const INNER = "wrap";

export type Tone = "base" | "sand";

/**
 * 한 절 — 제목 → 내용. 바탕은 미색/진한 미색을 번갈아.
 * 눈썹은 두지 않는다 (2026-11-27 병원 검토: "진행 과정 / 진행 방식" 처럼 제목과 같은 말을 되풀이했다).
 * `label` 은 원고에 제목이 없을 때 제목 자리에 쓴다.
 */
export function Band({ id, label, title, tone = "base", children }: { id: string; label: string; title?: ReactNode; tone?: Tone; children: ReactNode }) {
  return (
    <section id={id} className={`scroll-mt-[var(--header-h)] ${tone === "sand" ? "bg-sand" : ""}`}>
      <div className={`${INNER} flex flex-col gap-10 py-[88px] lg:gap-14 lg:py-[120px]`}>
        <h2 className="text-h2 text-primary">{title ?? label}</h2>
        {children}
      </div>
    </section>
  );
}

/**
 * 1. 첫 화면 — 2026-11-29 홈·하위 쪽과 같은 모양으로 통일: 미색 바탕, 진한 글씨, 왼쪽 글 / 오른쪽 사진.
 * (예전: 어두운 전체 폭 사진 위 흰 글씨 — 홈과 다른 사이트처럼 보였다)
 */
export function DetailHero({ program, group, lead, photo }: { program: Program; group: string; lead: string[]; photo?: { src: string; alt: string } }) {
  return (
    <section className={`${INNER} grid items-center gap-10 pb-14 pt-10 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:gap-16 lg:pb-16 lg:pt-16`}>
      <div className="flex flex-col gap-5">
        <nav aria-label="현재 위치" className="text-small text-tertiary">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link href="/" className="hover:text-accent">
                홈
              </Link>
            </li>
            <li className="flex items-center gap-2">
              <span aria-hidden>›</span>
              <span aria-current="page" className="text-secondary">
                {group}
              </span>
            </li>
          </ol>
        </nav>
        <h1 className="text-h1 text-primary">{program.name}</h1>
        <p className="max-w-[640px] text-lead font-medium text-secondary">{lead.join(" ")}</p>
        <div className="mt-3 flex flex-wrap items-center gap-x-8 gap-y-4">
          <KakaoCta>카카오톡 상담</KakaoCta>
          <PhoneLink tel={CLINIC.telephoneE164} number={CLINIC.telephone} />
        </div>
      </div>
      {/* 사진이 비어 있으면(관리자에서 뺐을 때) 같은 자리에 단색 면 */}
      {photo ? (
        <div className="relative aspect-[4/3] w-full">
          <Image src={photo.src} alt={photo.alt} fill priority sizes="(min-width: 1024px) 560px, 100vw" className="object-cover" />
        </div>
      ) : (
        <div aria-hidden className="aspect-[4/3] w-full rounded-media bg-panel" />
      )}
    </section>
  );
}

/** "HRV, QEEG 외 2" 의 "외 2" 가 다음 줄로 혼자 떨어지지 않게 앞 말과 묶는다 */
const keepTail = (v: string) => v.replace(/\s(외)\s(\S+)$/, "\u00a0$1\u00a0$2");

/** 2. 요약 4칸 — 첫 화면 아래 미색 칸 (더는 사진에 걸치지 않는다) */
export function SummaryBar({ cells }: { cells: { label: string; value: string }[] }) {
  if (!cells.length) return null;
  return (
    <div className={INNER}>
      <dl className={`grid grid-cols-2 gap-3 ${cells.length === 3 ? "lg:grid-cols-3" : cells.length === 2 ? "" : "lg:grid-cols-4"}`}>
        {cells.map((c, i) => (
          <div key={i} className="flex flex-col gap-2 rounded-card bg-paper px-5 py-5 md:px-7 md:py-6">
            <dt className="text-small text-accent">{c.label}</dt>
            <dd className="text-lead text-primary">{keepTail(c.value)}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

/** 3. 소개 — 왼쪽 제목 / 오른쪽 글 (병원소개 쪽과 같은 틀). 사진은 첫 화면에만 둔다 */
export function IntroSplit({ id = "intro", title, children }: { id?: string; title?: ReactNode; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-[var(--header-h)]">
      <div className={`${INNER} grid gap-8 py-[88px] lg:grid-cols-[380px_minmax(0,1fr)] lg:gap-16 lg:py-[120px]`}>
        {/* 제목이 쪽 이름과 같으면(부르는 쪽이 비워 보낸다) "프로그램 소개" */}
        <h2 className="text-h2 text-primary">{title ?? "프로그램 소개"}</h2>
        <div className="flex max-w-[780px] flex-col gap-7">{children}</div>
      </div>
    </section>
  );
}

/** 4. 카드 격자 — 작용 원리 카드 4개 (번호 → 제목 → 설명) */
export function InfoCards({ items }: { items: { title: string; body?: string[] }[] }) {
  const cols = items.length === 3 ? "lg:grid-cols-3" : items.length >= 5 ? "lg:grid-cols-3" : "lg:grid-cols-4";
  return (
    <ul className={`grid gap-4 sm:grid-cols-2 ${cols}`}>
      {items.map((it, i) => (
        <li key={i} className="flex flex-col gap-4 rounded-card bg-white p-6 md:p-7">
          <h3 className="text-lead text-primary">{it.title}</h3>
          {it.body?.length ? <Paras lines={it.body} size="text-body" className="gap-2.5" /> : null}
        </li>
      ))}
    </ul>
  );
}

/** 5. 이런 분께 권해요 — 번호 목록 하나 */
export function WhoList({ items }: { items: { title?: string; text?: string }[] }) {
  return (
    <ol className="grid gap-x-12 md:grid-cols-2">
      {items.map((it, i) => (
        <li key={i} className="flex gap-4 border-t border-line-muted py-5">
          <span aria-hidden className="mt-[0.7em] h-[6px] w-[6px] shrink-0 rounded-pill bg-accent" />
          <div className="flex flex-col gap-1.5">
            {it.title && <p className="text-lead text-primary">{it.title}</p>}
            {it.text && <p className={`text-body-16 ${it.title ? "text-secondary" : "text-primary"}`}>{it.text}</p>}
          </div>
        </li>
      ))}
    </ol>
  );
}

/**
 * 6. 진행 과정 — 2026-12-06 대표 지시로 가로 넘김 카드(모바일에서 화면 밖으로 잘림) → 번호 단계(ProcessSteps, 첫 진료 안내와 같은 디자인).
 */
export function StepCards({ steps }: { steps: { n: string; title: string; notes?: string[] }[] }) {
  return <ProcessSteps steps={steps} />;
}

/** 7. 확인 사항 — 금기 · 주의사항을 한 절에 나란히 */
export function CheckColumns({ groups }: { groups: { title: string; items: string[]; note?: string[] }[] }) {
  const cols = groups.length >= 3 ? "lg:grid-cols-3" : groups.length === 2 ? "lg:grid-cols-2" : "";
  return (
    <div className={`grid gap-4 ${cols}`}>
      {groups.map((g) => (
        <div key={g.title} className="flex flex-col gap-5 rounded-card bg-white p-6 md:p-8">
          <h3 className="border-b border-line-strong pb-4 text-lead text-primary">{g.title}</h3>
          <ul className="flex flex-col gap-3">
            {g.items.map((it, i) => (
              <li key={i} className="flex gap-3 text-body text-secondary">
                <span aria-hidden className="mt-[0.6em] h-[5px] w-[5px] shrink-0 rounded-pill bg-accent" />
                <span>{it}</span>
              </li>
            ))}
          </ul>
          <Note lines={g.note} />
        </div>
      ))}
    </div>
  );
}

/* 원장님 한마디 · 함께 볼 프로그램 · 펼친 FAQ 목록은 2026-12-04 요청서 2-3 · 5-1 로 뺐다 (FAQ 는 ProgramBody 의 FaqBand 가 접어서 그린다) */
