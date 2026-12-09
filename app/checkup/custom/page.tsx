import type { Metadata } from "next";
import Link from "next/link";
import CheckupFrame from "@/components/checkup/Frame";
import { PriceSlot } from "@/components/blocks";
import { Arrow, KakaoCta } from "@/components/ui";
import { CUSTOM } from "@/lib/checkups";

/* 웰케어 맞춤 검진 — 11-30 요청서 6-3 (TABLE 76). 2026-12-09 검진 틀(왼쪽 메뉴 + 사진 띠 제목)로 옮김 */

export const metadata: Metadata = {
  title: CUSTOM.title,
  description: CUSTOM.lead.join(" "),
  alternates: { canonical: "/checkup/custom" },
};

export default function CustomCheckupPage() {
  return (
    <CheckupFrame slug="custom" title={CUSTOM.title} lead={CUSTOM.lead}>
      <PriceSlot prices={CUSTOM.cost} title="비용" className="mt-10 max-w-[560px] border border-line" />
      <div className="mt-10 flex flex-wrap gap-3">
        <Link href="/consult/first-visit" className="btn btn-lg">
          첫 진료 안내 보기
          <Arrow />
        </Link>
        <KakaoCta>카카오톡 상담</KakaoCta>
      </div>
    </CheckupFrame>
  );
}
