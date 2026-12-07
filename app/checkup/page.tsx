import type { Metadata } from "next";
import Link from "next/link";
import { BandHead } from "@/components/blocks";
import { Arrow } from "@/components/ui";
import { CHECKUP_GROUPS } from "@/lib/checkups";

/* 웰케어 검진 프로그램 — 2026-12-04 11-30 요청서 6. 진료 분야와 같은 진한 머리 띠 + 세 묶음 카드(성인 · 어린이 · 맞춤) */

export const metadata: Metadata = {
  title: "웰케어 검진 프로그램",
  description: "웰케어 성인 검진 · 어린이 검진 · 맞춤 검진. " + CHECKUP_GROUPS.map((g) => `${g.title}: ${g.desc}`).join(" "),
  alternates: { canonical: "/checkup" },
};

export default function CheckupPage() {
  return (
    <>
      <BandHead lines={["웰케어 검진 프로그램"]} />
      <section aria-label="검진 세 묶음" className="wrap py-section">
        <ul className="mx-auto grid max-w-[1200px] gap-5 md:grid-cols-3">
          {CHECKUP_GROUPS.map((g) => (
            <li key={g.href}>
              <Link
                href={g.href}
                className="group flex h-full min-h-[220px] flex-col gap-3 rounded-card bg-paper p-6 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink md:p-7"
              >
                <h2 className="text-[20px] font-bold leading-[1.4] text-primary md:text-[24px] group-hover:text-accent">{g.title}</h2>
                <p className="flex-1 text-body-16 text-secondary">{g.desc}</p>
                <span className="inline-flex items-center gap-2 text-small font-semibold text-accent">
                  자세히 보기
                  <Arrow />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
