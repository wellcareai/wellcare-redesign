import type { Metadata } from "next";
import Link from "next/link";
import { BandHead } from "@/components/blocks";
import { Arrow } from "@/components/ui";
import { getCare } from "@/lib/care";
import { FUNCTIONAL } from "@/lib/programs";

/*
 * 진료 분야 머리글 — 2026-12-04 11-30 요청서 5-0 (TABLE 22). 진한 띠 가운데 정렬 + 여섯 분야 카드(이름 + 한 줄, 사진 없음).
 * 카드 한 줄은 각 쪽 한 줄 설명(content/care/<slug>.json 의 lead)의 첫 문장.
 */

export const metadata: Metadata = {
  title: "진료 분야",
  description: "기능의학으로 접근하는 맞춤 예방 진료 — " + FUNCTIONAL.map((p) => p.name).join(", "),
  alternates: { canonical: "/functional" },
};

export default function FunctionalPage() {
  return (
    <>
      <BandHead eyebrow="진료 분야" lines={["기능의학으로 접근하는", "맞춤 예방 진료"]} accent={1} />

      <section aria-label="진료 분야 여섯" className="wrap py-section">
        <ul className="mx-auto grid max-w-[1200px] gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FUNCTIONAL.map((p) => (
            <li key={p.slug}>
              <Link
                href={p.href}
                className="group flex h-full min-h-[200px] flex-col gap-3 rounded-card bg-paper p-6 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink md:p-7"
              >
                <h2 className="text-[22px] font-bold leading-[1.4] text-primary md:text-[24px] group-hover:text-accent">{p.name}</h2>
                <p className="flex-1 text-body-16 text-secondary">{getCare(p.slug)?.lead[0]}</p>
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
