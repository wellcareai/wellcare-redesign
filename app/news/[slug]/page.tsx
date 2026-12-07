import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleBody } from "@/components/Articles";
import { ARTICLES, findArticle } from "@/lib/articles";

/* 소식 · 칼럼 글 — 2026-12-04 요청서 2-6. 글 끝에 [첫 진료 안내 보기] [카카오톡 상담] 과 원장님 유튜브 */

/** 본문이 서버 HTML 로 통째로 나와야 한다 (네이버 크롤러) */
export const instant = false;

type Props = { params: Promise<{ slug: string }> };

/** 글이 없을 때도 빈 목록을 돌려주지 않는다(cacheComponents 에서 빈 목록이 막힐 수 있어 안전하게) — 자리 하나는 404 로 끝난다 */
export function generateStaticParams() {
  return ARTICLES.length ? ARTICLES.map((a) => ({ slug: a.slug })) : [{ slug: "_" }];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const a = findArticle(slug);
  if (!a) return {};
  return { title: a.title, description: a.summary, alternates: { canonical: `/news/${a.slug}` } };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = findArticle(slug);
  if (!article) notFound();
  return (
    <div className="pt-14 lg:pt-20">
      <ArticleBody article={article} />
    </div>
  );
}
