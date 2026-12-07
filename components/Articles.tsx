import Link from "next/link";
import type { Article } from "@/lib/articles";
import { TV, watchUrl } from "@/lib/videos";
import { LineBlock, ReserveButtons } from "./blocks";
import { Arrow, ExternalIcon } from "./ui";

/*
 * 소식 · 칼럼 부품 — 글 카드와 글 본문 (2026-12-04 요청서 2-6). 디자인보드에 견본이 있다.
 * 글 끝에는 [첫 진료 안내 보기] [카카오톡 상담] 과 원장님 유튜브(영상이 있으면 그 영상, 없으면 채널).
 */

export function ArticleCard({ article, href = `/news/${article.slug}` }: { article: Article; href?: string }) {
  return (
    <Link
      href={href}
      className="group flex h-full flex-col gap-3 rounded-card border border-line bg-white p-6 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink motion-safe:transition-transform motion-safe:duration-300 md:p-7"
    >
      <span className="flex items-center gap-2 text-caption text-secondary">
        <span className="rounded-pill bg-tint px-2.5 py-0.5 font-semibold text-accent">{article.category}</span>
        <time dateTime={article.date}>{article.date}</time>
      </span>
      <h2 className="text-h3 text-primary group-hover:text-accent">{article.title}</h2>
      <p className="flex-1 text-body text-secondary">{article.summary}</p>
      <span className="inline-flex items-center gap-2 text-small font-semibold text-accent">
        글 읽기
        <Arrow />
      </span>
    </Link>
  );
}

function youtubeHref(v?: string): string {
  if (!v?.trim()) return TV.channelUrl;
  return /^https?:/.test(v) ? v : watchUrl(v);
}

export function ArticleBody({ article, headingAs = "h1" }: { article: Article; headingAs?: "h1" | "h2" }) {
  const Heading = headingAs;
  return (
    <article className="mx-auto flex w-full max-w-[760px] flex-col gap-8 px-5 pb-section md:px-0">
      <header className="flex flex-col gap-4">
        <span className="flex items-center gap-2 text-caption text-secondary">
          <span className="rounded-pill bg-tint px-2.5 py-0.5 font-semibold text-accent">{article.category}</span>
          <time dateTime={article.date}>{article.date}</time>
        </span>
        <Heading className="text-h1 text-primary">{article.title}</Heading>
        {article.summary && <p className="text-large text-secondary">{article.summary}</p>}
      </header>
      <div className="flex flex-col gap-6 text-body-16 text-primary md:leading-[1.8]">
        {article.body.map((p, i) => (
          <LineBlock key={i} lines={p.split("\n")} />
        ))}
      </div>
      <footer className="flex flex-col items-start gap-6 border-t border-line pt-8">
        <a href={youtubeHref(article.youtube)} target="_blank" rel="noopener noreferrer" className="link-line text-small">
          {article.youtube?.trim() ? "원장님 영상으로 보기" : "원장님 유튜브 채널"}
          <ExternalIcon />
        </a>
        <ReserveButtons firstVisit phone={false} />
      </footer>
    </article>
  );
}
