import type { Metadata } from "next";
import ColorPreview from "@/components/ColorPreview";
import FloatingActions from "@/components/FloatingActions";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import JsonLd from "@/components/JsonLd";
import { CLINIC, SITE_URL } from "@/lib/clinic";
import { clinicJsonLd } from "@/lib/schema";
import { SPLASH_INIT_SCRIPT } from "@/lib/splash";
import { COLOR_PREVIEW, DEFAULT_THEME, THEME_INIT_SCRIPT } from "@/lib/theme";
import "./globals.css";

/*
 * 서체 — 피그마 2026-10-26: 본문 Asta Sans(구글 폰트, next/font 목록에 없음), 워드마크 Pretendard(jsDelivr).
 * 둘 다 next/font 가 못 받아서 <link> 로 건다.
 */
// 2026-12-07 헬로웰 톤: 영문 라벨용 Inter 를 같은 요청에 붙인다
const ASTA_SANS = "https://fonts.googleapis.com/css2?family=Asta+Sans:wght@300..800&family=Inter:wght@700&display=swap";
const PRETENDARD = "https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    // 2026-12-04 요청서 TABLE 19: '건강하고 아름다운 삶을 위한 …' 은 홈 소개글 한 곳에만. 제목은 TABLE 10 원문 표현
    default: `${CLINIC.name} | 선정릉역 예방의학 · 기능의학 클리닉`,
    template: `%s | ${CLINIC.name}`,
  },
  description:
    "웰케어클리닉은 다양한 임상 데이터와 생체 데이터를 분석하여 개인에게 맞춤 영양 치료와 항노화 치료를 제공하는 예방의학 클리닉입니다. 서울 강남구 선릉로 571, 5층.",
  openGraph: {
    type: "website",
    locale: "ko_KR",
    siteName: CLINIC.name,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // data-theme 는 head 스크립트가 첫 그림 전에 바꿀 수 있어 hydration 경고를 끈다 (html 요소에만 적용)
    <html lang="ko" className="h-full" data-theme={DEFAULT_THEME} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        {/* 홈 첫 진입 인트로 조건(홈 · 세션 첫 방문 · 움직임 줄이기 아님) — 첫 그림 전에 html 에 표시를 붙인다(lib/splash.ts) */}
        <script dangerouslySetInnerHTML={{ __html: SPLASH_INIT_SCRIPT }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://cdn.jsdelivr.net" crossOrigin="anonymous" />
        <link rel="stylesheet" href={ASTA_SANS} />
        <link rel="stylesheet" href={PRETENDARD} />
      </head>
      <body className="flex min-h-full flex-col">
        <JsonLd data={clinicJsonLd()} />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingActions />
        {COLOR_PREVIEW && <ColorPreview />}
      </body>
    </html>
  );
}
