import type { Metadata } from "next";
import Consult from "@/components/Consult";
import VisitView from "@/components/VisitView";
import { CLINIC } from "@/lib/clinic";

export const metadata: Metadata = {
  title: "진료시간 및 오시는 길",
  description: `${CLINIC.name}은 선정릉역 4번 출구에서 선릉역 방향 도보 1분 거리에 있습니다. ${CLINIC.address.full}. 평일 08:30~17:30, 토요일 08:30~14:00.`,
  alternates: { canonical: "/about/visit" },
};

export default function VisitPage() {
  return (
    <>
      <VisitView />
      <Consult />
    </>
  );
}
