import type { Metadata } from "next";
import { CLINIC } from "@/lib/clinic";
import { NON_COVERED, NON_COVERED_BASE, priceLabel } from "@/lib/non-covered";

export const metadata: Metadata = {
  title: "비급여 진료비용 고지",
  description: `${CLINIC.legalName}의 비급여 진료비용 고지. 기준 ${NON_COVERED_BASE}.`,
  alternates: { canonical: "/non-covered" },
};

export default function NonCoveredPage() {
  const total = NON_COVERED.reduce((n, g) => n + g.items.length, 0);
  return (
    <article className="wrap py-section">
      <div className="flex max-w-[760px] flex-col gap-6">
        <p className="eyebrow">비급여 안내</p>
        <h1 className="text-h1 text-primary">비급여 진료비용 고지</h1>
        <p className="text-body-16 text-secondary">
          의료법 제45조에 따라 {CLINIC.legalName}의 비급여 진료비용을 알려드립니다. 비용은 항목과 횟수에 따라 달라질 수
          있으며, 자세한 내용은 내원하셔서 확인하실 수 있습니다.
        </p>
        <p className="text-caption text-tertiary">
          기준 {NON_COVERED_BASE} · {NON_COVERED.length}개 분류 {total}개 항목 · 단위 원
        </p>
      </div>
      <div className="mt-block flex flex-col gap-12">
        {NON_COVERED.map((g) => (
          <section key={g.category} className="flex flex-col gap-5">
            <h3 className="flex items-center gap-2.5 text-h3">
              <span className="text-primary">{g.category}</span>
              <span className="text-tertiary">{g.items.length}</span>
            </h3>
            <table className="w-full border-collapse border-t border-line-strong text-small">
              <thead>
                <tr className="border-b border-line text-left">
                  <th scope="col" className="py-3.5 pr-4 font-normal text-secondary">
                    항목
                  </th>
                  <th scope="col" className="py-3.5 text-right font-normal text-secondary">
                    비용
                  </th>
                </tr>
              </thead>
              <tbody>
                {g.items.map((it) => (
                  <tr key={it.name} className="border-b border-line">
                    <td className="py-3.5 pr-4 text-primary">{it.name}</td>
                    <td className="py-3.5 text-right whitespace-nowrap text-primary">{priceLabel(it)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        ))}
      </div>
    </article>
  );
}
