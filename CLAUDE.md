# wellcare-site

웰케어클리닉 홈페이지. Next.js 16 App Router(cacheComponents), Tailwind v4, Vercel 배포.

**이 파일은 항상 유지한다.** 저장소를 비우거나 재구성해도 지우지 않고 새 상태에 맞춰 갱신한다 (2026-10-25 사용자 지시).

## 2026-12-09 시안 사이트 모양으로 — 홈 · 검진 상세 (사용자 "https://adorable-monstera-c97d84.netlify.app/ 홈화면과 검진 상세 디자인을 다 이 페이지로", 홈 구성 · 검진 쪽에 관해서는 아래 모든 절보다 이 절이 앞선다)

- **홈(`app/page.tsx`)** — 첫 화면(병원 실사 한 장 위 제목 · 한 줄 · 흰 알약 버튼, 왼쪽 아래) → 소개 띠(bg-sand 가운데: 제목 · 소개 문단 · 강조 두 줄 · 대표원장 인용 흰 카드) → 탭 타일(진료 분야 6 · 검진 프로그램 4 · 치료 프로그램 4 · 웰케어 라이프 4, 라디오 + group-has 라 JS 없음 · 네 묶음 모두 서버 HTML) → 웰케어TV 셋(held 아닌 최신 셋, 유튜브 제목 그대로) → 웰케어 소식 카드(clinic.json notices) → 오시는 길 | 진료시간(굵은 선 아래 줄 목록 두 칸) → 예약 안내 띠(`components/ReserveBand.tsx`, bg-panel). 12-06 헬로웰 구성(사진만 큰 첫 화면 · 넘김 · 반반 타일 · 첫 진료 단계 · 의료진 · 칼럼 · 약도)은 홈에서 뺐다 — 부품 파일(HeroSlides · ShortcutTiles · StepRow · Columns · IntroReveal)은 남아 있고 쓰는 곳이 없다
- **검진 상세** — 틀 `components/checkup/Frame.tsx`(`CheckupFrame` · `CheckupSection`): PC 왼쪽 세로 메뉴(굵은 선 아래 쪽 목록, 머리말 아래 붙음) | 오른쪽 사진 띠 제목 → 소개 줄 → 구간, 1024 미만은 위 알약 줄. 맨 아래 예약 안내 띠. 세 쪽(`/checkup/adult` · `kids` · `custom`)이 이 틀. 진한 머리 띠(BandHead)는 `/checkup` 목록 · `/functional` 에만 남았다
- **성인 검진 내용이 바뀌었다** — '웰케어 성인 검진'(스탠다드~프리미엄 네 단계) → **'웰케어 검진' = 기본 검진 4(번호 칸) + 추가 검진 패키지 7(선 카드)**. 시안 사이트 문구 그대로이고 **병원 확인 대기**. checkups.json `adult` 모양: `lead[]`, `basic{title,desc,steps[{name,desc}]}`, `plus{title,desc,packages[{name,when,tests[]}]}`, `costNote`, `cost[]`. 예전 네 단계는 git 기록(커밋 ce3024f 이전)에. `TierCard` 는 이제 쓰는 곳 없음. 외국어 안내(lib/intl-content.ts)의 'Adult Checkup' 이름은 안 바꿨다
- **안 가져온 것** — 시안의 타일 · 머리 그림(출처 확인 못 함 — 병원 실사 · 기존 스톡으로 대신: photos.json `home.tile.care.<slug>` · `home.tile.checkup.*` · `home.tile.life.*` · `checkup.<slug>`, 관리자 사진 바꾸기. 비면 진한 면), 청록 포인트 색(같은 날 병원 회의의 초록 유지), 시안의 '검사 프로그램'(/tests) 쪽(없음 — 메뉴 셋째는 맞춤 검진 그대로, 버튼은 첫 진료 안내로), 머리말 · 바닥글(지금 것 그대로), 홈 제목 · 소개 문단의 '~합니다'(회의의 명사형 초안 유지). 소개 제목 '질병보다 먼저, 건강의 근본을 봅니다' · 탭 타일 한 줄 · 웰케어 라이프 네 칸은 시안 문구
- **사진 위 글 막 `.photo-veil`**(globals.css 맨 아래, 아래로 짙어지는 그라데이션) — 홈 첫 화면 · 탭 타일 · 검진 머리 사진에만. "사진 위 글 · 그라데이션 금지"(12-06)의 예외(사용자가 이 모양을 골랐다)

## 2026-12-09 병원 회의 반영 — 초록 통일 · 명사형 문구 · 진료 분야 상세 사진/영상 (아래 절들의 색 시안 · 진료 분야 "사진 없음" 설명보다 이 절이 앞선다)

