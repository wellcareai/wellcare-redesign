import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleCard } from "@/components/Articles";
import PageHead from "@/components/PageHead";
import { ARTICLES, ARTICLE_CATEGORIES, type ArticleCategory } from "@/lib/articles";

/*
 * 소식 · 칼럼 목록 — 2026-12-04 요청서 2-6 (구조만). 글이 하나도 없으면 404.
 * 카테고리 탭은 라디오 + group-has 로 자바스크립트 없이 거른다(글은 모두 DOM 에 있다).
 */

export const metadata: Metadata = {
  title: "소식 · 칼럼",
  description: "웰케어클리닉 소식 · 칼럼 — 증상 · 검사 · 용어 · 생활",
  alternates: { canonical: "/news" },
};

/** Tailwind 가 읽을 수 있게 클래스 문자열을 통째로 적는다 */
const TAB_ID: Record<ArticleCategory, string> = { 증상: "news-symptom", 검사: "news-test", 용어: "news-term", 생활: "news-life" };
const SHOW: Record<ArticleCategory, string> = {
  증상: "group-has-[#news-symptom:checked]/news:block",
  검사: "group-has-[#news-test:checked]/news:block",
  용어: "group-has-[#news-term:checked]/news:block",
  생활: "group-has-[#news-life:checked]/news:block",
};

export default function NewsPage() {
  if (ARTICLES.length === 0) notFound();
  const tabs = [{ id: "news-all", label: "전체" }, ...ARTICLE_CATEGORIES.map((c) => ({ id: TAB_ID[c], label: c }))];

  return (
    <>
      <PageHead crumbs={[{ label: "소식 · 칼럼" }]} title="소식 · 칼럼" />
      <section className="group/news wrap flex flex-col gap-8 pb-section">
        <div role="radiogroup" aria-label="분류" className="flex flex-wrap gap-2">
          {tabs.map((t, i) => (
            <label
              key={t.id}
              className="flex min-h-11 cursor-pointer items-center rounded-pill border border-line bg-white px-5 text-body font-semibold text-secondary transition-colors hover:border-brand has-[:checked]:border-brand has-[:checked]:bg-brand has-[:checked]:text-ondark has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ink"
            >
              <input type="radio" name="news-category" id={t.id} defaultChecked={i === 0} className="sr-only" />
              {t.label}
            </label>
          ))}
        </div>
        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {ARTICLES.map((a) => (
            <li key={a.slug} className={`hidden group-has-[#news-all:checked]/news:block ${SHOW[a.category] ?? ""}`}>
              <ArticleCard article={a} />
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
