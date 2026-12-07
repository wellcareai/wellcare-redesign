import Image from "next/image";
import Link from "next/link";
import { BOOKS, bookHref, type BookEntry } from "@/lib/books";
import { FEATURED, FEATURED_COVER, TV, VIDEOS, thumb, watchUrl, type Video } from "@/lib/videos";
import { ExternalIcon } from "./ui";

/*
 * 저서 & 학술 활동 · 웰케어TV — 2026-12-04 11-30 요청서 4-1: 웰케어 스토리 메뉴에서 의료진 소개(김경철 대표원장 표 아래)로 옮겼다.
 * 옛 /about/works · /about/tv 쪽(ContentHub)은 의료진 소개로 영구 이동. 책 상세 /about/works/[book] 은 그대로 둔다.
 * 유튜브는 iframe 없이 썸네일과 새 창 링크로만 — 쪽을 가볍게 두고 크롤러가 제목을 읽게 한다.
 * 영상은 처음 여섯 편만 펼쳐 두고 나머지는 '영상 더 보기'로 접는다(접힌 것도 DOM 에 있다).
 */

const SHOW = 6;

export function BookGrid() {
  return (
    <ul className="grid grid-cols-2 gap-5 sm:grid-cols-3 md:grid-cols-4">
      {BOOKS.map((b) => (
        <li key={b.slug}>
          <BookCard book={b} />
        </li>
      ))}
    </ul>
  );
}

export function TvList() {
  const rest = VIDEOS.filter((v) => v.id !== FEATURED.id);
  const head = rest.slice(0, SHOW);
  const more = rest.slice(SHOW);
  return (
    <div className="flex flex-col gap-6">
      <FeaturedVideo video={FEATURED} />
      <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {head.map((v) => (
          <li key={v.id}>
            <VideoCard video={v} />
          </li>
        ))}
      </ul>
      {more.length > 0 && (
        <details className="group">
          <summary className="link-line cursor-pointer list-none text-small [&::-webkit-details-marker]:hidden">
            <span className="group-open:hidden">영상 {more.length}편 더 보기</span>
            <span className="hidden group-open:inline">접기</span>
          </summary>
          <ul className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {more.map((v) => (
              <li key={v.id}>
                <VideoCard video={v} />
              </li>
            ))}
          </ul>
        </details>
      )}
      <a href={TV.channelUrl} target="_blank" rel="noopener noreferrer" className="btn self-start">
        유튜브 채널 바로가기
        <ExternalIcon />
      </a>
    </div>
  );
}

function FeaturedVideo({ video }: { video: Video }) {
  return (
    <a href={watchUrl(video.id)} target="_blank" rel="noopener noreferrer" className="group flex flex-col gap-3" aria-label={`${video.title} — 유튜브에서 보기`}>
      <span className="relative block aspect-video w-full overflow-hidden bg-tint">
        <Image src={FEATURED_COVER} alt="" fill sizes="(min-width: 1024px) 750px, 100vw" className="object-cover" />
        <Image src="/photos/hub/play-44.svg" alt="" width={44} height={44} className="absolute bottom-5 left-5" />
      </span>
      <span className="text-large text-primary group-hover:text-accent">{video.title}</span>
    </a>
  );
}

function VideoCard({ video }: { video: Video }) {
  return (
    <a href={watchUrl(video.id)} target="_blank" rel="noopener noreferrer" className="group flex flex-col gap-2.5" aria-label={`${video.title} — 유튜브에서 보기`}>
      <span className="relative block aspect-video w-full overflow-hidden bg-tint">
        <Image src={thumb(video.id)} alt="" fill sizes="(min-width: 1024px) 240px, (min-width: 640px) 50vw, 100vw" className="object-cover" />
        <Image src="/photos/hub/play-32.svg" alt="" width={32} height={32} className="absolute bottom-2.5 left-2.5" />
      </span>
      <span className="text-small text-secondary group-hover:text-primary">{video.title}</span>
    </a>
  );
}

function BookCard({ book }: { book: BookEntry }) {
  const href = bookHref(book);
  const inner = (
    <>
      <span className="relative block aspect-[165/230] w-full overflow-hidden bg-tint">
        <Image src={book.cover.src} alt={`${book.title} 표지`} fill sizes="(min-width: 768px) 180px, 45vw" className="object-cover" />
      </span>
      <span className={`text-small text-primary ${href ? "group-hover:text-accent" : ""}`}>{book.title}</span>
      <span className="text-label text-secondary">{book.kind}</span>
    </>
  );
  if (!href) return <div className="flex flex-col gap-2">{inner}</div>;
  return (
    <Link href={href} className="group flex flex-col gap-2">
      {inner}
    </Link>
  );
}
