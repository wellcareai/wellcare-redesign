import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import ReserveBand from "@/components/ReserveBand";
import { LineBlock } from "@/components/blocks";
import { CHECKUP_GROUPS } from "@/lib/checkups";
import { photoOrNone } from "@/lib/photos";

/*
 * 검진 상세 틀 — 2026-12-09 사용자가 준 시안 사이트(검진 쪽) 모양.
 * PC: 왼쪽 세로 메뉴(묶음 이름 + 굵은 선 + 쪽 목록, 머리말 아래 붙음) | 오른쪽 본문(사진 띠 제목 → 소개 줄 → 가는 선 → 구간들).
 * 1024 미만: 세로 메뉴 대신 위에 알약 줄(가로로 넘김). 맨 아래는 예약 안내 띠.
 * 사진은 photos.json `checkup.<slug>`(관리자 사진 바꾸기 '검진'), 비면 진한 면만.
 */
export default function CheckupFrame({ slug, title, lead, children }: { slug: "adult" | "kids" | "custom"; title: string; lead: readonly string[]; children: ReactNode }) {
  const here = `/checkup/${slug}`;
  const p = photoOrNone(`checkup.${slug}`);
  return (
    <>
      <div className="wrap grid grid-cols-[minmax(0,1fr)] gap-x-14 pb-section pt-5 lg:grid-cols-[220px_minmax(0,1fr)] lg:pt-14">
        <nav aria-label="웰케어 검진 프로그램" className="max-lg:-mx-[var(--container-pad)] max-lg:mb-5 max-lg:overflow-x-auto max-lg:px-[var(--container-pad)] lg:sticky lg:top-[calc(var(--header-h)+40px)] lg:self-start">
          <p className="hidden border-b-2 border-ink pb-4 text-[20px] font-bold leading-[1.4] text-primary lg:block">웰케어 검진 프로그램</p>
          <ul className="flex gap-2 lg:mt-2 lg:flex-col lg:gap-0">
            {CHECKUP_GROUPS.map((g) => {
              const on = g.href === here;
              return (
                <li key={g.href} className="shrink-0">
                  <Link
                    href={g.href}
                    aria-current={on ? "page" : undefined}
                    className={`flex min-h-[44px] items-center whitespace-nowrap text-body focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink max-lg:rounded-pill max-lg:border max-lg:px-4 lg:min-h-[48px] lg:border-b lg:border-line ${
                      on ? "font-semibold text-accent max-lg:border-accent max-lg:bg-tint" : "text-secondary hover:text-accent max-lg:border-line"
                    }`}
                  >
                    {g.title}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex min-w-0 flex-col">
          <header className="media-flat relative flex min-h-[170px] items-end overflow-hidden rounded-card bg-panel md:min-h-[240px]">
            {p && <Image src={p.src} alt="" fill priority sizes="(min-width: 1024px) 860px, 100vw" className="object-cover" />}
            {p && <span aria-hidden className="photo-veil absolute inset-0" />}
            <h1 className="relative px-5 pb-6 text-[30px] font-bold leading-[1.3] tracking-[-0.03em] text-white md:px-9 md:pb-8 md:text-[42px]">{title}</h1>
          </header>
          <LineBlock lines={lead} className="mt-7 border-b border-line pb-10 text-lead font-medium text-secondary md:mt-9 md:pb-14" />
          {children}
        </div>
      </div>
      <ReserveBand />
    </>
  );
}

/** 검진 쪽 구간 머리 — 제목 + 회색 한 줄 */
export function CheckupSection({ id, title, desc, children, rule = false }: { id: string; title: string; desc?: string; children: ReactNode; rule?: boolean }) {
  return (
    <section aria-labelledby={id} id={id.replace(/-title$/, "")} className="flex min-w-0 scroll-mt-[calc(var(--header-h)+24px)] flex-col pt-12 md:pt-16">
      <h2 id={id} className="text-[24px] font-bold leading-[1.35] tracking-[-0.03em] text-primary md:text-[28px]">
        {title}
      </h2>
      {desc && <p className="mt-3 text-body-16 text-secondary">{desc}</p>}
      <div className={`mt-7 min-w-0 md:mt-9 ${rule ? "border-t-2 border-ink" : ""}`}>{children}</div>
    </section>
  );
}
