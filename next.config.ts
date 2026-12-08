import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  // 2026-12-07 첫 화면 사진만 품질 90(HeroSlides). 나머지는 기본 75
  images: { qualities: [75, 90] },
  agentRules: false,
  partialPrefetching: true,
  // 관리자 사진 올리기(작업 F) — 브라우저가 4MB 이하 JPEG 로 줄여 보낸다. 서버 액션 기본 한도 1MB 를 넘으므로 여유 있게.
  // Vercel 함수 요청 한도는 4.5MB 라 실제 상한은 그쪽이다
  experimental: {
    serverActions: { bodySizeLimit: "6mb" },
  },
  /*
   * 2026-12-04 11-30 요청서 1: 옛 주소 → 새 쪽 영구 이동.
   * 저서 · 웰케어TV 는 의료진 소개 아래로 옮긴다(작업 B). 웰케어 스토리 메뉴는 없어졌다.
   */
  async redirects() {
    return [
      { source: "/functional/brain", destination: "/functional/stress", permanent: true },
      { source: "/functional/tests", destination: "/functional", permanent: true },
      // 검사는 /tests/<slug> 상세만 있다 — 목록 주소는 진료 분야로
      { source: "/tests", destination: "/functional", permanent: true },
      { source: "/story/:path*", destination: "/", permanent: true },
      { source: "/about/tv", destination: "/about/doctors", permanent: true },
      { source: "/about/works", destination: "/about/doctors", permanent: true },
      { source: "/contact", destination: "/consult/first-visit", permanent: true },
      { source: "/special/life", destination: "https://wellcarelife.co.kr/", permanent: true },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
