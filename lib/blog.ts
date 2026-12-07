import "server-only";
import { cacheLife } from "next/cache";
import { parseBlogRss, pickColumns, type BlogPost } from "./blog-parse";

/**
 * 웰케어 블로그 — 네이버 블로그(wellcareclinic) RSS 의 최근 글. 하루 한 번 새로 읽고, 못 읽으면 빈 목록(→ 홈은 그 구간을 그리지 않는다).
 * 2026-11-29 소식 띠 → 2026-12-06 대표 "블로그 바로가기 파트에 칼럼이라 해서 블로그 글 3개 정도" → 홈 '칼럼'(getColumns).
 * 파싱은 lib/blog-parse.ts(시험 대상).
 */
export const BLOG_RSS = "https://rss.blog.naver.com/wellcareclinic.xml";
export type { BlogPost };

/** 칼럼에서 빼는 분류 — 클래스 · 행사 안내와 병원 공지(정보 글이 아님) */
export const COLUMN_EXCLUDE = ["웰케어 라이프", "웰케어 소식"];

async function readRss(): Promise<string | null> {
  "use cache";
  cacheLife("days");
  try {
    const res = await fetch(BLOG_RSS);
    return res.ok ? await res.text() : null;
  } catch {
    return null;
  }
}

export async function getBlogPosts(limit = 4): Promise<BlogPost[]> {
  const xml = await readRss();
  return xml ? parseBlogRss(xml, limit) : [];
}

/** 홈 칼럼 — 정보 글 중 사진 있는 글 먼저 최신 limit 개(pickColumns). 정보 글이 모자라면 빼 둔 분류의 최신 글로 채운다 */
export async function getColumns(limit = 3): Promise<BlogPost[]> {
  const xml = await readRss();
  if (!xml) return [];
  const picked = pickColumns(parseBlogRss(xml, 50, COLUMN_EXCLUDE), limit);
  if (picked.length >= limit) return picked;
  const rest = parseBlogRss(xml, 50).filter((p) => !picked.some((q) => q.href === p.href));
  return [...picked, ...pickColumns(rest, limit - picked.length)];
}