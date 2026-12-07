import type { Metadata } from "next";
import ContentHub from "@/components/ContentHub";
import { VIDEOS } from "@/lib/videos";

/* 피그마 "리디자인 · 콘텐츠 허브" 314:5342 — 웰케어TV 가 먼저 선다 */

export const metadata: Metadata = {
  title: "웰케어TV",
  description: `웰케어클리닉의 다양한 활동과 의료 정보를 유튜브 동영상 ${VIDEOS.length}편으로 만나보실 수 있습니다. 저서와 학술 활동도 함께 소개합니다.`,
  alternates: { canonical: "/about/tv" },
};

export default function TvPage() {
  return <ContentHub />;
}
