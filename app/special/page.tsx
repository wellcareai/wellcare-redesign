import { permanentRedirect } from "next/navigation";
import { SPECIAL } from "@/lib/programs";

/** 특수 프로그램 목록 쪽은 없다 — 옛 주소로 들어오면 첫 프로그램(HBOT) 상세로 보낸다 */
export default function SpecialPage() {
  permanentRedirect(SPECIAL[0].href);
}
