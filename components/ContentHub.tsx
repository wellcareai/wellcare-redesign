import Image from "next/image";
import Link from "next/link";
import Consult from "./Consult";
import DetailFrame, { Section } from "./DetailFrame";
import { BOOKS, bookHref, type BookEntry } from "@/lib/books";
import { FEATURED, FEATURED_COVER, VIDEOS, thumb, watchUrl, type Video } from "@/lib/videos";

/*
 * 피그마 "리디자인 · 콘텐츠 허브" 314:5342 — 저서 & 학술 활동 · 웰케어TV.
 * /about/tv 와 /about/works 가 같은 허브를 그린다. 좌측 고정 목차 + 숫자 카드,
 * 우측 웰케어TV(대표 영상 + 3열 썸네일) → 저서(4열 표지). 유튜브는 iframe 없이
 * 썸네일과 새 창 링크로만 — 쪽을 가볍게 두고 크롤러가 제목을 읽게 한다.
 */

const TOC = [
  { id: "tv", label: "웰케어TV", count: VIDEOS.length },
  { id: "works", label: "저서 & 학술 활동", count: BOOKS.length },
];

export default function ContentHub() {
  const rest = VIDEOS.filter((v) => v.id !== FEATURED.id);
  return (
    <>
      <div className="pb-[140px] pt-[30px]">
        {/* 머리말 314:5361 */}
        <header className="wrap flex flex-col gap-5">
          <h1 className="text-h1 text-primary">저서 &amp; 학술 활동 · 웰케어TV</h1>
          <p className="text-h3 text-secondary">
            웰케어클리닉의 다양한 활동과 의료 정보를 유튜브 동영상으로 만나보실 수 있습니다.
          </p>
        </header>

        {/* 목록 314:5364 */}
        <DetailFrame toc={TOC} aside={<StatBox />} className="pt-[60px]">
          <Section id="tv" title="웰케어TV" count={VIDEOS.length}>
            <FeaturedVideo video={FEATURED} />
            <ul className="grid grid-cols-1 gap-x-[30px] gap-y-[30px] sm:grid-cols-2 lg:grid-cols-3">
              {rest.map((v) => (
                <li key={v.id}>
                  <VideoCard video={v} />
                </li>
              ))}
            </ul>
          </Section>

          <Section id="works" title="저서 & 학술 활동" count={BOOKS.length}>
            <ul className="grid grid-cols-2 gap-x-[30px] gap-y-[30px] md:grid-cols-4">
              {BOOKS.map((b) => (
                <li key={b.slug}>
                  <BookCard book={b} />
                </li>
              ))}
            </ul>
          </Section>
        </DetailFrame>
      </div>
      <Consult />
    </>
  );
}

/** 숫자 카드 314:5374 — 1px 선 안에 두 칸 */
function StatBox() {
  return (
    <dl className="card flex w-full max-w-[300px] p-2.5">
      <Stat n={VIDEOS.length} unit="편" label="웰케어TV 영상" />
      <Stat n={BOOKS.length} unit="권" label="저서 & 학술 활동" />
    </dl>
  );
}

function Stat({ n, unit, label }: { n: number; unit: string; label: string }) {
  return (
    <div className="flex min-w-0 flex-1 flex-col gap-0.5 p-4">
      <dd className="flex items-baseline gap-[5px]">
        <span className="text-h2 text-primary">{n}</span>
        <span className="text-caption text-secondary">{unit}</span>
      </dd>
      <dt className="text-label text-secondary">{label}</dt>
    </div>
  );
}

/** 대표 영상 314:5389 — 큰 썸네일 + 재생 버튼 44 + 제목 */
function FeaturedVideo({ video }: { video: Video }) {
  return (
    <a
      href={watchUrl(video.id)}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex flex-col gap-3.5"
      aria-label={`${video.title} — 유튜브에서 보기`}
    >
      <span className="relative block aspect-video w-full overflow-hidden bg-tint">
        <Image
          src={FEATURED_COVER}
          alt=""
          fill
          sizes="(min-width: 1024px) 860px, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
          priority
        />
        <Image src="/photos/hub/play-44.svg" alt="" width={44} height={44} className="absolute bottom-5 left-5" />
      </span>
      <span className="text-large text-primary">{video.title}</span>
    </a>
  );
}

/** 영상 카드 314:5395 — 230×130 썸네일 + 재생 버튼 32 + 제목 */
function VideoCard({ video }: { video: Video }) {
  return (
    <a
      href={watchUrl(video.id)}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex flex-col gap-2.5"
      aria-label={`${video.title} — 유튜브에서 보기`}
    >
      <span className="relative block aspect-video w-full overflow-hidden bg-tint">
        <Image
          src={thumb(video.id)}
          alt=""
          fill
          sizes="(min-width: 1024px) 280px, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <Image src="/photos/hub/play-32.svg" alt="" width={32} height={32} className="absolute bottom-2.5 left-2.5" />
      </span>
      <span className="text-caption text-secondary group-hover:text-primary">{video.title}</span>
    </a>
  );
}

/** 책 카드 314:5430 — 165×230 표지 + 제목 + 구분 */
function BookCard({ book }: { book: BookEntry }) {
  const href = bookHref(book);
  const inner = (
    <>
      <span className="relative block aspect-[165/230] w-full overflow-hidden bg-tint">
        <Image
          src={book.cover.src}
          alt={`${book.title} 표지`}
          fill
          sizes="(min-width: 1024px) 200px, (min-width: 768px) 25vw, 50vw"
          className="object-cover"
        />
      </span>
      <span className={`text-caption text-primary ${href ? "group-hover:text-accent" : ""}`}>{book.title}</span>
      <span className="text-label text-tertiary">{book.kind}</span>
    </>
  );
  if (!href) {
    return <div className="flex flex-col gap-2.5">{inner}</div>;
  }
  return (
    <Link href={href} className="group flex flex-col gap-2.5">
      {inner}
    </Link>
  );
}
