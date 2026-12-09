import Reveals from "@/components/Reveals";
import WrapFix from "@/components/WrapFix";

/**
 * 쪽 전환 효과 — 경로가 바뀔 때마다 다시 마운트되어 `page-enter` 애니메이션이 다시 돈다.
 * 효과 자체는 `app/globals.css` 의 "쪽 전환" 절 참고 (2026-11-06, suhderma.com 의 느낌을 참고해 넣음).
 * 구간 글 떠오름(`.reveal`, 2026-12-07)도 경로마다 다시 훑는다 — `components/Reveals.tsx`.
 * 줄바꿈 다듬기(마지막 줄 한 단어, 2026-12-09)도 경로마다 — `components/WrapFix.tsx`.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <Reveals className="page-enter">
      <WrapFix />
      {children}
    </Reveals>
  );
}
