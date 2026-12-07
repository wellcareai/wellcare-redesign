import PageHead from "@/components/PageHead";
import VisitMap from "@/components/VisitMap";
import { BusIcon, ExternalIcon, PhoneIcon, SubwayIcon } from "@/components/ui";
import { CLINIC, HOURS } from "@/lib/clinic";
import { DOCTORS, WEEKDAYS, scheduleText, weekOrdinals, type Doctor, type Session } from "@/lib/doctors";
import { BUS, DIRECTIONS_URL, SUBWAY } from "@/lib/visit";

/*
 * 진료시간 및 오시는 길 — 2026-12-04 11-30 요청서 4-2: 지도 + 주소 + 진료시간 + 전화 + 교통을 PC 한 화면 안에(2단).
 * 왼쪽 약도 · 길찾기, 오른쪽 주소 → 진료시간 → 전화 → 지하철 · 버스. 아래 의료진 진료 일정.
 * 주차 안내는 병원에서 받은 문구가 없어 넣지 않았다 (받으면 오른쪽 교통 아래에 더한다).
 */

/** 사이트 컨테이너(2026-12-05 G1) */
const PAD = "wrap";

const DAYS = [...WEEKDAYS, "토"] as const;

/** 한 칸 — 오전·오후 두 막대. on: 진료(brand 채움) / off: 휴진(1px 선) / part: 정해진 주만 진료(틴트 + 점선) */
type Half = "on" | "off" | "part";
type Cell = { am: Half; pm: Half; label: string };

function cellOf(v: Session): Cell {
  if (v === "종일") return { am: "on", pm: "on", label: "종일" };
  if (v === "오전") return { am: "on", pm: "off", label: "오전" };
  if (v === "오후") return { am: "off", pm: "on", label: "오후" };
  if (v === "진료") return { am: "on", pm: "on", label: "진료" };
  return { am: "off", pm: "off", label: "휴진" };
}

function cellsOf(d: Doctor): Cell[] {
  const partial = d.weeks ?? {};
  return [
    ...WEEKDAYS.map((day) => {
      const w = partial[day];
      return w?.length ? { am: "part" as const, pm: "part" as const, label: `${weekOrdinals(w)} 주` } : cellOf(d.week[day]);
    }),
    { am: "part", pm: "part", label: `${weekOrdinals(d.week.sat)} 주` },
  ];
}

const HALF_CLASS: Record<Half, string> = {
  on: "bg-brand",
  off: "border border-line-strong bg-white",
  part: "border border-dashed border-brand bg-tint",
};

function labelClass(c: Cell) {
  if (c.am === "part") return "text-label text-accent";
  if (c.label === "휴진") return "text-label text-secondary";
  return "text-label text-primary";
}

