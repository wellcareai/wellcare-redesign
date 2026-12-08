import type { MetadataRoute } from "next";
import { ARTICLES } from "@/lib/articles";
import { TEST_ITEMS } from "@/lib/care";
import { SITE_URL } from "@/lib/clinic";
import { ALL_PROGRAMS } from "@/lib/programs";

/*
 * 2026-12-04 11-30 요청서 메뉴 구조. 옛 주소(/about/tv, /about/works, /story/*, /contact, /functional/tests, /functional/brain, /tests)는
 * 리다이렉트라 넣지 않는다. 소식 · 칼럼(/news)은 글이 있을 때만 들어간다.
 */
const STATIC = [
  "/",
  "/about",
  "/about/doctors",
  "/about/visit",
  "/functional",
  "/checkup",
  "/checkup/adult",
  "/checkup/kids",
  "/checkup/custom",
  "/consult/first-visit",
  "/consult/partnership",
  "/non-covered",
  "/terms",
  "/privacy",
  // 외국어 안내 한 쪽씩(2026-12-08)
  "/en",
  "/zh",
  "/ja",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const news = ARTICLES.length ? ["/news", ...ARTICLES.map((a) => `/news/${a.slug}`)] : [];
  return [
    ...STATIC.map((p) => ({ url: `${SITE_URL}${p}`, lastModified: now, priority: p === "/" ? 1 : 0.7 })),
    ...ALL_PROGRAMS.map((p) => ({ url: `${SITE_URL}${p.href}`, lastModified: now, priority: 0.8 })),
    ...TEST_ITEMS.map((t) => ({ url: `${SITE_URL}/tests/${t.slug}`, lastModified: now, priority: 0.6 })),
    ...news.map((p) => ({ url: `${SITE_URL}${p}`, lastModified: now, priority: 0.6 })),
  ];
}
