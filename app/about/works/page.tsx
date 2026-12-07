import type { Metadata } from "next";
import ContentHub from "@/components/ContentHub";
import { BOOKS } from "@/lib/books";

/* 피그마 "리디자인 · 콘텐츠 허브" 314:5342 — 웰케어TV 와 같은 허브. 저서 절은 #works */

export const metadata: Metadata = {
  title: "저서 & 학술 활동",
  description: `${BOOKS.map((b) => b.title).join(", ")} — 웰케어클리닉 의료진의 저서 ${BOOKS.length}권과 학술 활동, 웰케어TV 영상을 소개합니다.`,
  alternates: { canonical: "/about/works" },
};

export default function WorksPage() {
  return <ContentHub />;
}
