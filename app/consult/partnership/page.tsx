import type { Metadata } from "next";
import PageHead from "@/components/PageHead";
import PartnershipForm from "@/components/PartnershipForm";

/*
 * 제휴 안내 — 2026-12-04 11-30 요청서 8-2. 제휴 내용 원고는 병원이 보내기로 해 본문은 한 줄만 둔다.
 * 문의 양식(회사 · 기관명 · 담당자 · 연락처 · 이메일 · 문의 내용 + 개인정보 동의)은 lib/partnership.ts 서버 액션으로 접수한다.
 */

export const metadata: Metadata = {
  title: "기업 · 기관 제휴 안내",
  description: "웰케어클리닉 기업 · 기관 제휴 문의. 문의를 남겨 주시면 담당자가 연락드립니다.",
  alternates: { canonical: "/consult/partnership" },
};

export default function PartnershipPage() {
  return (
    <>
      <PageHead crumbs={[{ label: "제휴 안내" }]} title="기업 · 기관 제휴 안내" desc="기업 · 기관 제휴를 문의해 주시면 담당자가 연락드립니다." />
      <section aria-label="제휴 문의" className="wrap pb-section">
        <div className="max-w-[860px] rounded-card border border-line p-6 md:p-10">
          <PartnershipForm />
        </div>
      </section>
    </>
  );
}