export default function VisitView() {
  return (
    <>
      <PageHead crumbs={[{ label: "병원소개", href: "/about" }, { label: "진료시간 및 오시는 길" }]} title="진료시간 및 오시는 길" />

      {/* 한 화면 2단 — 약도 | 주소 · 진료시간 · 전화 · 교통 */}
      <section id="location" aria-label="오시는 길과 진료시간" className={`${PAD} grid scroll-mt-[calc(var(--header-h)_+_24px)] gap-6 pb-20 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-8`}>
        <div className="flex flex-col gap-4">
          <a
            href={CLINIC.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="네이버 지도에서 웰케어클리닉 위치 보기"
            className="relative block aspect-[4/3] w-full overflow-hidden rounded-media bg-footer lg:aspect-auto lg:min-h-[520px] lg:flex-1"
          >
            <VisitMap className="absolute inset-0 h-full w-full" />
          </a>
          <a href={DIRECTIONS_URL} target="_blank" rel="noopener noreferrer" className="btn btn-brand self-start">
            네이버지도 길찾기
            <ExternalIcon />
          </a>
        </div>

        <div className="flex flex-col gap-6 rounded-card bg-paper p-6 md:p-8">
          <div className="flex flex-col gap-1.5">
            <h2 className="text-caption font-semibold text-accent">주소</h2>
            <p className="text-body-16 text-primary">{CLINIC.address.full}</p>
          </div>

          <div id="hours" className="flex scroll-mt-[calc(var(--header-h)_+_24px)] flex-col gap-2 border-t border-line pt-5">
            <h2 className="text-caption font-semibold text-accent">진료시간</h2>
            <dl className="flex flex-col">
              {HOURS.map((h) => (
                <div key={h.label} className="flex items-center justify-between gap-6 py-1.5">
                  <dt className="text-body-16 text-secondary">{h.label}</dt>
                  <dd className="text-right text-[20px] font-semibold leading-[1.4] tabular-nums text-primary">{h.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="flex flex-col gap-1.5 border-t border-line pt-5">
            <h2 className="text-caption font-semibold text-accent">전화</h2>
            <a href={`tel:${CLINIC.telephoneE164}`} className="inline-flex items-center gap-2 text-h2 text-primary hover:text-accent">
              <PhoneIcon size={24} />
              {CLINIC.telephone}
            </a>
          </div>

          <div className="flex flex-col gap-3 border-t border-line pt-5">
            <h2 className="text-caption font-semibold text-accent">교통</h2>
            <p className="flex items-start gap-3 text-body-16 text-primary">
              <span className="pt-px text-accent">
                <SubwayIcon label={SUBWAY.label} />
              </span>
              {SUBWAY.line}
            </p>
            <div className="flex items-start gap-3 text-body-16 text-primary">
              <span className="pt-px text-accent">
                <BusIcon label={BUS.label} />
              </span>
              <span className="flex flex-col gap-1">
                <span>{BUS.stop}</span>
                <span className="text-body text-secondary">{BUS.routes.map((r) => `${r.kind} ${r.nums}`).join("  ·  ")}</span>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 의료진 진료 일정 */}
      <section aria-labelledby="schedule-title" className={`${PAD} flex flex-col gap-5 pb-[100px]`}>
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <h2 id="schedule-title" className="text-h2 text-primary">
            의료진 진료 일정
          </h2>
          <ul className="flex gap-4" aria-label="범례">
            <li className="flex items-center gap-1.5">
              <span className="h-2 w-[22px] rounded-sm bg-brand" aria-hidden />
              <span className="text-label text-secondary">진료</span>
            </li>
            <li className="flex items-center gap-1.5">
              <span className="h-2 w-[22px] rounded-sm border border-line-strong" aria-hidden />
              <span className="text-label text-secondary">휴진</span>
            </li>
            <li className="flex items-center gap-1.5">
              <span className="h-2 w-[22px] rounded-sm border border-dashed border-brand bg-tint" aria-hidden />
              <span className="text-label text-secondary">정해진 주만 진료</span>
            </li>
          </ul>
        </div>

        <div className="card flex flex-col gap-2.5 p-3">
          {/* 요일 머리 — 데스크톱에서만. 모바일은 칸마다 요일을 적는다 */}
          <div className="hidden h-9 items-center gap-2.5 pl-[212px] pr-3 lg:flex" aria-hidden>
            {DAYS.map((d) => (
              <span key={d} className="flex flex-1 justify-center text-caption text-secondary">
                {d}
              </span>
            ))}
          </div>
          {DOCTORS.map((doc) => (
            <div key={doc.slug} className="flex flex-col gap-4 rounded-[12px] p-3 odd:bg-base lg:flex-row lg:items-center lg:gap-2.5">
              <div className="lg:w-[190px] lg:shrink-0 lg:pl-2">
                <span className="text-large text-primary">
                  {doc.name} {doc.title}
                </span>
              </div>
              <ul className="grid flex-1 grid-cols-3 gap-x-2.5 gap-y-4 sm:grid-cols-6" aria-hidden>
                {cellsOf(doc).map((c, i) => (
                  <li key={DAYS[i]} className="flex flex-col items-center gap-1.5">
                    <span className="text-label text-secondary lg:hidden">{DAYS[i]}</span>
                    <span className="flex h-3 w-full gap-0.5">
                      <span className={`h-3 flex-1 rounded-l-sm ${HALF_CLASS[c.am]}`} />
                      <span className={`h-3 flex-1 rounded-r-sm ${HALF_CLASS[c.pm]}`} />
                    </span>
                    <span className={`text-center ${labelClass(c)}`}>{c.label}</span>
                  </li>
                ))}
              </ul>
              <p className="sr-only">{scheduleText(doc)}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