- **포인트 색 = 웰케어 초록 하나** — 색 시안 셋(navy · warmgray · mint), `data-theme`, `?color=`, `ColorPreview`, `lib/theme.ts` 를 전부 없앴다. 값은 globals.css `@theme` 한 곳: 로고 초록(#38AB9E) 색상에 맞춰 accent #0F6E62(글자 링크 · 선택 표시) · brand #198275(버튼, 조금 밝은 초록 · 흰 글자 4.7) · panel #155A51(큰 면, 흰 글자) · tint #E6F4F1. 로고 색 그대로는 흰 글자 대비 2.8 이라 글자 · 버튼에 쓰지 않는다. 정확한 색값은 병원이 본 시안과 다를 수 있어 **확인 대기**
- **문구 명사형(초안, 병원 확인 전)** — "~합니다" 어미를 명사형으로: 홈 소개 제목 '아프기 전에, 내 몸을 먼저 살피는 곳' + 소개 문단(무엇을 하는 곳인지 먼저: 위치 · 대상 · 하는 일 순), 진료 분야 여섯 쪽 lead(content/care, programs.json summary 도 같이), 첫 진료 5단계(lib/first-visit.ts). 상세 본문(알아보기 · 접근 · FAQ) · 진료 철학 · 외국어 번역은 그대로. "의사가 뚝뚝 떨어진다"는 어느 부분인지 병원에 다시 묻기로 함
- **진료 분야 상세** — 맨 위 화면 폭 대표 사진(photos.json `care.<slug>`, 관리자 사진 바꾸기 '진료 분야' 묶음, 비면 안 그림). 지금 만성피로만 숲길 사진(`photos/stock/rest-forest.jpg`, Wikimedia Commons 의 Unsplash 원본 · CC0, 출처 credits.json), 나머지 다섯은 비어 있다(사용자 "자연 사진은 하나만"). AI 생성 · 핀터레스트 사진은 여전히 쓰지 않는다. 원고에 `youtube`(주소 또는 id) 칸 — 값이 있으면 진단과 치료 안 '원장님 영상'으로 임베드(youtube-nocookie). 관련 특수 프로그램(`related`)은 관리 쪽에서 체크박스로 고른다
- **줄바꿈 다듬기** — `components/WrapFix.tsx`(클라이언트, `app/template.tsx` 가 경로마다 붙임): 글 덩어리(p · li · dd · summary · h3 · h4 등)의 마지막 줄이 첫 줄 폭의 22%(최대 90px)보다 짧으면 `data-wrap="balance"` 를 걸어 줄 길이를 고르게 한다(globals.css). CSS `text-wrap: pretty` 만으로는 두세 줄짜리 글의 한 단어 떨어짐을 못 잡았다(크롬 실측). 글자는 안 바뀌고, 자바스크립트가 없으면 예전처럼 보인다. /admin 은 제외. 병원소개 진료 철학 제목은 셋째 줄 '의사' 한 단어를 둘째 줄에 이었다(회의의 "의사가 뚝뚝 떨어진다"가 이 자리로 보임 — 병원 확인)
- **관리 쪽 입력 그대로** — 목록 항목(증상 등)은 여러 줄 칸으로 적고, 증상 체크 목록(`Checklist`)은 띄어쓰기 · 줄바꿈을 그대로 보인다(whitespace-pre-wrap)

## 2026-12-07 헬로웰 톤 · 구간 글 떠오름 · 첫 화면 사진 (가지 design/hellowell-tone)

- **구간 글 떠오름 복원** — 12-06 에 없앤 `reveal` 을 레퍼런스(헬로웰 `.reveal`)에서 잰 값으로 다시 넣었다: 24px 아래 · 투명 → 제자리, 0.9s ease, 지연 없음. 값은 globals.css "구간 글 떠오름" 절, 동작은 `components/Reveals.tsx`(`app/template.tsx` 가 `page-enter` 감싸개로 씀, 자기 아래 `.reveal` 만 훑음). 처음 화면에 보이던 글 · 자바스크립트 없음 · 움직임 줄이기 · 키보드 초점(focusin + `:focus-within`)에서는 숨기지 않는다. 카드 목록은 `li` 하나씩, 사진 줄(CardRail) · 첫 화면 · 소개 블록에는 걸지 않는다. 아래 "움직임" 줄의 '떠오름을 없앴다'는 이것으로 대체
- **첫 화면 사진** — 장마다 걸던 1.08 → 1 확대 해제(hero-kb)를 없앴다(사진이 더 늘어나 화질이 깨져 보임). 첫 화면 사진만 next/image 품질 90(`next.config` `images.qualities: [75, 90]`). 첫 화면 4장(photos/home/hero.jpg, photos/space/lounge-bar · consult-2 · lounge-1)은 원본이 옛 사이트 이미지(2000~2560, 늘린 흔적)라 Real-ESRGAN x4plus(ncnn, 원본 그대로 넣고 4배 → 3840 으로 줄임, JPEG q2)로 다시 만들었다. 미리 줄여 넣으면 간판 글자가 뭉개져서 원본 그대로 넣는다. 진료실 사진의 작은 책 표지 글자처럼 원래 안 읽히던 부분은 AI 가 획을 지어낸다. 되돌리기는 git 의 이전 파일. 병원 원본 사진(가로 3000 이상)을 받으면 그것으로 바꾼다
- **멈춤 버튼** — 사진 왼쪽 아래 흰 원 → 오른쪽 아래 작은 반투명 먹색 원(보이는 32, 누르는 영역 44). 768 이상 오른쪽 최소 104(카카오톡 원과 겹치지 않게). 아래 "첫 화면" 줄의 왼쪽 아래 설명은 이것으로 대체
- **큰 글씨(50~70대, 병원 요청)** — 글자 계단 한 단계 키움: body 18 · body-16 18/19 · large 20 · lead 19/21 · h3 20/24 · small · caption · eyebrow · label · chip · btn-sm 16 · 버튼 18 · 머리말 메뉴 17/18(xl) · 영문 대문자 라벨 14/15. **16px 아래 글자는 두지 않는다**(영문 대문자 라벨만 예외). 12-08: 홈 소개 문단 19/20, 카드 제목(진료 분야 · 검진) 22/24, '·' 목록은 `DotList`(components/blocks.tsx)로 항목 단위 줄바꿈, 모바일 인트로 `--wd` 80vw. 값은 globals.css 타이포 계단 머리말. display · h1 · h2 는 그대로

## 2026-12-08 글자 위계 벌림 (사용자 "주제목 · 부제목 · 내용을 폰트나 굵기가 다르게", 헬로웰 목록 화면 참고)

- 굵기 세 단: **주제목 h1 · h2 700**(Pretendard) / **소제목 h3 · lead 600**(Pretendard) / **본문 large · body · body-16 · small 400**(Asta Sans, body 기본도 400). caption · eyebrow · label 은 500, display 는 가는 굵기 그대로. 크기 · 색은 안 바꿨다(16px 아래 없음 유지). 아래 절들의 '본문 500'(11-29 · 12-07)은 이것으로 대체. 값은 globals.css 타이포 계단

## 2026-12-08 과정 · 순서 칸 모양 (사용자 "치료 프로세스나 순서 있는 것은 이런 식으로", 헬로웰 '치료 프로세스' 화면)

- `ProcessSteps`(blocks.tsx)를 붙은 격자로: 칸끼리 1px 선 공유(틈 · 둥근 모서리 없음) · 큰 번호(1~, Inter 700 accent 40/34) → 큰 제목(Pretendard 400, 24/21) → 회색 설명. 4 · 5단계는 1280 이상에서만 한 줄. 아래 12-06 "과정 · 순서 단계 통일" 절의 둥근 카드 설명과 12-06 언슬롭의 '큰 장식 숫자 금지'는 이 부품에 한해 이것으로 대체. 홈 첫 진료 줄(StepRow) · 첫 진료 안내 세로 단계는 그대로

## 2026-12-08 떠 있는 상담 카드 (사용자 "챗봇도 이런 식으로, 디자인은 좀 다르게", 헬로웰 전화 + 카카오톡 묶음 참고)

- `FloatingActions` 1024 이상: 원 셋 대신 두 칸 묶음 카드(폭 192 · 모서리 14 · 그림자 없음) — 위 먹색 칸 '전화 상담' + 번호, 아래 카카오 노랑 칸 '카카오톡 상담'. 오시는 길 원은 PC 에서 뺌. 768~1023 은 카카오톡 원 하나, 모바일 아래 띠 그대로. 첫 화면 멈춤 버튼은 1024 이상 오른쪽 최소 232. 아래 절들의 'PC 64px 원 세로 · 1360 이상 셋' 설명은 이것으로 대체

## 2026-12-08 외국어 안내 — 영어 · 중국어(간체) · 일본어 (사용자 "언어도 다 다르게 … 일단 영어 중국어 일본어 먼저")

- **범위** — 한국어 사이트는 그대로, 언어마다 한 쪽짜리 안내 `/en` · `/zh` · `/ja`(`app/<언어>/page.tsx` → `components/IntlPage.tsx`). 구간: 첫 화면 → 소개(진료 철학) → 진료 분야 6 → 검진 3 · 특수 프로그램 4 → 첫 진료 5단계(ProcessSteps) → 진료시간 · 오시는 길. 상세는 한국어 쪽으로 연결하고 줄마다 '한국어' 표시. 번체 중국어 · 상세 쪽 번역은 아직 없다
- **번역 원고** — 쪽 본문 `lib/intl-content.ts`, 머리말 · 바닥글 · 떠 있는 버튼 이름표 `lib/i18n.ts`(클라이언트 부품도 읽으니 서버 전용 모듈 import 금지). 한국어 원문을 그대로 옮긴 초안이고 **병원 확인 전**(의료 용어 · 프로그램 이름 표기). **한국어 원문(programs.json · first-visit · philosophy)을 고쳐도 번역은 따라 바뀌지 않는다 — 같이 고친다.** 전화 · 진료시간 · 버스 번호는 데이터에서 읽는다. 외국어 상담 가능 여부 · 의료진 영문 이름은 받은 것이 없어 적지 않았다
- **언어 메뉴** `components/LangMenu.tsx`(클라이언트) — 머리말 오른쪽 'KO ⌄', 누르면 한국어 · English · 简体中文 · 日本語. 외국어 쪽에서는 `Header` 가 `IntlHeader`(그 쪽 구간 메뉴 · 모바일 서랍 없음), `Footer` 가 `IntlFooter` 로 바뀐다 — 주소로 언어를 알아야 해서 **Footer 도 클라이언트 부품**이 됐다(서버에서 그대로 그려짐). `FloatingActions` 는 이름표만 그 언어로
- **lang · 글꼴** — `<html lang="ko">` 는 그대로라 외국어 글을 감싼 요소에 `lang`(en · zh-Hans · ja)을 건다. globals.css base: 중국어 · 일본어는 그 언어 시스템 글꼴만(한글 글꼴에 글자가 없어 섞이지 않게), keep-all 해제, 일본어 제목은 `word-break: auto-phrase`
- **검색** — 쪽마다 `alternates.languages`(hreflang) · canonical, 사이트맵에 세 주소

## 2026-12-08 색 시안 버튼 · 멈춤 버튼 숨김, 상담 카드 줄임 (사용자 "색시안, 일시정지 버튼 없애주고 카카오톡 버튼 조금 줄여줘")

- **색 시안 버튼** — 기본으로 숨긴다. 다시 보이려면 `NEXT_PUBLIC_COLOR_PREVIEW=1`(빌드 때 박힘). `?color=` 주소 값과 시안 값 자체는 그대로. 아래 절들의 "기본으로 보인다 · 숨기려면 =0"은 이것으로 대체
- **첫 화면 멈춤 버튼** — 뺐다(`HeroSlides`). 자동 넘김은 그대로이고 화면 밖 · 탭 숨김 · 움직임 줄이기에서는 쉰다. WCAG 2.2.2(5초 넘는 자동 움직임은 멈출 수단)와 어긋나는 것을 알고 사용자 요청으로 뺀 것 — 접근성 심사가 필요해지면 되살린다. `.hero-toggle` CSS 는 남아 있다(쓰는 곳 없음)
- **떠 있는 상담 카드** — 최소 폭 192 → 164, 모서리 12, 칸 안쪽 여백 10 · 14, 카카오톡 글자 16, 전화번호 17. 위 "떠 있는 상담 카드" 절의 폭 192 · 모서리 14 는 이것으로 대체

## 2026-12-09 관리 쪽 왼쪽 메뉴 (사용자 "어드민 왼쪽 디자인 이런 식으로", ERP 형 옆 메뉴 참고)

- `components/admin/AdminNav.tsx`(클라이언트) — 작은 묶음 이름(홈 · 문서) 아래 그림 + 이름 줄(높이 44 · 모서리 10). 지금 쪽은 옅은 면(tint) + accent. 문서가 여럿인 묶음은 접었다 펴고(지금 보는 문서의 묶음은 열림, 하위 목록은 왼쪽 세로선), 하나뿐인 묶음은 바로 가는 줄. 묶음 그림은 묶음 이름으로 찾는다(`ICONS`) — docs.ts `GROUPS` 이름을 바꾸거나 더하면 같이 고친다(없으면 문서 그림)
- `app/admin/(panel)/layout.tsx` — 옆 칸은 흰 바탕 + 오른쪽 선, 폭 288, PC 에서 머리말 아래 붙어 따로 스크롤. 맨 아래 저장 안내 + 로그아웃 버튼. 문서 목록은 서버 전용(docs.ts)이라 layout 이 id · 제목만 넘긴다
- **관리 쪽 전체 틀(같은 날 사용자 "전체적인 어드민 디자인을 다 저렇게")** — /admin 에서는 사이트 머리말 · 바닥글을 그리지 않는다(`Header` · `Footer` 가 null). 감싸개 `.admin`(globals.css 맨 아래, 층 밖): 옅은 회색 바탕 #F6F7F9 위 흰 판 `admin-panel`(모서리 12 · 1px 선 · 그림자 없음), 이 범위에서만 토큰을 바꿔(`--radius-btn` 8 · `--radius-card` 12 · `--color-line` #E3E7EC) 버튼은 높이 40 · 글자 16. 쪽 머리는 `components/admin/AdminHead.tsx`(묶음 이름 · 제목 · 설명 · 오른쪽 버튼) + 안내 상자 `AdminNote`. 관리 홈은 묶음마다 흰 판 + 문서 줄, 편집 쪽은 저장 띠(붙는 흰 판, 저장 = `btn-brand`) → 폼 흰 판 → 원본 JSON 흰 판, 입력 칸은 모서리 8 + 초점 고리. 로그인도 같은 바탕 · 흰 판. 옆 메뉴는 화면 맨 위부터(폭 272)
- **미리보기 판(같은 날 사용자 "미리보기에 올리면 오른쪽에 뜨게")** — `components/admin/PreviewDock.tsx`(클라이언트, 편집 쪽 · 사진 바꾸기, 1024 이상). 오른쪽 가장자리 '미리보기' 손잡이에 마우스를 올리면 그 문서가 보이는 사이트 쪽이 오른쪽 판에 iframe 으로 뜬다(누르면 고정, Esc 로 해제). 모바일(390) · PC(1280 을 줄여서) 전환, 쪽 고르기, 새로고침. 문서 → 쪽 대응은 `lib/admin/preview.ts`(클라이언트도 읽음 — 문서를 더하면 같이 더한다). **저장된 내용만 보인다** — 원고를 빌드 때 읽어서 저장 전 입력은 반영되지 않는다(깃허브 모드는 저장 1~2분 뒤). 저장 전 입력까지 보이게 하려면 쪽들이 초안 JSON 을 받아 그리도록 바꿔야 한다(안 했다)
- **미리보기 고정(같은 날 사용자 "고정 가능하게")** — 손잡이나 판 안 [고정]을 누르면 판이 편집 화면 옆에 나란히 붙는다: PreviewDock 이 html 에 `--admin-preview-w` 를 걸고 `.admin-main`(globals.css)이 그 폭만큼 비켜난다. 고정 여부는 localStorage `wc-admin-preview-pin`(useSyncExternalStore). 저장이 끝나면 JsonEditor · PhotoAdmin 이 `admin:saved` 이벤트를 내고 판이 저절로 다시 불러온다(로컬 바로, 깃허브 모드 1.5분 · 2.5분 뒤). 저장 전 입력이 안 보이는 것은 그대로
- **미리보기는 눌러서 연다(같은 날 사용자 "hover 말고 누르면 계속 올라와 있게")** — 마우스 올림으로는 열리지 않는다. 손잡이를 누르면 판이 옆에 붙어 계속 떠 있고, 손잡이(미리보기 닫기)나 판 안 [닫기]로 닫는다. Esc 로 닫기와 따로 있던 [고정] 버튼은 없앴다(열림 = 고정). 위 두 줄의 "올리면 뜬다 · Esc 로 해제"는 이것으로 대체
- **Vercel 프레임워크 설정(12-09)** — 프로젝트 `wellcare-redesign` 의 Framework Preset 이 비어 있어(Other) 깃 푸시 배포가 Ready 인데도 전부 404 였다(CLI 배포만 로컬 `vercel.json` 의 `framework: nextjs` 덕에 정상). 사용자 요청으로 Next.js 로 바꿨다. **깃 푸시 배포에는 로컬 `vercel.json` 이 안 들어가서 검색 차단(X-Robots-Tag noindex)이 빠진다** — 차단을 유지하려면 CLI 로 배포하거나 머리말을 저장소 쪽(next.config headers)으로 옮긴다. 배포 뒤에는 목록의 Ready 만 보지 말고 공개 주소를 열어 확인
- 배포처 `ADMIN_PASSWORD` 는 12-09 에 넣었다(값은 Vercel · `.env.local`). `GITHUB_TOKEN` · `GITHUB_REPO` 는 아직 없어 저장은 안 된다

## 첫 진입 인트로 — 12-08 삭제

12-06 대표 지시로 넣었던 홈 첫 진입 인트로(로고 네온 → 걷힘, `components/Splash.tsx` · `lib/splash.ts`)를 12-08 사용자 요청으로 지웠다. 부품 · 조건 스크립트 · globals.css 절 · 디자인보드 견본 · 전용 그림(`public/logo/wellcare-mark-4x.jpg`, `wellcare-en-white.svg`) · 첫 화면 타이머 맞물림까지 함께 뺐다. 되살리려면 커밋 34e01ab 의 파일을 참고(git 기록에 있음).

## 2026-12-06 효과 넷 (가지 ref-1206) — 대표 "좀 고급스러운 효과를 줄 만한 게 없나"

값 · 설명은 globals.css "효과 넷" 절. 곡선은 `--ease-hero` 하나, transform · clip-path · opacity 만 움직인다. **구간마다 떠오르기 · 들썩임 · 그림자 · 그라데이션 · 사진 위 글은 여전히 금지**이고, 첫 화면 HeroSlides 동작은 건드리지 않았다.

- **타일 사진 펼침 + 시차(PC 반반 타일만, 스크롤 연동)** — `.tile-photo`(칸: 아래 → 위로 열림, inset 38% → 0) > `.tile-photo-in`(사진 층: 칸보다 위아래 6% 크게, −4% → 4%) > img(1.12 → 1). 글은 움직이지 않는다. 1024 미만 줄 목록 · 병원 소개 사진 줄에는 없다
- **소개 제목 등장(한 번)** — 홈 소개 블록 `.intro`: 작은 머리(`.intro-rise`) → 제목 어절(`.intro-word`, 어절마다 가림막 · 0.07s 간격) → 글자 링크. 1024 미만은 열자마자(CSS 만), 1024 이상은 `components/IntroReveal.tsx` 가 블록이 화면에 25% 들어올 때 시작(data-armed → data-inview). 자바스크립트가 없으면 처음부터 보인다. 접근 이름은 sr-only 원문 한 문장
- **글자 링크 마감** — `.tlink`(TextLink · 타일 · 소식 줄): 올림 · 초점 때 `.tlink-label` 밑줄이 왼쪽부터(0.4s), `.tlink-arrow` 꺾쇠 3px. 줄 전체가 링크면 그 줄에 `.tlink-host`. 예전 `hover:underline` 은 없다
- **끄는 조건** — 스크롤 연동 CSS 미지원 브라우저: 타일 효과 없이 처음부터 끝 상태(제목 등장 · 글자 링크는 그대로). 움직임 줄이기: 타일 · 제목 등장 없음, 글자 링크는 밑줄만 바로

## 2026-12-06 중복 내용 삭제 (대표 "중복되는 내용 점검 후 전체 지워")

- 진료 흐름 띠(FlowBand: 상담 → 검사 → 결과 상담 → 관리 → 재검사 + 버튼 셋)를 진료 분야 · 특수 프로그램 · 검사 상세 모든 쪽에서 뺐고 부품(FlowBand · FlowLine · CARE_FLOW)도 지웠다. 쪽 본문 진행 과정 · 첫 진료 안내 · 하단 빠른 연결과 겹쳤다. 다시 넣지 않는다
- 진료 분야 상세: 자주 묻는 질문 중 답이 같은 쪽 검사 표(방법 · 준비 · 결과)에 이미 있는 것은 화면 · FAQ 구조화 데이터에서 뺀다(원고 content/care 는 그대로, 코드에서 거름)
- 첫 진료 안내: '뇌파 검사는 어떻게 하나요?' 문답 삭제('결과 받는 방법' 카드와 같은 문장)
- 특수 프로그램 요약 칸: 치료 과정 단계와 같은 칸 삭제(HBOT · PBM 진행 방식, FMT 사전 평가 · 복용 후). 칸 수에 맞춰 PC 열 수가 바뀐다
- 특수 프로그램 자주 묻는 질문: 한눈에 보기 문답 중 본문과 겹치는 것을 `SPECIAL_FAQ_DUP`(lib/program-extras.ts)로 뺀다(HBOT · TMS 셋 모두, FMT 진행 과정, PBM 받으면 안 되는 경우). 본문에 없는 사실이 있는 문답은 남김
- 그대로 둔 것: 경로 표시 · 목차의 제목 반복(길 안내), 어린이 검진 단계별 포함 검사(비교 표), 홈 '자세히 보기' 링크 이름

## 2026-12-06 과정 · 순서 단계 통일(ProcessSteps)

- 대표 "치료 과정이나 순서 부분을 이 디자인으로" — 특수 프로그램 진행 과정(StepCards, 예전 가로 넘김 카드 · 모바일에서 잘림), 작용 기전 화살표 칩(ProgramBody Flow), 진료 흐름 띠(FlowLine)를 모두 `components/blocks.tsx` 의 `ProcessSteps` 하나로: 같은 날 대표 "카드형으로, 레퍼런스처럼" → 헬로웰 카드(흰 바탕 · 1px 테두리 · 모서리 10 · 안쪽 24×28 · 제목 19/700 · 설명 16 회색 · 사이 16, 그림자 없음) + 위에 번호(accent). 모바일 1열, 768 이상 2열, 1024 이상 단계 수(4·5) 또는 3열. 큰 면 위는 반투명 카드. 화살표 · 가로 넘김은 다시 쓰지 않는다

## 2026-12-06 레퍼런스(헬로웰) 적용 (가지 ref-1206, 홈 구성 · 글 위계 · 바닥글에 관해서는 아래 모든 절보다 이 절이 앞선다)

대표 "https://www.hellowellclinic.com/ 이게 가장 좋은 레퍼런스야". 기준 문서: `../plan/ref-hellowell-1206.md`(관찰 · 가져올 것 · 가져오지 않을 것). 구조 · 비례 · 밀도 · 위계만 가져오고 사진 · 영상 · 문구 · 로고 · 코드는 가져오지 않는다.

- **가져온 언어** — 사진만 큰 첫 화면, 그 아래 가운데 소개 블록, 화면 반반 타일, 가운데 제목 + 포인트 색 글자 링크(꺾쇠), 큰 전화번호 중심의 마무리 블록, 어두운 바닥글, 흰 바탕 하나, 차분한 제목 굵기
- **가져오지 않은 것** — 영문 큰 문장 · 영문 대문자 머리, 구간 떠오르기, 멈춤 버튼 없는 자동 재생, 주황 포인트 색, 원고에 없는 인증 문구 카드
- **첫 화면** — `HeroSlides` = 사진 칸(`.hero-stage`, 사진 위 글 · 막 없음) 하나. 사진 아래 공간 안내 줄(번호 + 이름)은 12-06 대표 "사진 밑에 순서 나오는 게 너무 별로"로 없앴다 — 다시 만들지 않는다. 멈춤 버튼(44, 흰 원 + 먹색 그림)만 사진 왼쪽 아래 모서리(왼쪽 = 컨테이너 선, 1024 이상 최소 96 — 색 시안 버튼 피함, 오른쪽 아래는 카카오톡 원 자리). 넘김은 보이지 않는 타이머(`.hero-timer`). PC 사진 높이 = 화면 − 머리말(최소 480 · 최대 880), 모바일 = 화면 높이의 58%, 태블릿 60%. 공간 이름 데이터도 지웠고 `lib/hero.ts` 에는 자르기 위치(`HERO_POS`)만 남았다
- **소개 블록(1구간 아래 부분, app/page.tsx)** — 가운데: 작은 머리(사이트 제목 원문) → h1 → 글자 링크 둘(첫 진료 안내 · 상담 예약(카카오, 새 창 표시)). 문단은 두지 않는다(소개 원문은 3구간). 첫 화면의 상자형 버튼(흰 버튼 · 카카오 노랑 버튼)은 없다 — 카카오 노랑은 머리말 · 빠른 연결 띠 · 하위 쪽 버튼에 그대로
- **글자 링크 `TextLink`(ui.tsx)** — 포인트 색(accent) 700 + 꺾쇠 `Chevron`(외부면 `ExternalIcon`), 마우스 올림 = 밑줄, 높이 44. `size="lg"` 18px(소개 블록 · 타일), 기본 16px(구간 머리 · 소식 줄). 예전의 먹색 밑줄 링크는 없다
- **구간 머리 `SectionHead`** — `align="center"`(홈: 가운데 제목 아래 링크) / 기본 left(하위 쪽: 왼쪽 제목 · 오른쪽 끝 링크)
- **바로 가기 `ShortcutTiles`(blocks.tsx, 예전 ShortcutCard 대체)** — PC 반반 타일(꽉 찬 실사 | 흰 바탕 가운데 글: 이름 28 → 자세히 보기 → 한 줄, 좌우 번갈아, 높이 38vw · 420~600), 1024 미만은 작은 사진(88) 줄 목록 + 꺾쇠. 타일 전체가 링크 하나
- **3~7구간** — 전부 흰 바탕(`bg-sand` 면 없음), 구간 머리 가운데. 병원 소개는 모든 폭 가운데 정렬(요청서 2-2), 문단은 `text-body-16`. 오시는 길: 가운데 제목 → 큰 전화번호(56 · 300, 모바일 40) → 주소 → 길찾기 링크, 아래 두 칸(약도 | 교통 · `HoursList`). 진한 진료시간 판(HoursPanel)은 없앴다
- **바닥글** — 어두운 바탕(`bg-ink` #1D2226) + 흰 글(보조 white 65~85%). 병원 이름은 글자(`CLINIC.name`) — 로고 그림은 어두운 바탕에서 회색 글자가 묻혀 쓰지 않는다(로고 파일은 고치지 않음)
- **제목 굵기** — display · h1 · h2 800 → 700(제안값, 대표 결정 대기). 본문 500 그대로
- **대표 결정(12-06 "추천대로")** — 진료시간은 바닥글에서 뺐다(홈 오시는 길 · 진료시간 쪽에만, 바닥글은 "진료시간 및 오시는 길" 링크). 제목 굵기 700, 첫 화면 글자 링크(카카오 노랑 버튼 없음), 바닥글 병원 이름 글자 표기, 반반 타일 높이는 적용한 상태 그대로 유지

## 2026-12-06 히어로 디벨롭 (가지 hero-1206, 첫 화면에 관해서는 아래 절보다 이 절이 앞선다)

대표 "히어로섹션을 좀 디벨롭하고 싶어" → 같은 날 휴대폰 확인 뒤 "이거 중복되잖아, 배경 그냥 그림으로 꽉 채워주고". 제목 · 버튼 문구는 그대로.

- **(지난 구조 — 위 레퍼런스 절이 바꿨다: 사진 위 글 · 막 없음)** **사진 전체 배경(모든 폭)** — 사진이 첫 화면 전체를 채우고, 작은 머리 · 제목 · 버튼 · 공간 안내는 사진 위 왼쪽 아래에 흰색. PC 왼쪽 흰 칸 나눔 배치는 없앴다(12-06 언슬롭 · 고급화 절의 나눔 배치 설명은 지난 것). 머리말은 불투명 sticky 그대로
- **글 뒤 막 `.hero-veil`** — 어두운 막(rgb 12 17 22)은 글이 놓이는 아래쪽에만: 아래 끝에서 330px(PC 400px)까지 고르게, 그 위 140px 에 걸쳐 사라진다. PC 는 왼쪽(컨테이너 선 + 560px, 860px 에서 끝)까지만 `mask-image` 로 자른다. 농도 `--hero-veil` 0.6 = 사진이 순백인 자리에서도 흰 글 4.5:1 이상(0.58 에서 실측 최저 4.63). **내리면 4.5 아래로 떨어진다.** 흰 그라데이션 막은 여전히 금지
- **방문 정보 띠는 없다** — 한 번 넣었다가 뺐다(진료시간 · 오시는 길 · 전화가 하단 빠른 연결 띠 · 홈 오시는 길 · 바닥글과 겹침). `VisitStrip` 부품도 지웠다. 다시 만들지 않는다
- **높이** — 모바일 = 화면 − 머리말 − 하단 빠른 연결 띠(사진이 화면을 꽉 채움). PC = 화면 − 머리말 − 96(최소 560 · 최대 800)이라 바로 가기 카드 윗부분이 이어 보인다
- **(지난 구조, 12-06 삭제)** 공간 안내(번호 + 공간 이름 버튼 줄) — 대표가 별로라고 해 없앴다
- **공간 이름 원천** — `lib/hero.ts` `HERO_SPACES`(사진 주소 → 이름 · 자르기 위치). 지금: 접수 · 복도 · 진료실 · 라운지(사진 alt 와 같은 말). **photos.json 항목에 칸을 더하지 않는다** — 관리자 사진 바꾸기(`applyPhotoOp` item)가 항목을 `{src, alt}` 로 새로 써서 지워진다. 관리자가 사진을 바꾸면 그 장은 번호만 보인다. 시험: tests/photo-logic.test.mjs 마지막 항목
- **전환** — 가림막 쓸기: 새 장이 오른쪽 → 왼쪽으로 열린다(`hero-wipe`, clip-path, `--hero-wipe` 1.4s, `--ease-hero`). 확대 해제(1.08 → 1)는 그대로. 움직임 줄이기: 자동 넘김 · 멈춤 버튼 · 가림막 없음, 첫 장 고정
- **폭 기준** — 첫 화면 안의 PC 규칙은 화면 폭이 아니라 첫 화면 상자 폭(`@container hero (min-width: 1000px)` — 화면 1024 에서 스크롤 막대를 뺀 상자 폭이 1009 쯤이라 1000)을 따른다. 디자인보드의 좁은 견본도 같은 규칙으로 그려진다
- **대표 확인 대기** — 공간 이름 넉 장(접수 · 복도 · 진료실 · 라운지), 가림막 방향

## 2026-12-06 고급화 2차 (가지 unslop-1206, 바로 아래 언슬롭 절과 충돌하면 이 절이 앞선다)

대표 "디자인 고급화도 같이". 장식을 더하지 않고 비례 · 글자 · 사진 연출 · 세부 마감으로만. 그림자 · 그라데이션 면 · 유리 · 결 무늬 · 구간 떠오르기 · 들썩임 · 영문 세리프 · 큰 장식 숫자는 여전히 금지.

- **면 · 선(네이비 시안)** — `sand` · `footer` #F5F3EE, `paper` #F7F5F1, `line` #DCDAD5(푸른 회색 → 따뜻한 중립). 바탕은 흰색 그대로(11-29). 웜그레이 · 민트 시안 값은 그대로
- **머리말** — 높이 `--header-h` 76(모바일 64), 메뉴 16 · 500, 로고 30(모바일 26), 카카오톡 상담은 `btn-sm`(높이 40 · 글자 14). 불투명 sticky 그대로. 높이는 `h-[var(--header-h)]` 한 곳에서만
- **첫 화면 PC** — 나눔 배치 유지, 사진 칸을 키웠다: `.hero-media` left = `max(40%, 컨테이너 선 + 480px)`. 왼쪽 흰 칸은 작은 머리가 위(`lg:mb-auto`), 제목 · 버튼 · 진행 막대가 아래. 높이 = 화면 − 머리말 − 96(최소 600 · 최대 800)이라 바로 가기 카드 윗부분이 이어 보인다. 모바일 · 태블릿은 그대로
- **바로 가기** — PC 4열에서 짝수 칸 40px 내림(`lg:even:pt-10`)
- **병원 소개** — 요청서 2-2(큰 제목 + 가운데 본문 두 문단) 구조 유지. 제목은 PC 44. 진료 공간 사진 줄은 높이 하나(`--rail-h` PC 440 · sm 320 · 모바일 240)에 폭만 3:2 · 4:5 · 4:3 순환(`SPACE_RATIO`). `CardRail` 넘김 버튼 세로 위치는 `--rail-h` 절반(없으면 4:3 카드 기준)
- **글자** — h1 · h2 는 `text-wrap: balance`, 문단은 `pretty`. display 줄간 1.18, h1 1.3, h2 1.32. `TextLink` 는 늘 1px 밑줄(6px 띄움), 올리면 accent
- **바닥글** — 흰 바탕 + 위 가는 선. 위: 로고 · 주소 · 전화(24 · 700) | 진료시간 | 메뉴 두 줄. 아래 선 밑: 사업자 정보 묶음(상호 · 대표원장 · 사업자등록번호 · 팩스 · 이메일) · 저작권 · 약관 · 소셜
- **대표 확인 대기** — 네이비 시안의 따뜻한 면 색, 바로 가기 엇갈림, 병원 소개 가운데 정렬 유지(요청서 2-2), 바닥글 흰 바탕

## 2026-12-06 언슬롭 — AI 티 걷어내기 (가지 unslop-1206, 아래 절과 충돌하면 이 절이 앞선다)

대표 "slop 이 많고 디자인이 좀 그래, 싹 다듬어봐". 절차는 계정 스킬 ui-unslop. 문구 · 사실 · 메뉴 · 구간 순서는 그대로.

- **방향** — 제품: 선정릉역 기능의학 · 예방의학 의원이 아직 병은 아니지만 불편한 사람에게 검사와 맞춤 진료를 안내한다 / 성격: 차분하고 정확하고 조금 따뜻한 / 세계: 오후 빛이 드는 진료 공간과 검사 결과지 / 강조 지점: 병원 실사진(첫 화면 · 바로 가기)과 진료시간 판 / 고유 디테일: 결과지처럼 가는 선으로 나눈 줄 목록(단계 · 검사 표 · 소식 · 바닥글 정보)
- **움직임** — 구간마다 걸리던 떠오름(`reveal`)과 쪽 전체 떠오름을 없앴다. 쪽을 열 때 첫 제목 묶음만 한 번(8px, 0.45s). 카드 들썩임(`hover:-translate-y`) · 사진 확대(`group-hover:scale`) · 반투명 흐림(`backdrop-blur`)은 쓰지 않는다. 마우스 올림은 색 · 면 단계만(0.16s). 첫 화면 모션(HeroSlides)과 바로 가기 사진 `photo-settle` 은 12-06 그대로
- **첫 화면 PC(1024 이상)** — 사진 위 흰 그라데이션 막을 없애고 나눔 배치: 왼쪽 흰 바탕에 글, 사진은 제목 칸 오른쪽부터 화면 끝까지 원래 밝기(globals.css `.hero-media`, 값은 위 고급화 절). 모바일 · 태블릿은 그대로(어두운 막 위 흰 글)
- **버튼** — 모서리 `--radius-btn` 12 하나(카카오 공식 버튼과 같은 값, `btn` · `link-line`). 글자 16 · 600(큰 버튼 17), 여백 12 · 24(큰 버튼 16 · 28). 알약(`rounded-pill`)은 원형 조작 버튼에만, 분류 칩은 `rounded-sm`
- **글자** — 자간: 큰 제목 -0.02em, 본문 -0.01em, 14px 글자는 0(음수 자간 없음). `text-body` 줄간 1.6. 숫자(시간 · 전화 · 번호)는 `tabular-nums`. 굵기 800(h1 · h2 · display)은 11-29 대표 지시라 그대로
- **아이콘** — 선 굵기 24 격자 1.5 · 14 격자 1.2 로 통일. 아이콘 원 배경(펼치기 + · 전화 · 모바일 메뉴 버튼 테두리 원)을 없앴다
- **부품** — `SectionHead` 링크는 모바일에서도 제목과 같은 줄 오른쪽(모자라면 아래). 바닥글 병원 정보는 빗금으로 이어 쓰지 않고 이름 · 값 목록(`dl`, 진료시간은 `HOURS`). 첫 진료 안내 단계 번호는 장식용 큰 숫자(36) 대신 16 · 700. `tieDots()`(blocks.tsx)는 가운뎃점이 줄 첫머리에 오지 않게 앞말에 붙인다(LineBlock · 바로 가기 한 줄에 적용)
- **지운 토큰** — `--font-serif` · `serif-label` · `bg-afternoon` · `bg-sage` · `bg-forest` · `bg-grain` · `bg-forest-card` · `--shadow-card` · `--shadow-float` · 색 afternoon/sage/forest(쓰는 곳 없던 옛 장식). 다시 만들지 않는다
- **대표 확인 대기** — PC 첫 화면 나눔 배치, 버튼 모서리 12(11-28 "알약"에서 바꿈), 제목 굵기 800 유지 여부

## 2026-12-06 홈 첫 화면 연출 · 모션 (가지 motion-1206)

대표 "모바일 첫 화면이 별로, 효과 · 모션으로 고급스럽게". 자세한 값은 globals.css "첫 화면 모션" 절과 `components/HeroSlides.tsx` 머리말.

- **첫 화면 = HeroSlides** — 모바일 · 태블릿(<1024)은 사진이 화면을 채우고(머리말 · 하단 빠른 연결 띠 제외, 최소 440) 아래 끝 기준 px 어두운 막 위에 흰 글 · `btn-white` · 카카오. PC 는 예전 배치(왼쪽 흰 막 + 진한 글 · `btn-brand`). 작은 머리 '선정릉역 예방의학 · 기능의학 클리닉'은 사이트 제목 원문.
- **사진** — 첫 장 자리 `home.hero` + 목록 `home.hero.more`(photos.json, 관리자 사진 바꾸기). 세로 자르기 위치는 page.tsx `HERO_POS`. 사진 감싼 칸에는 `media-flat`(없으면 전역 규칙이 모서리 14 둥글게 함).
- **모션** — 등장 1회(사진 열림 1.5s → 작은 머리 → 제목 줄 마스크 → 버튼), 교차 전환(한 장 7s, 페이드 1.6s, 1.08→1 확대 해제), 진행 막대 + 멈춤 버튼(WCAG 2.2.2), 화면 밖 · 탭 숨김이면 쉬기, 스크롤 시차(사진만, 글은 흐리게 하지 않음), 바로 가기 카드 사진 들어올 때 확대 해제(`photo-settle`). 움직임 줄이기에서는 전부 없음(첫 장 고정).
- **지키는 것** — 머리말은 불투명 sticky 그대로(요청서 TABLE 3). 구간마다 같은 효과 추가 · 카드 들썩임 · 장식 금지(11-29). 의존성 추가 없음(CSS + 작은 클라이언트 부품).
- **로컬 빌드 주의** — globals.css 만 고치면 Turbopack 캐시가 옛 CSS 를 내놓을 때가 있다. 확인 전 `.next` 를 지우고 빌드.
- **Vercel 배포 주의(12-06)** — 같은 문제가 Vercel 빌드 캐시에서도 났다(인트로 CSS 가 통째로 빠진 채 배포). 미리보기 배포는 `vercel deploy --prod --yes --force`(캐시 없이)로 하고, 배포 뒤 CSS 파일에 새 규칙 이름이 있는지 확인.

## 2026-12-05 디자인 디벨롭 G1 — 토큰 · 공통 부품 · 홈 배치 (가지 design-1205, 아래 모든 절과 충돌하면 이 절이 앞선다)

기준 문서: `../plan/design-1205.md`(요청서 대조 → 배치 → 미감). 하위 쪽 구성은 G2 에서 따로 — 이번엔 컨테이너 · 글자 단계 변경으로 생기는 것만.

- **컨테이너 하나** — `wrap` = 내용 폭 최대 1200(`--container-site`), 좌우 여백 `--container-pad` 20 · 32(768↑) · 40(1024↑). 머리말 · 모바일 서랍 · 바닥글 · 홈 모든 구간 · PageHead · 하위 쪽의 옛 `max-w-[1440px] … lg:px-[120px]` 상수(about INNER, doctors PAD, VisitView PAD, program/frame INNER, program/parts GUTTER, news, partnership, special 비용, kids INNER)가 전부 `wrap` 이다(1440 화면에서 왼쪽 선 120 은 그대로). 긴 글 단은 `max-w-text`(760, `--container-text`). 새 쪽도 `wrap` 만 쓴다. 안 쓰는 옛 쪽(contact · story · functional/tests)과 첫 진료 안내 본문(1080 가운데)은 그대로 — G2
- **글자 단계(PC/모바일, 기존 유틸리티 값을 고침)** — `text-display` 56/34 · `text-h1` 44/30 · `text-h2` 36/26 · `text-h3` 21/18(700) · `text-lead` 19/17(700, 줄간 1.7, 문단으로 쓸 땐 `font-medium`) · `text-body-16` 17/16(줄간 1.75, 긴 본문) · `text-body` 16 · `text-small` 14 · `text-caption`/`eyebrow`/`label`/`chip` 14. **14px 아래 글자는 없다.** PageHead h1 은 `text-h1`, 설명은 lead 크기
- **`SectionHead`(components/ui.tsx, 옛 것 대체)** — 왼쪽 작은 머리(선택, accent 14/700) + h2(`text-h2`), 오른쪽 `TextLink`(글자 링크, 외부면 `ExternalIcon`). 모바일은 링크가 아래로. 원고에 작은 머리 문구가 없으면 비운다(홈은 전부 비움 — 문구를 짓지 않음)
- **부품(blocks.tsx)** — `ShortcutCard` 세로 4:5 사진(모서리 18, 사진 비면 같은 자리 단색 panel) + 아래 이름(h3)+화살표 · 한 줄. `StepRow` 번호 열형(위 가는 선 · 01~05 accent 15/700 · 선 아이콘 24 원 배경 없음 · h3 · 한 줄 `desc`), 1024 미만 세로 목록. `NoticeCard` 는 없앴고 `NoticeList`(줄 목록: 분류 칩 · 제목 · 오른쪽 '카카오톡으로 문의하기 ↗', 위아래 선). `HoursPanel`(진료시간 판: 시간 24/700, 전화 28/800). 전부 `/design-board` 에 상태와 함께
- **첫 진료 단계 원고** — `lib/first-visit.ts` 의 `FIRST_VISIT_STEPS` 한 곳. `/consult/first-visit` 과 홈이 같이 읽고, 홈 한 줄은 각 `desc` 의 첫 문장
- **홈 배치** — 1 첫 화면: PC 사진 전폭 + 흰 막은 컨테이너 왼쪽 선 + 600px 까지(뒤 220px 에 걸쳐 사라짐), 제목 `text-display`; 모바일은 사진 위(막 없음) · 글 · 버튼 아래 흰 바탕. 2 바로 가기 4:5 카드 PC 4열 · 1024 미만 2열, **웰케어 라이프 카드 사진 = `photos.json` `home.shortcut.life` → `/photos/space/life-kitchen.jpg`**("웰케어 라이프 4층 키친 클래스 공간"). 3 병원 소개(bg-sand): 가운데 h2 + 두 문단 lead 단 760, 공간 넘겨 보기 컨테이너 폭(PC 카드 372 = 세 장 + 다음 장 일부). 4 첫 진료: SectionHead('자세히 보기') + StepRow. 5 의료진: SectionHead('의료진 소개') + PC 2열, 칸마다 사진 4:5(45%) + 이름 24 · 직함 · 약력 3줄, 1024 미만은 한 줄에 한 사람(640 미만 사진 위, 최대 288×360). 6 소식: SectionHead('블로그 더 보기' 외부) + NoticeList. 7 오시는 길(bg-sand): SectionHead('네이버지도 길찾기' 외부, `DIRECTIONS_URL`) + 7:5(약도 360 · 주소 · 교통 | HoursPanel). 회색 면은 홈에서 3 · 7 두 번
- **떠 있는 요소** — `FloatingActions` PC 64px 원 세로, 1360 이상은 `right-3`(1200 바깥 여백 안) 셋, 1360 미만은 카카오톡 하나. 글자 14. 모바일 아래 띠 그대로. `ColorPreview` PC 왼쪽 아래 작은 알약, 모바일은 머리말 아래 오른쪽 '색'
- **CardRail** — 좌우 넘침 · 스냅 여백이 `--container-pad` 를 따른다(옛 `gutter` 40 고정 아님)

### G2 — 하위 쪽을 G1 토큰 · 부품으로 (2026-12-05, 위 G1 내용 중 "첫 진료 안내 본문은 그대로 — G2" 는 이걸로 끝났다)

- **G1 화면 확인 수정** — 소식 줄 목록 분류 칩은 글자 폭만(`w-fit justify-self-start`). 색 시안 버튼이 떠 있으면(`.color-preview`) PC 에서 바닥글 아래 여백 72px(globals.css base, `body:has(.color-preview) footer`) — COPYRIGHT 줄을 가리지 않게. 모바일 하단 띠는 그대로 PC 도 이제 '색 시안' 버튼 하나로 접고 누르면 세 개가 펼쳐진다(펼친 묶음 약 250px 이 1440 에서도 본문 왼쪽 선 120 을 덮어서, 12-05 Aside 화면 확인).
- **`PageHead`** — `wrap` 안: 경로(14, `crumbs` 는 선택 — 비우면 안 그림) → h1(`text-h1`) → 설명(`text-lead font-medium`, `max-w-text`) → 아래 가는 선(컨테이너 안쪽에만) → `mb-12 lg:mb-16`. **다음 구간은 위 여백 없이 시작한다**(의료진 첫 칸 · 첫 진료 단계 · 검사 상세가 그렇게 맞춰져 있다). /about 은 원문 작은 머리 '병원 소개'가 있어 PageHead 를 쓰지 않고 같은 틀을 직접 그린다(선 아래 여백은 다음 구간 py-section)
- **`BandHead`** — /functional · /checkup(+adult · kids · custom)만. h1 `text-h1`, 설명 lead · 760, 가운데 정렬 유지(가운데 제목이 허용된 곳)
- **`Toc`** — 현재 구간 굵게 + 왼쪽 2px accent 막대(`aria-current="location"`), 나머지 secondary + 2px line 선, 항목 높이 44. sticky 는 부르는 쪽이 둔다
- **진료 분야 상세 `/functional/[slug]`** — PageHead(경로 없음, TABLE 24) → `wrap` 안 PC 2열 `240px | 본문 max-w-text`, 왼쪽 Toc sticky(`top: header-h + 40`), 목차는 실제 있는 구간만(이런 증상 · 알아보기 · 진단과 치료 · 자주 묻는 질문). 흰 바탕 하나(회색 교대 없음), 구간 사이 96(모바일 64), 구간 h2(`text-h2`) 위 가는 선(첫 구간 제외). 알아보기는 소제목 위 · 글 아래 한 단. `Checklist` 는 칸 테두리 대신 아래 선 목록(2열). FlowBand 안쪽은 `wrap`
- **`/about`** — 순서 그대로. 바탕: 머리(선) → 웰케어의원 흰(12열 중 제목 4 · 본문 8, lead 크기) → 진료 철학 sand(인용 카드 흰) → 6가지 요소 흰(SectionHead 왼쪽 + lead, 카드 paper 3열, 번호 · 영문 small · h3 · body, 맺음 줄 왼쪽) → 5P panel(5열, 제목 h3 24). 구간 h2 는 전부 `text-h2`, 작은 머리는 caption 700
- **`/consult/first-visit`** — `wrap` 왼쪽 정렬. 단계: 단 860, 왼쪽 120칸에 번호 01~05(36 · 800 · accent) + 선 아이콘 28(원 배경 없음), 오른쪽 h3 · 설명 · 준비물, 단계 사이 가는 선(첫 단계는 PageHead 선 아래라 위 선 없음). '방문 전 꼭 확인하세요' PC 4열(md 2열), 제목은 SectionHead. FAQ 단 860
- **그 밖** — `/tests/[slug]` `wrap` + 단 860, '무엇을 보나요'는 SectionHead. 특수 프로그램 `DetailHero` h1 `text-h1` · 설명 lead, 절 제목(`Band`) `text-h2`. 어린이 검진 절 제목 `text-h2`. 의료진 첫 칸 위 여백 없음. 소식 글 제목 `text-h1`. 디자인보드에 목차 견본

## 2026-12-04 11-30 요청서 1차 수정본 — 지금 기준 (아래 작업 A · B 절은 세부, 그보다 오래된 절과 충돌하면 이 절이 앞선다)

원문: `../inputs/request-1130/request-1130-text.txt` (TABLE n). 문장은 원문 그대로 옮기고 새로 짓지 않는다. 가격 숫자는 넣지 않는다(비용 칸만).

- **구조(메뉴 = `lib/nav.ts` NAV)** — 홈 · 병원소개(`/about`, `/about/doctors`, `/about/visit`) · 진료 분야(`/functional` + 6) · 웰케어 검진 프로그램(`/checkup`, `/adult`, `/kids`, `/custom`) · 특수 프로그램(`/special/hbot|tms|pbm|fmt` + 웰케어 라이프 외부 링크) · 상담 및 예약(`/consult/first-visit`, `/consult/partnership`). 옛 주소는 `next.config.ts` redirects(`/functional/tests`→`/functional` 포함)
- **테마** — 포인트 색 시안 navy(기본) · warmgray · mint. `?color=` 또는 머리말 바로 아래 오른쪽 '색 시안' 버튼(모바일은 '색' 하나로 접힘), 숨기려면 `NEXT_PUBLIC_COLOR_PREVIEW=0`. 병원이 고르면 그 값을 `@theme` 에 넣고 시안 장치를 뺀다
- **큰 면 vs 버튼 색(작업 D)** — 넓게 칠하는 면(진료시간 판 · BandHead · FlowBand · 5P 띠 · 사진 없는 카드 · 첫 진료 예약 띠)은 `bg-panel` + `text-on-panel` / `text-on-panel-accent` / `border-on-panel/…`, 그 위 버튼은 `btn-panel-cta`(주) · `btn-onpanel`(보조). `brand` 는 버튼 · 작은 강조에만. navy · warmgray 는 panel = 진한 brand, **mint 는 panel #DFF3EF(옅은 민트) + 잉크 글자, brand 는 푸른 청록 #17767D**(옛 초록과 겹치지 않게). 새 큰 면을 만들 때 bg-brand 를 쓰지 말 것. brass 토큰은 지웠다
- **홈 제목(작업 E)** — 기본 `<title>` 은 "웰케어클리닉 | 선정릉역 예방의학 · 기능의학 클리닉"(TABLE 10 표현). '건강하고 아름다운 삶을 위한 예방의학 클리닉' 은 홈 소개글 첫 문장 한 곳에만(TABLE 19)
- **검사 상세 `/tests/[slug]`(작업 E, 요청서 2-3 · 2-7)** — test-items.json 항목마다 정적 쪽. '무엇을 보나요'는 이 검사를 쓰는 진료 분야 쪽 이름(링크) + 그 쪽 원문(`careUsing()` 역참조), 검사 방법 · 준비 사항 · 결과 안내 · 비용은 값 있을 때만, 맨 아래 FlowBand. 진료 분야 검사 표는 이제 모든 행이 펼쳐지고 펼친 안에 '검사 자세히 보기'. `/tests` 목록은 없다(→ `/functional` 영구 이동). 사이트맵 포함
- **소식 · 칼럼(작업 E, 요청서 2-6 구조만)** — `content/data/articles.json`(`articles: [{slug, title, category 증상|검사|용어|생활, date, summary, body[], youtube?}]`, 관리자 '소식 · 칼럼 글'), `lib/articles.ts`, 부품 `components/Articles.tsx`(ArticleCard · ArticleBody, 보드 견본). `/news`(분류 탭 라디오 + group-has, JS 없음) · `/news/[slug]`(글 끝 [첫 진료 안내 보기][카카오톡 상담] + youtube 영상 또는 채널 링크). **글이 0개면 /news 404, 메뉴 · 사이트맵에 없음** — 글이 생기면 사이트맵엔 저절로, 메뉴는 따로. 빈 목록일 때 `generateStaticParams` 는 `_` 하나를 내고 404 로 끝난다(cacheComponents 에서 빈 목록이 막힐 수 있어 안전하게 둠, 빈 목록 자체는 시험하지 않았다). JsonEditor 는 빈 `articles` 에 첫 글 틀을 넣고, 읽기 전용 키(slug 등)는 처음 불러온 값이 있을 때만 잠근다(새 항목의 slug 는 적을 수 있음)
- **약도** — `components/VisitMap.tsx` SVG(옛 visit-map.jpg 대신). 경로 · 4번 출구 · 안내 글자는 accent, 역 원 둘은 실제 노선색(수인분당선 · 9호선)
- **원문 줄 나눔** — `LineBlock` 한 곳에서: 문단 안 줄은 md 이상에서만 줄바꿈, 모바일은 공백으로 이어 쓴다. 빈 줄 문단은 LineBlock 을 따로 둔다. 제목(h1 · h2)의 줄은 그대로 block
- **부품** (`components/blocks.tsx`, `/design-board` 에 상태와 함께) — StepRow · NoticeCard · ShortcutCard · ExpandRow(접기) · PriceSlot(비용, 값 없으면 숨김) · LineBlock(원문 줄바꿈) · Checklist · TestTable · FlowLine · **BandHead**(진한 머리 띠: /functional · /checkup) · **FlowBand**(진료 흐름 + 버튼, 진료 분야 · 특수 맨 아래) · **ReserveButtons** · **TierCard**(검진 카드). 문의 양식 `components/PartnershipForm.tsx`(클라이언트) + 서버 액션 `lib/partnership.ts`
- **데이터(전부 /admin 에서 편집)** — `content/data/clinic.json`(병원 정보 · 홈 소식 notices) · `programs.json`(이름 · 요약 · 특수 cost) · `content/care/<slug>.json`(진료 분야 원고) · `test-items.json`(검사 항목 · cost) · **`checkups.json`(검진)** · `doctors.json` · `books.json` · `videos.json` · `content/programs/*.json`(특수 원고). JsonEditor 는 짧은 값 객체 목록을 표로(행 추가 · 삭제 · 순서, ○ 는 체크박스) 편집한다. 사진은 `content/data/photos.json` + 관리자 '사진 바꾸기'(작업 F, 아래 '관리 쪽' 절)
- **특수 프로그램** (`app/special/[slug]`) — 첫 화면(장비 사진 programs/site) → 요약 4칸 → 소개 → 이런 분께 → 진행 과정 → '자세히 알아보기'(작용 원리 · 특징 · 확인 사항 접힘) → 자주 묻는 질문(안전성 · 한눈에 보기 포함, 전부 접힘, FAQPage JSON-LD) → 비용 → FlowBand. 원장님 한마디 · 함께 볼 프로그램 · 예약 안내 띠 · 프로그램 사이 띠는 뺐다. 영양주사 표는 어디에도 없다(원장님 확인 전)
- **검진** — 성인은 PC 가로 4카드, 둘째부터 '앞 단계 전체 +' + 추가 검사만. 어린이는 카드 3 → 검사 안내(접힘) → 혈액검사 ○ 표(가로 스크롤, 첫 열 고정). 엑셀 가격 · 할인율 · NEURO 패키지는 넣지 않았다
- **제휴 문의 메일** — `RESEND_API_KEY` 가 있을 때만 Resend HTTP API 로 `PARTNER_MAIL_TO`(기본 wellcareclinic@naver.com)에 보낸다. 보내는 주소 `PARTNER_MAIL_FROM`(Resend 인증 도메인 주소, 없으면 onboarding@resend.dev — 계정 주인에게만 감). 키가 없으면 접수하지 않고 전화 안내 오류
- **병원 확인 대기** — 포인트 색 선택, 첫 진료 단계 설명 확정 원고 · 소요 시간 · 결과 받는 방법, 제휴 안내 원고, 검사 항목 엑셀(준비 사항 · 결과 안내), 비용 · 비급여 목록, 주차 안내, 어린이 혈액검사 표에서 원문 칸이 합쳐진 줄의 ○(지금 키즈 플러스 · 그로스 둘 다), 수액실 소개 유지 여부, 장비 실사진, 특수 프로그램 원고에서 지운 문장(의료광고)과 남긴 아동 TMS 주의 문구, 웰케어 라이프 실사진
- **안 쓰는 파일(지울 후보, 이 환경에서는 삭제 권한 없음)** — 보고서 목록 참고: `components/FunctionalBody.tsx` · `SixWheel.tsx` · `SymptomList.tsx` · `ContentHub.tsx` · `DetailFrame.tsx` · `Toc.tsx` · `Accordion.tsx`(parts 만 씀) 등, `app/about/tv` · `app/about/works/page.tsx` · `app/contact` · `app/story` · `app/functional/tests`(리다이렉트에 가림), `lib/tests.ts` · `lib/blog.ts`, `content/functional/*.json` · `content/programs/life.json`

## 2026-12-04 1차 수정본 작업 B — 병원소개 3쪽 + 진료 분야 7쪽 (작업 A 절과 함께 아래 모든 절보다 앞선다)

- **`/about`** (요청서 3, TABLE 8~19) — 상단 타이틀(작은 머리 · 두 줄 제목 · 서브 · [첫 진료 안내 보기]) → 웰케어의원(4문단) → 진료 철학(제목 둘째 줄만 accent + 대표원장 인용과 `photos/about/kim.jpg` | 번호 세 줄) → 6가지 요소 카드 6(번호 · 작은 영문 산세리프 · 한글 · 한 줄) + 아래 한 줄 accent → 5P(진한 띠). 문구 원천은 `lib/philosophy.ts`. 뺀 것: 첫머리 사진, 수액실 소개, 의료진 메시지, 예약 안내 띠(요청서 순서에 없음). `SixWheel` 은 이제 쓰는 곳 없음
- **`/about/doctors`** — 대표원장 오른쪽 칸: '김경철 대표원장 소개'(doctors.json `intro`, 문단 안 `\n` = 원문 줄바꿈) → 학력 → 경력 → 저서 & 학술 활동(#works, 표지 격자 `components/WorksTv.tsx` 의 `BookGrid`) → 연구 · 논문 → 웰케어TV(#tv, `TvList`: 대표 영상 + 6편, 나머지는 '더 보기'로 접음). 왼쪽 사진 아래 '진료 일정' 한 줄 = `scheduleText()`
- **진료 일정** — doctors.json `weeks`(일부 주만 진료하는 요일). 김경철 `수: "진료"` + `weeks: { 수: [1] }` → "월 · 화 · 목 · 금 종일 · 토요일 진료 (둘째 · 셋째 · 넷째 · 다섯째 주) · 첫째 주는 수요일 진료". `/about/visit` 표는 이 칸을 점선(정해진 주만 진료)으로 그린다. 옛 `scheduleCaption` 은 없앴다
- **`/about/visit`** — PC 한 화면 2단(약도 + 길찾기 | 주소 · 진료시간 · 전화 · 교통) + 아래 의료진 진료 일정. **주차 안내는 병원 문구가 없어 비어 있다**
- **`/functional`** — 진한 띠(brand) 가운데: '진료 분야' + '기능의학으로 접근하는 / 맞춤 예방 진료'(둘째 줄 ondark-accent) + 카드 6(이름 + 각 쪽 lead 첫 줄, 사진 없음). 307 리다이렉트는 없앴다
- **`/functional/[slug]` 여섯** — 원고는 `content/care/<slug>.json` 만 읽는다(`lib/care.ts`, 정적 import). 순서(TABLE 25): 제목 → 한 줄(lead) → 이런 증상이 있으신가요?(`Checklist`) → 알아보기 → 진단과 치료(검사 표 `TestTable` · 기능의학적 접근 번호 목록 · 관련 특수 프로그램 글자 링크 · 비용) → 자주 묻는 질문(`ExpandRow`, FAQPage JSON-LD `faqJsonLd`) → 진료 흐름(`FlowLine`) + [첫 진료 안내 보기][카카오톡 상담][전화]. 사진 · 경로 표시 · 정보 바 · 원장님 한마디 · 함께 볼 프로그램 · SiblingBand 없음. 옛 `content/functional/*.json` · `FunctionalBody` · `getFunctional` 은 화면에 안 쓰고 남아 있다
- **검사 항목** — `content/data/test-items.json` 한 파일(slug · name · how 검사 방법 · prep 준비 사항 · result 결과 안내 · cost)을 여러 쪽이 slug 로 공유한다. 표의 '무엇을 보나요'는 쪽마다 원문이 달라 care 파일의 `desc`. 값이 있는 행만 펼쳐진다(지금 hrv · qeeg · gut-microbiome · hair-mineral · cgm 만, 문장은 요청서 FAQ 원문). 행 앵커 `#test-<slug>`
- **비용 칸** — `cost: [{kind: 급여|비급여|외국인, label, value}]` 를 test-items 항목과 care 문서에 둔다. 지금 전부 비어 있고 비면 안 그린다. 관리자 `JsonEditor` 는 짧은 값만 가진 객체 목록(비용 · 진료시간 등)을 **표로** 편집하고, 빈 `cost` 에 줄을 더하면 `{kind:"비급여",label,value}` 틀이 들어간다. 검사 항목 자체(긴 문장 포함)는 카드 폼. 새 검사 추가는 slug 가 읽기 전용이라 '원본 JSON 으로 고치기'에서
- 관리자 문서: `care/<slug>`(진료 분야 원고), `test-items`(검사 항목) 추가. 옛 `functional/<slug>` 문서는 목록에서 빠졌다
- programs.json 기능의학 summary 는 각 쪽 lead 첫 줄로 바꿨다(옛 '…증상들을 치료합니다' 제거)
- 유튜브 영상 제목(videos.json, doctors.json `tv`)은 작업 A 표기 통일을 되돌려 실제 제목 그대로. `lib/content.ts` SOFTEN 은 원고 JSON 에만 걸린다
- 옛 `/about/tv` · `/about/works` 쪽 파일과 `ContentHub` 는 리다이렉트에 가려 안 보이지만 파일은 남아 있다(이 환경에서 파일 삭제 권한이 없었다). `/about/works/[book]` 은 유지, 목록 링크는 `/about/doctors#works`

## 2026-12-04 1차 수정본 작업 A (11-30 병원 요청서) — 아래 모든 절보다 앞선다

요청서 원문 추출본: `../inputs/request-1130/request-1130-text.txt` (TABLE n). 사진 규칙(AI 생성 이미지 금지, 병원 실사진 · `public/photos/stock` 만)은 그대로다. `public/photos/programs/tile-life.jpg` 는 AI 생성으로 보여 쓰지 않는다.

- **포인트 색 시안 셋** — 진한 초록 폐기. `navy`(기본) · `warmgray` · `mint`. 값은 `app/globals.css`: navy 는 `@theme static` 기본값, 세 시안 모두 `@layer base` 의 `[data-theme="…"]` 블록(아무 요소에나 걸려 디자인보드가 나란히 보여 준다). 잉크(primary #1D2226 · secondary #3D4449 · tertiary #5B636A)는 세 시안 공통. 대비값은 `/design-board` 맨 위. 새 토큰 `tint-strong`(tint 의 hover)
- **시안 전환** — `<html data-theme>`. `lib/theme.ts` 의 `THEME_INIT_SCRIPT` 를 head 에 넣어 첫 그림 전에 `?color=navy|warmgray|mint` 나 localStorage(`wc-color`) 값을 건다(깜빡임 없음, html 에 `suppressHydrationWarning`). 오른쪽 아래 '색 시안' 버튼 묶음(`components/ColorPreview.tsx`)은 **기본으로 보인다 — 숨기려면 환경변수 `NEXT_PUBLIC_COLOR_PREVIEW=0`** (빌드 때 박히므로 바꾼 뒤 다시 빌드). 병원이 색을 고르면 고른 값을 `@theme` 에 넣고 ColorPreview · 스크립트 · 다른 시안 블록을 뺀다
- **메뉴** — `lib/nav.ts` 의 `NAV` 다섯(병원소개 · 진료 분야 · 웰케어 검진 프로그램 · 특수 프로그램 · 상담 및 예약)이 머리말 · 모바일 서랍 · 바닥글의 원천. "홈" 메뉴 · 웰케어 스토리 · 메가 메뉴 · PC 전체 메뉴 버튼은 없앴다. 머리말은 홈 포함 모든 쪽에서 sticky 로 보이고(홈 첫 화면을 머리말 뒤로 올리던 `-mt` 삭제), PC(1024px 이상)는 주 메뉴에 hover/focus-within 이면 그 메뉴 바로 아래에 하위 메뉴만 드롭다운(CSS 만). 웰케어 라이프는 https://wellcarelife.co.kr/ 새 창 + `ExternalIcon`
- **프로그램 목록(programs.json)** — 이름을 요청서대로(예: '만성피로 · 면역증강 케어', 'HBOT 고압산소치료'). `brain`(→ stress 로 합침)과 `life`(→ 외부 사이트)는 목록에서 뺐다. 원고 `content/functional/brain.json`, `content/programs/life.json` 은 작업 B 참고용으로 남아 있다
- **옛 주소** — `next.config.ts` redirects(영구): `/functional/brain`→`/functional/stress`, `/story/*`→`/`, `/about/tv` · `/about/works`→`/about/doctors`, `/contact`→`/consult/first-visit`, `/special/life`→웰케어 라이프. `/functional` 은 쪽이 생길 때까지 첫 진료 분야로 임시 이동(307). 이 주소들의 옛 쪽 파일(app/about/tv, works, contact, story)은 리다이렉트에 가려 안 보이며 작업 B·C 에서 정리한다
- **아직 없는 쪽** — `/functional` 목록, `/checkup`(+adult · kids · custom), `/consult/first-visit`, `/consult/partnership` 은 메뉴 링크만 있고 404 (작업 B·C). sitemap 에도 아직 없다
- **홈 일곱 구간** (`app/page.tsx`) — 1 첫 화면(접수대 실사진 + "당신의 인생 오후를 함께합니다" + [첫 진료 안내] · [상담 예약 = 카카오톡]) → 2 바로 가기 카드 4(진료 분야 · 검진 · 특수 · 웰케어 라이프, 라이프는 사진 없이 단색 면) → 3 병원 소개(TABLE 5·6 원문 가운데 정렬 + 진료 공간 `CardRail` 하나) → 4 첫 진료 5단계(TABLE 78 단계명 + 선 아이콘) → 5 의료진(**11-30 요청서가 홈 의료진을 요구해 11-28 "홈에 의료진 두지 않음"을 뒤집었다**. 사진은 `photos/home/doctor-*.jpg`, 약력 3줄은 doctors.json `highlights`) → 6 소식(clinic.json `notices` = `{category, title, link}`, link 비면 카카오톡 상담. 지금 '혈당 CGM 50% 이벤트' 하나. 기간 · 조건은 받지 못해 안 적음. 미주신경 자극기 대여는 게시하지 않음. 블로그는 '블로그 더 보기' 링크 하나) → 7 오시는 길(약도 · 주소 · 진료시간 · 전화). 웰케어TV · 6가지 요소 바퀴 · 대표원장 인용은 홈에서 뺐다(`lib/blog.ts` · `SixWheel` 은 홈에서 안 쓴다)
- **새 부품** (`components/blocks.tsx`, 디자인보드에 상태와 함께) — `StepRow`(단계 줄), `NoticeCard`(소식 카드), `ShortcutCard`(바로 가기, 사진 없으면 단색 면), `ExpandRow`(펼치기 행, `<details>`), `PriceSlot`(비용 칸, 구분 표시, 값 없으면 안 그림). 드롭다운 · 색 시안 전환도 보드에 있다
- **표기 통일(TABLE 7)** — 원고 · 데이터 · 코드에서 '웰케어 클리닉'→'웰케어클리닉', '코티졸'→'코르티솔', '미토콘트리아'→'미토콘드리아', '자연사세포'→'자연살해세포', 'MD.MPH.phD'→'MD · MPH · PhD', '함께 합니다'→'함께합니다', 진료시간 '~'→'–'. `lib/content.ts` 의 `SOFTEN` 에도 같은 규칙을 넣어 관리자에서 옛 표기를 넣어도 화면은 통일된다(데이터 JSON 은 직접 고쳤다). 의료진 경력은 '현) ' · '전) ' 처럼 괄호와 띄어쓰기까지 화면 글자로 낸다. 유튜브 영상 제목의 '웰케어 클리닉'도 통일했다(원래 유튜브 제목과 다름)
- 클라이언트 컴포넌트: `Header`, `Toc`, `FloatingActions`, `CardRail`, `ColorPreview` (아래 옛 절의 목록보다 이것이 지금 기준)

## 2026-11-30 별도 확인용 배포

- 대표 지시로 VYON Vercel(rsarescompany-9320, 팀 vyon3)에 별도 프로젝트 wellcare-redesign-preview 로 CLI 배포: https://wellcare-redesign-preview.vercel.app . 병원 운영 사이트(wellcareclinic-website.vercel.app)와 깃허브 main 은 건드리지 않았다.
- 검색 노출 방지: 저장소 밖(.git/info/exclude) vercel.json 으로 X-Robots-Tag noindex. 다시 배포: repo 폴더에서 npx vercel@latest deploy --prod --yes --name wellcare-redesign-preview.
- /admin 은 비밀번호 환경변수가 없어 쓰지 않는다. 디자인보드는 운영 빌드에서 404.

## 2026-11-29 흰 바탕·굵은 글씨·초록 카카오 버튼

- 대표 지시: 바탕 --color-base #FFFFFF(미색 폐기), 면은 sand/footer #F3F6F4, 카드 paper #F4F7F5. 첫 화면 사진 막도 흰색.
- 굵기 한 단계 올림: 본문 500, h1·h2·display 800, h3·lead 700. 첫 화면·하위 쪽 제목 font-extrabold.
- 카카오톡 버튼(btn-kakao, 빠른 연결 띠 포함)은 카카오 공식 디자인 가이드 규정: 바탕 #FEE500, 말풍선 #000000(채운 모양), 문구 #000000 85%, 모서리 12px (대표: 초록 → 다시 공식 노랑). 버튼은 KakaoCta(말풍선+문구), 전화는 PhoneLink(수화기 원+번호).

## 2026-11-29 디자인 점검 후 정리

- 사진: AI 생성 이미지(programs/ai, scene-*, device-*, home/intro-data, step-booking)를 쓰지 않는다. 진료 카드·상세 첫 화면은 같은 사진(programs.json photo = program-extras HERO). 병원 실사진(photos/space), 장비 4종은 옛 공식 사이트 이미지 잘라 쓴 것(photos/programs/site, 병원 게시 이미지), 나머지는 Unsplash(photos/stock, 출처 stock/credits.json). 핀터레스트 이미지는 사용권이 없어 쓰지 않는다. 장비 실사진은 병원에 요청 필요.
- 상세 첫 화면은 홈·하위 쪽과 같은 밝은 틀(왼쪽 경로·제목·설명·카카오/전화 버튼, 오른쪽 4:3 사진). 요약 4칸은 미색 칸. 소개 절은 사진 없이 제목|글. 번호(01·STEP) 표시 없음.
- 6가지 요소는 홈 바퀴 한 곳에만(병원소개에서 뺌). 수액실 이름은 '미디어 존' 등 한글.
- 홈: 알약 도식 삭제(문장 한 줄로), 진료 카드 아래 카카오 버튼 삭제, 웰케어 소식은 네이버 블로그 RSS 최근 글 4개(lib/blog.ts, 하루 캐시, 실패 시 바로가기만).
- 빠른 연결: 모바일은 화면 아래 세 칸 띠(본문 아래 56px 여백), PC는 원 세 개를 바닥글이 보이면 숨김.
- 모바일 첫 화면 제목: 앞 구절을 작게 두어 큰 줄 2줄.
## 2026-11-29 카드 자동 넘김

- CardRail은 보이는 줄만 5초마다 한 칸 자동 이동하고 끝에서 첫 칸으로 돌아간다. 별도 멈춤 버튼은 두지 않는다(2026-11-29 대표 요청). 마우스 올림, 카드 안 키보드 초점, 손가락 조작, 화면 밖·숨겨진 탭·백그라운드에서는 자동 이동을 멈춘다.
- 움직임 줄이기 설정에서는 자동 이동을 끈다(안내 문구 없음). 타이머와 미디어/페이지 이벤트는 해제한다. 기존 수동 넘김·반투명 버튼·서버 본문은 유지한다.

## 2026-11-29 움직임과 반투명 효과 복원

- 6f1909a에서 제거한 홈·소개 구간 reveal(28px, view entry 0~40%), 진료 카드 4px·소식 카드 2px hover 상승을 대표 요청으로 복원. prefers-reduced-motion에서는 상승 없음.
- 홈 진료 탭, 첫 화면 진료 버튼, 영상 재생 버튼, 카드 넘김 버튼의 반투명 흐림을 복원. 헤더 위치·색과 영문 장식·금빛 선·숫자·아이콘·그림자·배경은 복원하지 않음.
- 기준 예시는 기존 /design-board의 움직임과 반투명 면 절. 글자·간격·링크·의료 문구는 변경 없음. 운영 배포는 별도.

## 2026-11-28 병원 피드백(카톡·문서) 반영 — 아래 11-16 절보다 이 절이 앞선다

- **한 내용은 한 곳에만** (병원 원칙). 진료 일정표는 `/about/visit` 한 곳, 대표원장 인용은 홈 한 곳, 오시는 길은 `/contact` 에서 뺐다
- **모서리·버튼** (대표 요청 "표처럼 보이지 않게, 버튼처럼") — 토큰 `--radius-media` 14 · `--radius-card` 18 · `--radius-sm` 8 · `--radius-pill`. `btn` 은 알약 + 채운 바탕(흰색) + 최소 높이 48(`btn-lg` 56), `link-line` 은 밑줄 대신 세이지 알약, `card` 는 18 둥근 흰 면. next/image(fill)를 감싼 div/a/span 은 base 층 규칙으로 14 둥글게 깎인다 — 카드 안 위쪽 사진처럼 따로 깎을 땐 `media-flat`. 아래 "각진 모서리, radius 0" 은 더 이상 기준이 아니다
- **카카오톡만 노란색** — `--color-kakao` #FEE500 / `--color-kakao-ink` #191919, 버튼 `btn-kakao`, 아이콘 `KakaoIcon`
- **공통** — 맨 위 소식 띠(`NoticeBar`) 삭제(JSON `notices` 는 admin 호환 때문에 남김). 홈도 다른 쪽과 같은 단색 머리말(예전 `HeroNav` 삭제). 떠 있는 버튼은 카카오톡·전화·오시는 길 셋(예약 원·왼쪽 아래 알약 삭제). 인스타그램 삭제(병원 계정 없음). `Consult` 는 사진 띠가 아니라 '예약 안내' 한 칸 + 카카오톡 버튼 하나
- **홈** — 첫 화면 버튼 '첫 진료 안내'(#first-visit) → 소개(병원 원문 + 대표원장 인용 + 6가지 요소 제목 없이) → 진료 분야 8(기능의학 7 + '기능의학 검사항목' 카드, 홈에서만 더함) / 치료 프로그램 5 → 웰케어TV 대표 영상 크게 → 웰케어 소식(네이버 블로그) → 오시는 길 | 진료시간 → 첫 진료 예약 안내. 의료진·공간·웰케어 스토리 절 삭제. 바탕은 미색 하나(절마다 색 띠 바꾸지 않음)
- **문구 원천** — 5P·6가지 요소·대표원장 인용은 `lib/philosophy.ts`, 길찾기·지하철·버스·블로그는 `lib/visit.ts`
- **진료 일정** — `doctors.json` 의 week: 김경철 토 2,3,4,5주차, 유은혜 화 휴진 · 수 "진료"(시간 미확인 — `Session` 에 "진료" 추가)
- **병원 확인 대기** — 첫 진료 예약 안내 네 단계 문구(초안), 유은혜 원장 수요일 시간, 병원소개 상단 타이틀·서브 타이틀, '외적인 건강' 표기, 병원소개 의료진 메시지 절 유지 여부, 진료 카드 사진(무료 사진으로 교체, 출처 `public/photos/programs/stock/credits.json`)

## 2026-11-16 수정 요청서 — 피그마보다 이 요청이 앞선다

병원 수정 요청(레퍼런스 리브힙의원 libhibclinic.com)으로 홈·상세·공통 요소를 피그마와 다르게 바꿨다. 아래가 지금 기준이다.

- **바탕은 미색** — `base` #F8F5EE, 절 리듬은 `bg-sand` #EFE9DC 를 번갈아(`tint` 는 칩·hover 용 세이지로 남음). 카드만 흰색(`bg-white`)으로 띄운다. 포인트는 그대로 웰케어 초록
- **사진 위에 겹치는 색 박스**로 절을 나눈다 — 홈 병원 소개·오시는 길(브랜드 박스), 의료진(흰 박스), 상세 요약 바
- **공통(`app/layout.tsx`)** — `NoticeBar`(맨 위 공지 띠, 값은 `clinic.json` 의 `notices`, admin 에서 고침. 지금 세 줄은 진료시간 등 임시 문구) · `Header` 의 전체 메뉴 버튼(`FullMenu`, 화면 가득. 모바일 서랍을 갈음) · `FloatingActions`(오른쪽 카카오톡·전화·예약·오시는 길 원형 버튼, 왼쪽 아래 '상담 · 예약'). 셋 다 /admin 에서는 숨긴다
- **홈 머리말(`HeroNav`) hover** — 메뉴에 마우스를 올리면 그 대분류 바로 밑으로 하위 항목이 세로로 내려온다(`HERO_SUB`, CSS `group-hover`·`focus-within` 이라 상태 없음, 1280px 이상). "진료시간 및 오시는 길" 은 내리지 않는다. 바탕은 흰 판이 아니라 사진이 비치는 흐린 유리(`bg-overlay/30` + blur, 크림 글자) — 사용자 요청
- **홈(`app/page.tsx`)** — 첫 화면(전체 폭 사진 + 슬로건 + 버튼 하나) → 병원 소개 → 진료 메뉴(탭 2 + 카드, 라디오 + `group-has` 로 JS 없이) → 의료진 → 공간(`SpaceGallery`, 사진은 `public/photos/space/`, 진료실·검사실·대기 공간 묶음은 사진을 보고 붙인 것 — 병원 확인 필요) → 웰케어 스토리 → 오시는 길. '이런 불편감…'·'진행 과정'·기기 사진 무대는 뺐다 (`SymptomList` 는 이제 쓰는 곳 없음)
- **상세 공통 틀(`components/program/frame.tsx`)** — 첫 화면(`DetailHero`) → 요약 바 4칸(`SummaryBar`) → 소개(`IntroSplit`) → 작용 원리 카드 → 이런 분께 권해요(체크리스트 + 권유 환자군을 번호 목록 하나로) → 진행 과정(Step 가로 카드) → 확인 사항(금기·사전 평가·내원 전 안내) → 원장님 한마디 → 자주 묻는 질문(한눈에 보기 + 안전성 + Q&A) → 함께 볼 프로그램 3. **왼쪽 목차는 없다** (`DetailFrame`/`Toc` 는 검사·콘텐츠 허브에서만 씀). 특수 다섯은 `ProgramBody.tsx` 가 원고를 이 틀에 얹고, 기능의학 일곱은 원고 모양이 달라 소개·이런 분께 사이에 원고 절(검사·치료)을 한 단으로 싣는다 — 원고에 없는 절은 그리지 않고 문장을 지어내지 않는다
- 상세용 값은 `lib/program-extras.ts`: `HERO`·`INTRO_PHOTO`·`SUMMARY`(특수는 원고의 사실, 기능의학은 쪽에서 자동 생성)·`RELATED_PROGRAMS`·`DIRECTOR_NOTE`(**비어 있음 — 병원이 문구를 주면 채운다. 비어 있으면 절을 안 그린다**)
- **문구** — '상담 I 예약' 은 전부 '상담 · 예약'. 눈썹·소제목은 한글로만. "공인된 안전기준 … 안전한 치료법이라 할 수 있습니다" 는 의료광고 심의 때문에 TMS 원고와 기능의학 세 쪽(자율신경·불면·뇌집중)의 TMS 절에서 뺐다
- **같은 말을 두 번 적지 않는다 (2026-11-27 병원 검토 "의미없이 중복 입력된 곳이 많다")** — 눈썹이 제목과 같은 말이면 눈썹을 뺀다(상세 `Band` 는 눈썹 없이 제목만), 이름 옆·아래에 직함을 다시 적지 않는다, 같은 곳으로 가는 버튼을 위아래로 잇대지 않는다, 목록을 건수·카드·한 줄 요약으로 다시 적지 않는다. 이때 뺀 것: 홈 병원 소개 박스의 '웰케어클리닉 소개' 버튼, 오시는 길 진료표의 직함 줄·교통편 꼬리표, 사회공헌 본문 왼쪽 제목, 소개 쪽 '소명'·'수액 경험' 라벨, 의료진 건수 상자·스케줄 한 줄 요약(sr-only), 의료진 쪽 상담 띠의 큰 문구(`<Consult heading={false} />`), 상담 쪽의 상담 띠, 자율신경 쪽 증상 카드·한 항목짜리 차례 줄
- 클라이언트 컴포넌트는 이제 `Header`, `Toc`, `NoticeBar`, `FloatingActions`, `SpaceGallery` (전부 서버 렌더링, 본문·사진은 DOM 에 있다)
- 아직 받아야 할 것: 원장님 한마디 문구, 공지 띠에 넣을 실제 소식, 언론 보도 자료(지금 홈 '언론' 카드는 저서 & 학술 활동으로 연결), 원장 고해상도 사진, 프로그램별 실제 사진(상세 사진 다수가 렌더 이미지)

## 지금 국면 — 2026-10-26 피그마 최종안으로 처음부터 다시 만들었다

2026-10-25 에 옛 코드를 전부 지우고 `create-next-app` 으로 새로 시작해 하루 만에 열한 프레임을 모두 옮겼다.
**디자인 정본은 피그마 "앱 디자인" 파일 `04. website design` 페이지의 `최종안` 섹션(314:2970)**
(`https://www.figma.com/design/67MLafpuMRbINv4fQNAM4u/?node-id=134-8302`).

| 노드 | 프레임 | 코드 |
|---|---|---|
| 314:5734 | 디자인 시스템 · 웰케어 (Wellcare DS v1) | `app/globals.css` |
| 314:2977 | 공통 메뉴 펼침 + 푸터 | `components/Header.tsx`, `Footer.tsx` |
| 314:3113 | 메인 (수정본) | `app/page.tsx` — 히어로는 2026-11-06 사용자 요청으로 피그마와 다름: 가운데 큰 이름 대신 옛 홈 문안을 왼쪽 아래에, 메뉴는 알약 배경 없이 글자만, 높이는 첫 화면(100svh, 680~959px)에 맞춤. 맨 위 진료시간 띠는 2026-11-06 뺐다(`hoursLine` 값은 JSON 에 남아 있지만 쓰는 곳 없음). 히어로 사진은 2026-11-06 피그마 렌더 대신 실제 접수대 사진(`public/photos/home/hero.jpg`, 드라이브 원본은 `drive-photos/클리닉/…024.jpeg`) |
| 314:3583 | 웰케어 소개 | `app/about/page.tsx`, `/story/community` (사회공헌 절을 따로) |
| 314:3906 | 진료 영역 목록 | **2026-11-27 사용자 요청으로 뺐다** ("사이 페이지 없이 바로 상세로"). 메뉴의 대분류는 그 갈래 첫 프로그램 상세로 간다(`lib/nav.ts` 의 `FUNCTIONAL_HOME`·`SPECIAL_HOME` = JSON 첫 항목). `/functional`, `/special` 은 옛 주소용 308 리다이렉트만 남았고 sitemap 에서 뺐다. 프로그램 사이 이동은 상세의 `SiblingBand` 와 메뉴로 한다 |
| 314:4033 | 기능의학 상세 (자율신경실조증 예시) | `/functional/[slug]` 7, `/special/[slug]` 5 — 원고 JSON 을 같은 틀로 렌더 |
| 314:4604 | 검사 전체 | `/functional/tests`, `lib/tests.ts` |
| 314:4982 | 의료진 | `/about/doctors`, `lib/doctors.ts`, `components/Schedule.tsx` |
| 314:5342 | 콘텐츠 허브 | `components/ContentHub.tsx` → `/about/tv`, `/about/works`(+`[book]`) |
| 314:5523 | 오시는 길 · 상담 | `components/VisitView.tsx` → `/about/visit`, `/contact` |

법정 고지(`/terms`, `/privacy`, `/non-covered`)는 피그마에 없어 옛 문안을 `wrap py-section` 틀로 올렸다.
피그마에 없는 값은 옛 저장소(커밋 575855a)의 원고 JSON·데이터·사진에서 가져왔다.

피그마를 다시 읽을 때는 MCP 로 `get_design_context` 를 받되 먼저 `skill://figma/figma-design-to-code/SKILL.md` 를 읽는다.
사진 주소는 7일짜리라 바로 `public/photos/<쪽>/` 에 내려받는다.

### 대표님 확인이 필요한 것
- 소개 히어로 "독보적 프리미엄 헬시에이징", 5P 제목 "독보적인 미래의학의 산실" — 최상급성 표현(코드에 주석)
- 유은혜 원장 진료표: 피그마 의료진 프레임·옛 데이터는 **화 종일 / 수 휴진**, 피그마 오시는 길 프레임은 반대. 전자로 통일해 두었다 (`lib/doctors.ts`, `components/VisitView.tsx`)
- 웰케어TV 영상 제목의 "국내 최초" — 병원이 올린 유튜브 제목 그대로
- 저서 아홉 권의 저서/공동 저서 구분 (`lib/books.ts`)

## 관리 쪽 `/admin` — 2026-11-06

병원 담당자가 원고·데이터를 직접 고친다. 공용 비밀번호 하나(`ADMIN_PASSWORD`)로 잠그고, 저장하면 **깃허브 `main` 에 바로 커밋**해 Vercel 이 다시 배포한다 (`GITHUB_TOKEN`, 없으면 로컬 파일 쓰기 = 개발 모드). 환경변수는 `.env.example` 참고.

- 편집 대상은 전부 JSON: `content/data/{clinic,programs,tests,doctors,videos,books}.json` 과 원고 `content/functional/*.json`, `content/programs/*.json`. **`lib/clinic.ts` 등 데이터 모듈은 이제 이 JSON 을 import 해서 모양(타입)과 파생값만 붙인다** — 값을 TS 에 다시 쓰지 않는다. 디자인 자산(`lib/program-extras.ts`)만 TS 에 남는다
- 코드: `lib/admin/auth.ts`(HMAC 쿠키), `lib/admin/docs.ts`(문서 목록 `DOCS` + 깃허브 Contents API 읽기·쓰기), `lib/admin/actions.ts`(서버 액션 login/logout/saveDoc), `app/admin/login`, `app/admin/(panel)/{layout,page,edit/[...id]}`, `components/admin/{LoginForm,JsonEditor}.tsx`
- `JsonEditor` 는 JSON 모양대로 폼을 만든다. 키는 더하거나 뺄 수 없고(slug·id·href 등은 읽기 전용), 목록은 추가·삭제·순서 바꾸기. 저장 때 최상위 키 모양이 같은지 검사한다. 영상 파일 업로드는 없다(사진은 아래 '사진 바꾸기')
- cacheComponents 라서 쿠키 읽는 `Gate` 를 Suspense 안에 두고 `loading.tsx` 를 둔다. `dynamic`/`dynamicParams` 는 쓰지 않는다. 편집 쪽은 `generateStaticParams` 로 문서 id 를 미리 낸다
- `robots.ts` 가 `/admin` 을 막고, admin 쪽 metadata 는 noindex
- **12-08 v2 어드민** — 저장 저장소 기본값을 v2(`wellcareai/wellcare-redesign`)로 바꿈(전에는 v1 `wellcareclinic-website` 로 잘못 커밋될 수 있었다). 배포처에 `ADMIN_PASSWORD` · `GITHUB_TOKEN` · `GITHUB_REPO=wellcareai/wellcare-redesign` 필요. 비급여 고지표를 `content/data/non-covered.json`(`baseDate`, `groups[{groupName, items[{name,min,max}]}]`)으로 옮겨 관리 쪽 '비용' 묶음에서 표로 고친다. 비용 칸 구분(kind)은 표에서 급여 · 비급여 · 외국인 고르기(다른 문서의 kind 는 읽기 전용 그대로). `PriceSlot` 에 `title`(검사 상세 · 특수 프로그램은 "비용" 제목), 첫 줄 위 선 버그 수정
- **사진 바꾸기(2026-12-04 작업 F, 요청서 2-7)** — 화면 사진의 경로 · 설명(alt) 원본은 `content/data/photos.json` 하나(`slots`: 자리 하나 `{id, title, group, page, src, alt, optional?}`, `lists`: 넘겨 보기 `{id, …, items[]}`). 화면은 `lib/photos.ts` 의 `photo(id)` · `photoOrNone(id)` · `photoList(id)` 로만 읽는다 — 코드 · doctors.json · programs.json · program-extras 에 사진 경로를 다시 적지 말 것(옛 `HERO`, doctors.json `photo`, programs.json `photo` 는 지웠다). 자리: home.hero · home.shortcut.{functional,checkup,special,life} · home.space(목록) · home.doctor.<slug> · about.director · doctors.<slug> · special.{hbot,tms,pbm,fmt}. optional 자리는 비우면 단색 면(바로 가기 카드 · 특수 첫 화면). 저서 표지 · 영상 썸네일은 범위 밖
  - 화면 `/admin/photos`(`components/admin/PhotoAdmin.tsx` + 카드 `PhotoSlotCard.tsx`, 보드에 상태 견본). 고르면 브라우저가 canvas 로 긴 변 2400px · JPEG 0.85 로 줄여(4MB 넘으면 품질을 낮춰 재시도, 그래도 넘으면 오류) 바로 미리 보여 주고, [저장]을 눌러야 올라간다. 원본 20MB 넘으면 거절(`lib/admin/prepare-image.ts`)
  - 서버 액션 `lib/admin/photo-actions.ts` `savePhoto` — 로그인 확인 → 화면이 받은 photos.json sha 와 지금 sha 비교(다르면 '새로고침' 안내) → 파일 앞 바이트로 jpg · png · webp 확인(MIME · 이름 안 믿음) → 서버가 만든 이름 `public/photos/uploads/<자리id>-<시각>.<확장자>` 로 이미지 커밋(`writeNewFile`, 로컬 모드는 fs) → photos.json 커밋. 두 번째가 실패하면 올린 경로를 돌려줘 [다시 저장] 때 같은 파일을 쓴다. **이전 사진 파일은 지우지 않는다**(되돌리기 대비, uploads 폴더는 쌓인다). 깃허브 모드는 1~2분 뒤 반영
  - 서버 액션 본문 한도 `next.config.ts` `experimental.serverActions.bodySizeLimit: "6mb"`, 실제 상한은 Vercel 함수 요청 4.5MB → 브라우저에서 4MB 이하로 줄여 보낸다
  - 순수 규칙(`lib/admin/photo-logic.ts`: 앞 바이트 검사 · 경로 만들기 · photos.json 고치기)은 `pnpm test`(= `node --test tests/photo-logic.test.mjs`, Node 23.6+ 가 .ts 를 그대로 읽음)로 시험한다. photos.json 의 모든 경로가 public 에 있는지도 같은 시험이 본다
  - JsonEditor 의 '사진 자리 (원본 JSON)' 문서로 경로 · 설명을 직접 고칠 수도 있다

## 디자인 체계 (Wellcare Design System v1)

값은 전부 `app/globals.css` 의 `@theme` 과 `@utility` 에 있다. 하드코딩하지 말고 토큰을 쓴다.

- **서체** — 2026-10-26 피그마 변경: 본문 **Asta Sans**(구글 폰트, `<link>` 로 로드), 워드마크(WELLCARE/웰케어클리닉)만 **Pretendard Medium**(`font-logo`). 굵기는 제목 Light(300) / 소제목·라벨 Medium(500) / 본문 Regular(400) / 그룹 라벨·영문 태그라인 SemiBold(600). 줄간격 제목 1.2, 소제목 1.4, 본문 1.4~1.5. 자간 -2%(큰 제목은 0). 전에 쓰던 Noto Serif KR 은 더 쓰지 않는다 (피그마 DS 프레임의 "모두 Noto Serif KR Regular" 메모는 옛 문구)
- **색** — Text: `primary` #1F2D29 / `secondary` #4A5C56 / `tertiary` #6B7F78 / `accent` #3D7F6B / `ondark` #FFF / `ondark-accent` #A8D5C4 / `cream` #F7F5F0(홈 히어로만). Surface: `base` / `tint` #EEF6F2 / `footer` #F3F9F6 / `brand` #2E5A4E / `band` #2F5D51 / `ink` #1F2D29 / `overlay` #1F1C1A(55%). Line: `line` #D2E4DC / `line-strong` #1F2D29 / `line-muted` #8AA79C
- **각진 모서리, 그림자 없음** — radius 0. 면을 띄울 때는 1px 선(`card`, `rule`, `rule-strong`). 예외는 홈 히어로 위 머리말의 "상담 I 예약" 알약 버튼·원형 아이콘 버튼(`rounded-pill`), 진료 프로그램 쪽 "바로가기" 알약 둘뿐 (히어로 메뉴의 알약 배경은 2026-11-06 뺐다)
- **흰 바탕 + 세이지 틴트 교차** — 기본 흰색, 절 리듬은 `bg-tint` 를 한 번씩. 진한 그린은 상담 띠·태그·활성 상태에만
- **섹션 공식** — `eyebrow`(accent) → 제목(`text-h1`) → 설명(`text-body-16`). `SectionHead`(align left/center/split). 좌우 여백 `wrap`(40, 모바일 20) — 본문이 1200 폭인 프레임은 `lg:px-[120px]`. 절 상하 `py-section`(160, 모바일 96)
- **쪽 전환(2026-11-06, suhderma.com 참고)** — `globals.css` "쪽 전환" 절. 쪽 전체 0.7초 페이드+12px 상승, 첫 제목 묶음(`:has(+ h1)`, `h1`, `h1 + *`, `h1 + * + *`)은 28px 에서 0.08초 간격 계단식 상승 1.1초, 히어로 사진은 `hero-zoom`(1.08→1, 9초). `prefers-reduced-motion` 이면 전부 끔. 새 쪽을 만들 때 첫 제목을 `h1` 으로 두면 알아서 걸린다
- **상세 본문 글자(2026-11-06 사용자 요청 "상세 글씨 크게")** — `Paras` 기본이 `text-body-16`(18px), `Rows`·`who` 문단도 18, 카드 본문 16, 아코디언 제목 `text-lead`. 긴 줄글(문단 4개 이상)은 `Parts`(왼쪽 180px 열에 번호+소제목, 오른쪽 문단, 토막 사이 1px 선)로 나눈다 — 어디서 끊고 무슨 소제목을 달지는 `lib/program-extras.ts` 의 `bodyParts`(쪽 slug → 절 제목 → `{label, from}`). 소제목은 원고 문장 안의 말로만 짓는다
- **행동 유도는 선으로** — `btn`(1px 아웃라인 + `<Arrow/>`). 변형은 CSS 변수만 바꾼다: `btn-ondark`, `btn-solid`(ink), `btn-brand`, `btn-white`, 큰 것 `btn-lg`. 밑줄 링크 `link-line`. 칩 `chip`(틴트) / `chip-line`(브랜드 아웃라인)
- 타이포 계단(굵기·줄간격 포함): `text-display` 65·300·1.2 / `text-h1` 44·300·1.2 / `text-h2` 34·300·1.2 / `text-h3` 24·500·1.4 / `text-lead` 21·500·1.4 / `text-large` 18·400·1.4 / `text-body-16` 18·400·1.4 / `text-body` 16·400·1.5 / `text-small` 15·400·1.5 / `text-caption` 14·500·1.4 / `text-eyebrow` 14·500·1.4 / `text-label` 13·500·1.4. **2026-11-02 본부장 피드백("4-50대가 보니 폰트가 작다")으로 h2 이하를 피그마보다 1~2px 키웠다** — 피그마 원값은 32/22/20/17/16/15/14/13/13/12. 유틸리티가 굵기를 정하니 `font-*` 를 따로 얹지 않는다

## 구조

- `app/` — 쪽. `template.tsx`(쪽 전환 효과 — 경로마다 `page-enter` 를 다시 마운트), 홈 `/`, 소개 `/about`(+doctors, visit, works, works/[book], tv), `/functional`(`[slug]` 일곱, `tests`; 뿌리는 리다이렉트), `/special`(`[slug]` 다섯; 뿌리는 리다이렉트), `/story/community`, `/contact`, `/terms`, `/privacy`, `/non-covered`, `sitemap.ts`, `robots.ts`
- `components/` — `Header`(두 얼굴: 홈은 `HeroNav` 를 히어로 카드 안에, 나머지는 흰 머리말+메가 메뉴+모바일 서랍. 홈 밖 머리말은 `sticky top-0` 으로 늘 보이고(2026-11-06), 높이는 `--header-h`(72/md 92px) — sticky 목차와 앵커 `scroll-mt` 는 `calc(var(--header-h)_+_40px)` 로 그 아래에 선다. 쪽이 바뀐 직후 0.6초는 마우스 진입을 무시해 패널이 열린 채 남지 않는다. 상단 메뉴는 현재 쪽이면 짧은 밑줄만, 아니면 hover 때 긴 밑줄 — 둘을 같이 그리지 않는다(2026-11-06 겹침 수정). 메가 메뉴는 2026-10-26 피그마대로 가운데 모은 다섯 기둥, 프로그램 두 갈래 나란히, 추천 카드 없음. 글자를 키운 뒤 홈 알약 메뉴는 1280px 이상에서만, 그 아래는 서랍; 나머지 머리말의 전화번호도 1280px 이상에서만), `Footer`, `Consult`(Quick Consultation 띠), `DetailFrame`(좌 고정 `Toc` + 우 본문, `Section`), `Accordion`(`<details>`), `SymptomList`(홈), `FunctionalBody`/`ProgramBody`/`program/parts.tsx`(원고 JSON 절 렌더러), `ContentHub`, `VisitView`, `Schedule`, `JsonLd`, `ui`(Arrow, CircleArrow, Plus/Minus, SectionHead, Btn, LinkLine, Row, Lines)
- `lib/` — `clinic.ts` 병원 기준값·진료시간·소셜, `programs.ts` 프로그램 12 이름·주소·요약(fs 없음) — **둘 다 값은 `content/data/*.json`**, `nav.ts` 정보 구조(상단 메뉴는 "홈" 부터 여섯, `isTopActive` 로 현재 쪽에 짧은 밑줄; "홈" 은 메가 메뉴를 펼치지 않음), `content.ts`(원고 JSON 읽기, **서버 전용**), `program-extras.ts`, `tests.ts` 검사 21, `doctors.ts`, `books.ts` 9, `videos.ts` 28, `schema.ts`(JSON-LD), `terms.ts`/`privacy.ts`/`non-covered.ts`
- `content/data/*.json` — 병원 정보·프로그램·검사·의료진·영상·저서 데이터(admin 이 고침). `content/functional/*.json`, `content/programs/*.json` — 병원 원고. 문장은 병원이 쓴 것이라 고치지 않고 배치만 정한다
- `public/logo/wellcare.png`(흰 바탕) · `wellcare-white.png`(사진 위) — 병원 실제 로고(옛 저장소 logo-dark/light). 2026-11-06 부터 머리말·홈 히어로·푸터의 글자 워드마크 대신 이 그림을 쓴다 (`Logo`, `HeroNav`, `Footer`)
- `public/photos/<쪽>/`, `public/figures/`, `public/videos/`, `public/icons/` — 사진·도해·유튜브 썸네일·아이콘. `drive-photos/`(git 제외)는 구글 드라이브에서 받은 병원 원본 사진 51장

## 반드시 지키는 것

- 본문이 서버에서 나와야 한다. 네이버 크롤러가 자바스크립트를 안 돌린다. 클라이언트 컴포넌트는 위 "수정 요청서" 절에 적은 것뿐이고 전부 서버 렌더링된다. 접힌 내용도 `<details>` 로 DOM 에 둔다
- 효과 보장과 최상급·비교 표현을 쓰지 않는다 (의료법 제56조). "국내 최고" → "전문성과 임상경험을 갖춘", "권위자" → "전문의료진" 으로 순화했다 (`lib/content.ts` 가 원고를 읽을 때도 치환)
- 본문 대비 4.5 이상. 색 있는 바탕 위에는 그 바탕용 글자색(`text-ondark`, `text-ondark-accent`, `text-cream`)만 쓴다
- `fs` 를 읽는 `lib/content.ts` 를 클라이언트 컴포넌트에서 import 하지 않는다. 이름만 필요하면 `lib/programs.ts`
- 동적 쪽에 `dynamicParams` 를 쓰지 않는다 (cacheComponents 와 충돌해 전 라우트가 500 난다). `[slug]` 쪽은 `generateStaticParams` + `export const instant = false`
- CSS 기본 스타일(`a`, `body`)은 `@layer base` 안에 둔다. 층 밖에 두면 `btn` 같은 유틸리티 색을 덮어쓴다
- 비밀값은 `.env.local` 에만. 커밋하지 않는다. 배포처(Vercel)에는 `ADMIN_PASSWORD`, `GITHUB_TOKEN` 을 넣어야 admin 이 열린다

## 명령

```bash
pnpm dev -p 3100  # 개발 서버. globals.css 의 @utility 를 고치면 재시작해야 반영된다
pnpm check        # tsc + eslint
pnpm build        # next build (Vercel 이 부르는 것)
# 데스크톱 전체 화면 캡처 (설치된 크롬 사용, 다운로드 없음)
pnpm dlx playwright@1.52.0 screenshot --channel=chrome --viewport-size=1440,900 --full-page --wait-for-timeout=4000 http://localhost:3100/ shot.png
```

## 안 하는 것

- 사용자가 요청하지 않은 커밋과 푸시를 하지 않는다
- 바깥 디자인 스킬은 대표가 요청한 범위에서만 쓴다 (2026-11-28 모서리·버튼 변경은 대표 요청)
- CLAUDE.md 를 지우지 않는다
