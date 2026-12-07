import type { Metadata } from "next";
import { BandHead, PriceSlot, ReserveButtons } from "@/components/blocks";
import { CUSTOM } from "@/lib/checkups";

/* 웰케어 맞춤 검진 — 11-30 요청서 6-3 (TABLE 76) + [첫 진료 안내 보기] · [카카오톡 상담] */

export const metadata: Metadata = {
  title: CUSTOM.title,
  description: CUSTOM.lead.join(" "),
  alternates: { canonical: "/checkup/custom" },
};

export default function CustomCheckupPage() {
  return (
    <>
      <BandHead eyebrow="웰케어 검진 프로그램" lines={[CUSTOM.title]} desc={CUSTOM.lead} />
      <section aria-label="상담 · 예약" className="wrap flex flex-col items-center gap-8 py-section">
        <PriceSlot prices={CUSTOM.cost} className="w-full max-w-[560px]" />
        <ReserveButtons firstVisit phone={false} />
      </section>
    </>
  );
}
