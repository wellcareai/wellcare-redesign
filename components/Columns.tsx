import { SectionHead } from "@/components/ui";
import { getColumns, type BlogPost } from "@/lib/blog";
import { BLOG_URL } from "@/lib/visit";

/*
 * 홈 칼럼 — 2026-12-06 대표 "블로그 바로가기 파트에 칼럼이라 해서 블로그 글 3개 정도 볼 수 있게".
 * 네이버 블로그 RSS 의 정보 글 최신 3개(클래스 안내 · 병원 공지 분류는 뺌, lib/blog.ts). 하루 한 번 새로 읽고, 못 읽으면 구간을 그리지 않는다.
 * 카드 = 대표 사진 · 분류 · 제목 · 날짜, 누르면 블로그 글이 새 창으로. PC 세 칸(사진 4:3 위), 768 미만은 한 줄에 하나(사진 왼쪽 96 정사각).
 * 사진은 네이버 썸네일 서버(365×365)를 그대로 — 다른 사이트에서 부를 때 출처를 보내면 막혀(403) referrerPolicy no-referrer. 사진이 없는 글은 같은 자리 옅은 면.
 * 마우스 올림은 제목 색만(들썩임 · 확대 없음, 11-29). 제목은 원문 그대로, 말줄임 없음.
 */
export function ColumnCard({ post }: { post: BlogPost }) {
  return (
    <a
      href={post.href}
      target="_blank"
      rel="noopener noreferrer"
      className="group grid grid-cols-[96px_minmax(0,1fr)] items-start gap-4 rounded-card focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink md:flex md:flex-col md:gap-5"
    >
      <span className="media-flat relative block aspect-square w-full overflow-hidden rounded-media bg-paper md:aspect-[4/3]">
        {post.thumb && (
          // 외부 썸네일 — next/image 최적화를 거치지 않고, 출처를 보내지 않아야 열린다
          // eslint-disable-next-line @next/next/no-img-element
          <img src={post.thumb} alt="" loading="lazy" decoding="async" referrerPolicy="no-referrer" className="absolute inset-0 h-full w-full object-cover" />
        )}
      </span>
      <span className="flex min-w-0 flex-col gap-2">
        {post.category && <span className="text-small font-semibold text-accent">{post.category}</span>}
        <span className="text-h3 text-primary group-hover:text-accent">{post.title}</span>
        <span className="flex items-center gap-1.5 text-small text-secondary">
          <time className="tabular-nums" dateTime={post.date.replace(/\./g, "-")}>
            {post.date}
          </time>
          <span className="sr-only">(새 창에서 블로그 글 열기)</span>
        </span>
      </span>
    </a>
  );
}

export default async function HomeColumns() {
  const posts = await getColumns(3);
  if (posts.length === 0) return null;
  return (
    <section aria-labelledby="home-column" className="wrap flex flex-col gap-8 pb-section lg:gap-12">
      <SectionHead align="center" id="home-column" eyebrow="Column" title="칼럼" link={{ href: BLOG_URL, label: "블로그 더 보기", external: true }} />
      <ul className="grid gap-6 md:grid-cols-3 md:gap-6 lg:gap-8">
        {posts.map((p) => (
          <li key={p.href} className="reveal border-t border-line pt-6 first:border-t-0 first:pt-0 md:border-t-0 md:pt-0">
            <ColumnCard post={p} />
          </li>
        ))}
      </ul>
    </section>
  );
}