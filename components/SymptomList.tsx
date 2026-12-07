"use client";

import Link from "next/link";
import { useState } from "react";
import { Arrow, Minus, Plus } from "./ui";

export type Symptom = {
  question: string;
  program: string;
  href: string;
  area: "gut" | "brain" | "autonomic";
  answer: string[];
};

const TABS: { key: "all" | Symptom["area"]; label: string }[] = [
  { key: "all", label: "전체" },
  { key: "gut", label: "장" },
  { key: "brain", label: "뇌" },
  { key: "autonomic", label: "자율신경" },
];

/** 홈 05 — 영역 탭 + 증상 아코디언. 본문은 서버에서 전부 나온다(접힌 답변도 DOM 에 있음). */
export default function SymptomList({ items }: { items: Symptom[] }) {
  const [tab, setTab] = useState<(typeof TABS)[number]["key"]>("all");
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const list = items
    .map((s, i) => ({ ...s, i }))
    .filter((s) => tab === "all" || s.area === tab);

  return (
    <div className="flex w-full flex-col">
      <div className="flex gap-8 border-b border-line" role="tablist">
        {TABS.map((t) => {
          const on = t.key === tab;
          const count = t.key === "all" ? items.length : items.filter((s) => s.area === t.key).length;
          return (
            <button
              key={t.key}
              type="button"
              role="tab"
              aria-selected={on}
              onClick={() => {
                setTab(t.key);
                setOpenIdx(null);
              }}
              className={`-mb-px pb-3.5 text-body ${on ? "border-b-2 border-line-strong text-primary" : "text-tertiary hover:text-primary"}`}
            >
              {t.label}
              {t.key === "all" && ` ${count}`}
            </button>
          );
        })}
      </div>

      {list.map((s) => {
        const open = openIdx === s.i;
        return (
          <div key={s.i} className="flex flex-col gap-5 border-b border-line py-7">
            <button
              type="button"
              className="flex w-full items-center gap-4 text-left md:gap-6"
              aria-expanded={open}
              onClick={() => setOpenIdx(open ? null : s.i)}
            >
              <span className="text-small text-tertiary">{String(s.i + 1).padStart(2, "0")}</span>
              <span className="flex-1 text-lead text-primary">{s.question}</span>
              <span className="hidden text-small text-secondary md:block">{s.program}</span>
              <span className="text-primary">{open ? <Minus /> : <Plus />}</span>
            </button>
            <div className={`flex flex-col gap-5 md:pl-[46px] ${open ? "" : "hidden"}`}>
              <p className="text-body-16 text-secondary">
                {s.answer.map((l, k) => (
                  <span key={k} className="md:block">
                    {l}{" "}
                  </span>
                ))}
              </p>
              <Link href={s.href} className="link-line self-start text-small">
                {s.program} 보기
                <Arrow />
              </Link>
            </div>
          </div>
        );
      })}
    </div>
  );
}
