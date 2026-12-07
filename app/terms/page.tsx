import type { Metadata } from "next";
import { CLINIC } from "@/lib/clinic";
import { TERMS, TERMS_UPDATED } from "@/lib/terms";

export const metadata: Metadata = {
  title: "이용약관",
  description: `${CLINIC.name} 홈페이지 이용약관.`,
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <article className="wrap py-section">
      <div className="flex max-w-[760px] flex-col gap-6">
        <p className="eyebrow">이용약관</p>
        <h1 className="text-h1 text-primary">이용약관</h1>
        <p className="text-body-16 text-secondary">
          {CLINIC.legalName}이 운영하는 홈페이지를 이용하실 때 적용되는 약관입니다. 홈페이지는 진료 정보를 읽게 하고,
          카카오톡과 전화로 상담을 잇는 일을 합니다.
        </p>
        <p className="text-caption text-tertiary">시행일 {TERMS_UPDATED}</p>
      </div>
      <div className="mt-block flex max-w-[760px] flex-col gap-12">
        {TERMS.map((s, i) => (
          <section key={s.heading} className="rule flex flex-col gap-4 pt-7">
            <h3 className="flex items-baseline gap-3.5 text-h3 text-primary">
              <span className="text-small text-tertiary">{String(i + 1).padStart(2, "0")}</span>
              {s.heading}
            </h3>
            <div className="flex flex-col gap-2 text-body-16 text-secondary">
              {s.lines.map((l) => (
                <p key={l}>{l}</p>
              ))}
            </div>
          </section>
        ))}
      </div>
    </article>
  );
}
