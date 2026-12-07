import type { Metadata } from "next";
import { CLINIC } from "@/lib/clinic";
import { PRIVACY, PRIVACY_UPDATED } from "@/lib/privacy";

export const metadata: Metadata = {
  title: "개인정보처리방침",
  description: `${CLINIC.legalName}의 개인정보 수집과 이용 목적, 항목, 보유 기간, 문의처.`,
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <article className="wrap py-section">
      <div className="flex max-w-[760px] flex-col gap-6">
        <p className="eyebrow">개인정보처리방침</p>
        <h1 className="text-h1 text-primary">개인정보처리방침</h1>
        <p className="text-body-16 text-secondary">
          {CLINIC.legalName}은 개인정보보호법에 따라 이용자의 개인정보를 보호하고, 이와 관련한 고충을 신속하고 원활하게
          처리하기 위하여 다음과 같이 개인정보처리방침을 둡니다.
        </p>
        <p className="text-caption text-tertiary">시행일 {PRIVACY_UPDATED}</p>
      </div>
      <div className="mt-block flex max-w-[760px] flex-col gap-12">
        {PRIVACY.map((s, i) => (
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
