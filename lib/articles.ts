/**
 * 소식 · 칼럼(콘텐츠 허브) — 2026-12-04 요청서 2-6 "나중에 붙일 수 있게 구조만".
 * 값은 `content/data/articles.json`(관리자에서 고침). 지금은 비어 있어 /news 는 404, 메뉴 · 사이트맵에도 없다.
 * 글이 생기면 /news · /news/<slug> 가 열리고 사이트맵에 저절로 들어간다(메뉴에 넣는 것은 따로).
 */

import data from "@/content/data/articles.json";

export const ARTICLE_CATEGORIES = ["증상", "검사", "용어", "생활"] as const;
export type ArticleCategory = (typeof ARTICLE_CATEGORIES)[number];

export type Article = {
  slug: string;
  title: string;
  category: ArticleCategory;
  /** YYYY-MM-DD */
  date: string;
  summary: string;
  /** 문단 */
  body: string[];
  /** 원장님 유튜브 영상 — 영상 id 또는 주소. 비면 채널 링크 */
  youtube?: string;
};

/** 최신 글 먼저 */
export const ARTICLES = ([...(data.articles as unknown as Article[])]).sort((a, b) => b.date.localeCompare(a.date));

export function findArticle(slug: string): Article | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}
