import Link from "next/link";
import type { ReactNode } from "react";

/**
 * 하위 쪽 첫머리 — 2026-11-28 2차 기획에서 한 틀로 맞췄고, 2026-12-05 G2 에서 G1 토큰으로 다시 정리했다.
 * 컨테이너(wrap) 왼쪽 선: 경로 표시(14) → h1(44/30, 쪽 전환 효과가 자동으로 걸린다) → 설명(lead 크기, 단 760) → 아래 여백 뒤 가는 선 하나.
 * 선은 컨테이너 안쪽에만 긋는다(좌우 여백까지 늘어나지 않게). 선 아래 여백(mb)까지 이 부품이 맡아 다음 구간은 위 여백 없이 시작한다.
 * crumbs 를 비우면 경로 표시를 그리지 않는다 — 진료 분야 상세는 요청서 TABLE 24 에서 경로 표시를 뺐다.
 */
export default function PageHead({
  crumbs,
  title,
  desc,
  children,
}: {
  crumbs?: { label: string; href?: string }[];
  title: ReactNode;
  desc?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="wrap mb-12 pt-12 lg:mb-16 lg:pt-20">
      <div className="flex flex-col gap-5 border-b border-line pb-10 lg:pb-14">
        {crumbs && (
          <nav aria-label="현재 위치" className="text-small text-tertiary">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="hover:text-accent">
                  홈
                </Link>
              </li>
              {crumbs.map((c) => (
                <li key={c.label} className="flex items-center gap-2">
                  <span aria-hidden>›</span>
                  {c.href ? (
                    <Link href={c.href} className="hover:text-accent">
                      {c.label}
                    </Link>
                  ) : (
                    <span aria-current="page" className="text-secondary">
                      {c.label}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}
        <h1 className="text-h1 text-primary">{title}</h1>
        {desc && <div className="max-w-text text-lead font-medium text-secondary">{desc}</div>}
        {children}
      </div>
    </section>
  );
}
