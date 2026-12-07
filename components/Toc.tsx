"use client";

import { useEffect, useState } from "react";

export type TocItem = { id: string; label: string; count?: number };

/**
 * 쪽 안 목차 — 2026-12-05 G2. 지금 읽는 구간은 굵게 + 왼쪽 2px accent 막대(현재 위치 표시, 장식 아님), 나머지는 secondary.
 * 항목마다 왼쪽 2px 연한 선(line)이 이어지고 지금 항목만 accent 로 바뀐다. 서버에서 전부 렌더링되고, 클라이언트는 스크롤 위치에 따라 현재 항목만 바꾼다.
 * sticky 는 부르는 쪽이 둔다.
 */
export default function Toc({ items, className = "", label = "목차" }: { items: TocItem[]; className?: string; label?: string }) {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    const els = items.map((i) => document.getElementById(i.id)).filter((e): e is HTMLElement => !!e);
    if (els.length === 0) return;
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: 0 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [items]);

  return (
    <nav aria-label={label} className={className}>
      <ul className="flex flex-col">
        {items.map((it) => {
          const on = it.id === active;
          return (
            <li key={it.id}>
              <a
                href={`#${it.id}`}
                onClick={() => setActive(it.id)}
                aria-current={on ? "location" : undefined}
                className={`flex min-h-[44px] items-center gap-2.5 border-l-2 py-2 pl-4 text-body transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink ${
                  on ? "border-accent font-bold text-primary" : "border-line text-secondary hover:border-line-muted hover:text-accent"
                }`}
              >
                <span>{it.label}</span>
                {it.count !== undefined && <span className="text-caption text-accent">{it.count}</span>}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
