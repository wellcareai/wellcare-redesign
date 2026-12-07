import type { ReactNode } from "react";
import Toc, { type TocItem } from "./Toc";

/**
 * 상세 쪽의 본문 틀 — 좌 1/3 고정(sticky) 목차 + 우 2/3 본문.
 * `aside` 에는 목차 아래 더 둘 것(통계 박스 등)을 넣는다.
 */
export default function DetailFrame({
  toc,
  aside,
  children,
  className = "",
}: {
  toc: TocItem[];
  aside?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`wrap grid gap-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-24 ${className}`}>
      <div className="lg:sticky lg:top-[calc(var(--header-h)_+_40px)] lg:self-start">
        <div className="flex flex-col gap-10">
          <Toc items={toc} />
          {aside}
        </div>
      </div>
      <div className="flex min-w-0 flex-col gap-[120px]">{children}</div>
    </div>
  );
}

/** 본문 한 절 — H2 제목 + 1px 선 아래 내용 */
export function Section({
  id,
  title,
  count,
  children,
  className = "",
}: {
  id: string;
  title: ReactNode;
  count?: number;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={`flex scroll-mt-[calc(var(--header-h)_+_40px)] flex-col gap-10 ${className}`}>
      <div className="flex items-baseline gap-3 border-b border-line pb-5">
        <h2 className="text-h2 text-primary">{title}</h2>
        {count !== undefined && <span className="text-lead text-accent">{count}</span>}
      </div>
      {children}
    </section>
  );
}
