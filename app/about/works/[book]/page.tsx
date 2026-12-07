import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Consult from "@/components/Consult";
import { LinkLine } from "@/components/ui";
import { BOOK_SLUGS, BOOKS, getBook } from "@/lib/books";

/*
 * 저서 한 권 — 표지 + 병원 게시판 소개글. 콘텐츠 허브(314:5342)의 표지 격자에서 들어온다.
 * 소개글은 병원이 쓴 것이라 문장을 고치지 않고 문단만 나눈다.
 */

type Params = { book: string };

export function generateStaticParams(): Params[] {
  return BOOK_SLUGS.map((book) => ({ book }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { book: slug } = await params;
  const book = getBook(slug);
  if (!book || book.body.length === 0) return {};
  return {
    title: book.title,
    description: book.note || book.body[0].slice(0, 120),
    alternates: { canonical: `/about/works/${book.slug}` },
  };
}

export default async function BookPage({ params }: { params: Promise<Params> }) {
  const { book: slug } = await params;
  const book = getBook(slug);
  if (!book || book.body.length === 0) notFound();

  const others = BOOKS.filter((b) => b.slug !== book.slug && b.body.length > 0);

  return (
    <>
      <article className="wrap pb-[140px] pt-[30px]">
        <header className="flex flex-col gap-5">
          <p className="eyebrow">{book.kind}</p>
          <h1 className="text-h1 text-primary">{book.title}</h1>
          {book.note && <p className="text-h3 text-secondary">{book.note}</p>}
        </header>

        <div className="grid gap-16 pt-[60px] lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-24">
          <div className="lg:sticky lg:top-[calc(var(--header-h)_+_40px)] lg:self-start">
            <div className="relative aspect-[165/230] w-full max-w-[300px] overflow-hidden bg-tint">
              <Image
                src={book.cover.src}
                alt={`${book.title} 표지`}
                fill
                sizes="(min-width: 1024px) 300px, 60vw"
                className="object-cover"
                priority
              />
            </div>
          </div>
          <div className="flex min-w-0 flex-col gap-10">
            <div className="flex flex-col gap-6 text-body-16 text-secondary">
              {book.body.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
            <div className="rule pt-6">
              <LinkLine href="/about/doctors#works">저서 &amp; 학술 활동 목록</LinkLine>
            </div>
          </div>
        </div>

        {/* 다른 권 */}
        <section className="flex flex-col gap-10 pt-[120px]" aria-label="다른 저서">
          <div className="flex items-baseline gap-3 border-b border-line pb-5">
            <h2 className="text-h2 text-primary">다른 저서</h2>
            <span className="text-lead text-accent">{others.length}</span>
          </div>
          <ul className="grid grid-cols-2 gap-[30px] md:grid-cols-4 lg:grid-cols-8">
            {others.map((b) => (
              <li key={b.slug}>
                <Link href={`/about/works/${b.slug}`} className="group flex flex-col gap-2.5">
                  <span className="relative block aspect-[165/230] w-full overflow-hidden bg-tint">
                    <Image
                      src={b.cover.src}
                      alt={`${b.title} 표지`}
                      fill
                      sizes="(min-width: 1024px) 160px, (min-width: 768px) 25vw, 50vw"
                      className="object-cover"
                    />
                  </span>
                  <span className="text-caption text-primary group-hover:text-accent">{b.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </article>
      <Consult />
    </>
  );
}
