import type { ReactNode } from "react";
import { Minus, Plus } from "./ui";

/**
 * 아코디언 — 자바스크립트 없이 <details> 로. 접힌 본문도 DOM 에 있어 크롤러가 읽는다.
 * `card` 면 1px 테두리 카드, 아니면 1px 선으로 나눈 행.
 */
export function Accordion({
  title,
  meta,
  children,
  open = false,
  card = false,
  className = "",
}: {
  title: ReactNode;
  meta?: ReactNode;
  children: ReactNode;
  open?: boolean;
  card?: boolean;
  className?: string;
}) {
  return (
    <details
      open={open}
      className={`group transition-colors ${card ? "card px-6 py-5 hover:border-line-muted md:px-8 md:py-7" : "border-b border-line py-6"} ${className}`}
    >
      <summary className="group/sum flex cursor-pointer list-none items-center gap-4 [&::-webkit-details-marker]:hidden">
        <span className="flex-1 text-h3 text-primary transition-colors group-hover/sum:text-accent">{title}</span>
        {meta && <span className="hidden text-small text-secondary md:block">{meta}</span>}
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-pill bg-ink text-white transition-[background-color,transform] group-hover/sum:scale-110 group-hover/sum:bg-brand">
          <Plus className="group-open:hidden" size={14} />
          <Minus className="hidden group-open:block" size={14} />
        </span>
      </summary>
      <div className="flex flex-col gap-5 pt-5 text-body-16 text-secondary">{children}</div>
    </details>
  );
}
