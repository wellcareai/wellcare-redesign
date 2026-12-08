import type { Locale } from "./i18n";

/*
 * 외국어 안내 쪽(/en · /zh · /ja) 본문 번역 — 2026-12-08.
 * 한국어 원문을 그대로 옮긴 것이고 사실을 더하지 않았다. 원문 자리:
 *  - 첫 화면 작은 머리 · 제목: 홈 소개 블록 / 소개 문장: app/layout.tsx description
 *  - 진료 철학: lib/philosophy.ts PHILOSOPHY_TITLE · PHILOSOPHY_POINTS
 *  - 진료 분야 · 특수 프로그램 이름과 한 줄: content/data/programs.json (slug 로 맞춤)
 *  - 검진 이름: content/data/checkups.json title
 *  - 첫 진료 다섯 단계: lib/first-visit.ts
 *  - 교통: lib/visit.ts / 진료시간 이름: clinic.json hours.label
 * **한국어 원문을 관리자에서 고쳐도 여기는 따라 바뀌지 않는다 — 같이 고친다.** 번호 · 시간 · 전화 같은 값은 데이터에서 읽는다.
 * 번역은 초안이고 병원 확인 전이다(의료 용어 · 프로그램 이름 표기). 효과 보장 · 최상급 표현을 넣지 않는다.
 * 외국어 상담 가능 여부는 병원에서 받은 것이 없어 적지 않았다.
 */

type Item = { name: string; summary: string };

export type IntlContent = {
  meta: { title: string; description: string };
  heroAlt: string;
  eyebrow: string;
  title: string;
  intro: string;
  /** 상세 쪽은 한국어라는 안내 */
  koreanOnly: string;
  /** 한국어 쪽으로 가는 링크에 붙는 표시 */
  koreanTag: string;
  callCta: string;
  kakaoCta: string;
  about: { heading: string; title: string; points: { title: string; desc: string }[] };
  care: { heading: string; lead: string; items: Record<string, Item> };
  checkup: { heading: string; items: { href: string; name: string }[] };
  special: { heading: string; items: Record<string, Item> };
  firstVisit: { heading: string; bring: string; steps: { title: string; desc: string; bring?: string }[] };
  location: {
    heading: string;
    address: string;
    koreanAddress: string;
    subway: string;
    subwayLine: string;
    bus: string;
    busStop: string;
    busKinds: Record<string, string>;
    hours: string;
    hourLabels: Record<string, string>;
    hourValues: Record<string, string>;
    phone: string;
    email: string;
    directions: string;
  };
};

export const INTL: Record<Locale, IntlContent> = {
  en: {
    meta: {
      title: "WellCare Clinic | Preventive & Functional Medicine Clinic in Gangnam, Seoul",
      description:
        "WellCare Clinic is a preventive medicine clinic in Gangnam, Seoul that analyzes clinical and biometric data to provide personalized nutrition therapy and anti-aging care. 5F, 571 Seolleung-ro, Gangnam-gu.",
    },
    heroAlt: "Reception desk at WellCare Clinic",
    eyebrow: "Preventive & Functional Medicine Clinic · Seonjeongneung Station",
    title: "With you through the afternoon of your life",
    intro: "WellCare Clinic is a preventive medicine clinic that analyzes a wide range of clinical and biometric data to provide personalized nutrition therapy and anti-aging care.",
    koreanOnly: "Detailed pages for each program are currently available in Korean only.",
    koreanTag: "Korean",
    callCta: "Call",
    kakaoCta: "KakaoTalk",
    about: {
      heading: "About",
      title: "Doctors who find and prevent disease early, rather than only treating it",
      points: [
        { title: "Early detection", desc: "We use functional medicine tests to check the small signals your body sends before they become disease." },
        { title: "Prevention", desc: "Based on your test results, we plan your meals, sleep, movement and nutrition, with the aim of preventing disease in advance." },
        { title: "Personalized health care", desc: "We analyze clinical and biometric data to provide nutrition and anti-aging care tailored to each person." },
      ],
    },
    care: {
      heading: "Areas of Care",
      lead: "A functional medicine approach to personalized preventive care",
      items: {
        fatigue: { name: "Chronic Fatigue & Immune Care", summary: "Fatigue that lingers even after rest, and immunity that often runs low." },
        stress: { name: "Insomnia, Depression & Brain Health Care", summary: "Sleep, mood and concentration follow a rhythm shaped together by the brain, the autonomic nervous system and hormones." },
        gut: { name: "Gut Health & Microbiome Care", summary: "The gut is linked not only to digestion but also to immunity, mood and skin." },
        autonomic: { name: "Autonomic Dysfunction Care", summary: "The autonomic nervous system regulates the heart, breathing, digestion and body temperature on its own." },
        detox: { name: "Detox & Heavy Metal Care", summary: "Heavy metals that build up little by little in daily life, and a disrupted mineral balance." },
        glycation: { name: "Glycotoxin (AGEs) & Nutrition Care", summary: "What you eat, and how you eat it, shapes your blood sugar, glycotoxins and weight." },
      },
    },
    checkup: {
      heading: "WellCare Checkup Programs",
      items: [
        { href: "/checkup/adult", name: "WellCare Adult Checkup" },
        { href: "/checkup/kids", name: "WellCare Children's Checkup" },
        { href: "/checkup/custom", name: "WellCare Custom Checkup" },
      ],
    },
    special: {
      heading: "Special Programs",
      items: {
        hbot: { name: "HBOT · Hyperbaric Oxygen Therapy", summary: "Breathing pure oxygen in a pressurized environment helps support oxygen delivery to tissues and recovery." },
        tms: { name: "TMS · Transcranial Magnetic Stimulation", summary: "For changes in concentration, sleep and mood. Helps modulate the brain's neural circuits." },
        pbm: { name: "PBM · Photobiomodulation Therapy", summary: "Light of specific wavelengths stimulates cellular energy metabolism to help support recovery and the regulation of inflammation." },
        fmt: { name: "FMT · Oral Fecal Microbiota Transplantation", summary: "Gut microbiota from a healthy donor is transplanted in oral capsules to help support recovery of the gut ecosystem." },
      },
    },
    firstVisit: {
      heading: "Your First Visit",
      bring: "What to bring",
      steps: [
        { title: "Booking", desc: "Check available times and book by KakaoTalk or phone." },
        { title: "Preparing for your visit", desc: "Gather what you need to bring before your appointment.", bring: "Recent checkup results · medications and supplements you are taking" },
        { title: "First consultation", desc: "We talk about your symptoms, lifestyle, meals and sleep." },
        { title: "Testing", desc: "Together we choose the functional medicine tests you need." },
        { title: "Results consultation & care plan", desc: "We explain your test results and set up a lifestyle and nutrition plan." },
      ],
    },
    location: {
      heading: "Hours & Location",
      address: "Address",
      koreanAddress: "Address in Korean",
      subway: "Subway",
      subwayLine: "Seonjeongneung Station, Exit 4. A 1-minute walk toward Seolleung Station.",
      bus: "Bus",
      busStop: "Get off at the stop “무형문화재 전수회관 앞”.",
      busKinds: { 간선: "Blue (trunk)", 지선: "Green (branch)", 마을: "Village" },
      hours: "Clinic hours",
      hourLabels: { 평일: "Weekdays", 토요일: "Saturday", 점심시간: "Lunch break", "일요일, 공휴일": "Sundays & public holidays" },
      hourValues: { 휴진: "Closed" },
      phone: "Phone",
      email: "Email",
      directions: "Directions on Naver Map",
    },
  },

  zh: {
    meta: {
      title: "WellCare Clinic | 首尔江南 预防医学 · 功能医学诊所",
      description: "WellCare Clinic 是位于首尔江南的预防医学诊所，通过分析临床数据与生物数据，提供个性化的营养治疗与抗衰老治疗。首尔市江南区宣陵路571号5层。",
    },
    heroAlt: "WellCare Clinic 接待处",
    eyebrow: "宣靖陵站 预防医学 · 功能医学诊所",
    title: "陪伴您的人生午后",
    intro: "WellCare Clinic 是一家预防医学诊所，通过分析各类临床数据与生物数据，为每个人提供个性化的营养治疗与抗衰老治疗。",
    koreanOnly: "各项目的详细页面目前仅提供韩语版本。",
    koreanTag: "韩语",
    callCta: "电话咨询",
    kakaoCta: "KakaoTalk 咨询",
    about: {
      heading: "诊所介绍",
      title: "比起治疗疾病，更愿做及早发现并预防疾病的医生",
      points: [
        { title: "早期发现", desc: "在发展为疾病之前，通过功能医学检查先行确认身体发出的细微信号。" },
        { title: "预防", desc: "根据检查结果制定饮食、睡眠、运动与营养管理计划，朝着提前预防疾病的方向进行管理。" },
        { title: "个性化健康管理", desc: "分析临床数据与生物数据，提供因人而异的营养诊疗与抗衰老诊疗。" },
      ],
    },
    care: {
      heading: "诊疗领域",
      lead: "以功能医学为基础的个性化预防诊疗",
      items: {
        fatigue: { name: "慢性疲劳 · 免疫调理", summary: "休息后仍未消退的疲劳，时常下降的免疫力。" },
        stress: { name: "失眠 · 抑郁 · 脑健康调理", summary: "睡眠、情绪与专注力，是大脑、自主神经和激素共同形成的节律。" },
        gut: { name: "肠道健康 · 微生物组调理", summary: "肠道不仅关系到消化，还与免疫、情绪和皮肤相连。" },
        autonomic: { name: "自主神经失调调理", summary: "自行调节心脏、呼吸、消化与体温的自主神经。" },
        detox: { name: "排毒 · 重金属调理", summary: "在生活中一点点累积的重金属，以及失衡的矿物质。" },
        glycation: { name: "糖毒素（AGEs）· 营养调理", summary: "吃什么、怎么吃，决定着血糖、糖毒素与体重。" },
      },
    },
    checkup: {
      heading: "WellCare 体检项目",
      items: [
        { href: "/checkup/adult", name: "WellCare 成人体检" },
        { href: "/checkup/kids", name: "WellCare 儿童体检" },
        { href: "/checkup/custom", name: "WellCare 定制体检" },
      ],
    },
    special: {
      heading: "特色项目",
      items: {
        hbot: { name: "HBOT 高压氧治疗", summary: "在高压环境中吸入纯氧，帮助组织的供氧与恢复。" },
        tms: { name: "TMS 经颅磁刺激治疗", summary: "针对专注力、睡眠与情绪的变化，帮助调节大脑神经回路。" },
        pbm: { name: "PBM 光生物调节治疗", summary: "以特定波长的光刺激细胞的能量代谢，帮助恢复与炎症调节。" },
        fmt: { name: "FMT 口服粪菌移植治疗", summary: "将健康供体的肠道微生物以口服胶囊的方式移植，帮助肠道生态的恢复。" },
      },
    },
    firstVisit: {
      heading: "初诊指南",
      bring: "携带物品",
      steps: [
        { title: "预约", desc: "通过 KakaoTalk 或电话确认可预约的时间并进行预约。" },
        { title: "就诊准备", desc: "整理好就诊前需要携带的物品。", bring: "近期体检结果 · 正在服用的药物和营养补充剂" },
        { title: "首次咨询", desc: "就症状、生活习惯、饮食和睡眠进行交流。" },
        { title: "检查", desc: "一起选择所需的功能医学检查。" },
        { title: "结果咨询 · 管理计划", desc: "说明检查结果，并制定生活与营养管理计划。" },
      ],
    },
    location: {
      heading: "诊疗时间与交通",
      address: "地址",
      koreanAddress: "韩语地址",
      subway: "地铁",
      subwayLine: "宣靖陵站4号出口，往宣陵站方向步行1分钟。",
      bus: "公交",
      busStop: "在“무형문화재 전수회관 앞”站下车。",
      busKinds: { 간선: "干线（蓝色）", 지선: "支线（绿色）", 마을: "社区巴士" },
      hours: "诊疗时间",
      hourLabels: { 평일: "周一至周五", 토요일: "周六", 점심시간: "午休", "일요일, 공휴일": "周日、法定节假日" },
      hourValues: { 휴진: "休诊" },
      phone: "电话",
      email: "电子邮箱",
      directions: "在 Naver 地图查看路线",
    },
  },

  ja: {
    meta: {
      title: "WellCare Clinic | ソウル江南 予防医学・機能性医学クリニック",
      description: "WellCare Clinicは、臨床データと生体データを分析し、一人ひとりに合わせた栄養治療とアンチエイジング治療を提供する、ソウル江南の予防医学クリニックです。ソウル特別市 江南区 宣陵路571 5階。",
    },
    heroAlt: "WellCare Clinic の受付",
    eyebrow: "宣靖陵（ソンジョンヌン）駅 予防医学・機能性医学クリニック",
    title: "あなたの人生の午後に寄り添います",
    intro: "WellCare Clinicは、さまざまな臨床データと生体データを分析し、一人ひとりに合わせた栄養治療とアンチエイジング治療を提供する予防医学クリニックです。",
    koreanOnly: "各プログラムの詳細ページは、現在韓国語のみでご覧いただけます。",
    koreanTag: "韓国語",
    callCta: "お電話",
    kakaoCta: "カカオトーク相談",
    about: {
      heading: "クリニック紹介",
      title: "治療する医師より、病気を先に見つけて予防する医師",
      points: [
        { title: "早期発見", desc: "病気になる前に体が送る小さなサインを、機能性医学検査で先に確認します。" },
        { title: "予防", desc: "検査結果をもとに食事・睡眠・運動・栄養の管理計画を立て、病気をあらかじめ予防する方向で管理します。" },
        { title: "オーダーメイドのヘルスケア", desc: "臨床データと生体データを分析し、一人ひとりに合わせた栄養診療とアンチエイジング診療を提供します。" },
      ],
    },
    care: {
      heading: "診療分野",
      lead: "機能性医学でアプローチするオーダーメイドの予防診療",
      items: {
        fatigue: { name: "慢性疲労・免疫ケア", summary: "休んでも残る疲れ、落ちやすい免疫力。" },
        stress: { name: "不眠・うつ・脳の健康ケア", summary: "睡眠・気分・集中力は、脳と自律神経、ホルモンがともにつくるリズムです。" },
        gut: { name: "腸の健康・マイクロバイオームケア", summary: "腸は消化だけでなく、免疫・気分・肌ともつながっています。" },
        autonomic: { name: "自律神経失調ケア", summary: "心臓・呼吸・消化・体温を自ら調節する自律神経。" },
        detox: { name: "デトックス・重金属ケア", summary: "生活の中で少しずつたまる重金属と、乱れたミネラルバランス。" },
        glycation: { name: "糖化（AGEs）・栄養ケア", summary: "何を、どう食べるかが、血糖とAGEs（終末糖化産物）、体重をつくります。" },
      },
    },
    checkup: {
      heading: "WellCare 検診プログラム",
      items: [
        { href: "/checkup/adult", name: "WellCare 成人検診" },
        { href: "/checkup/kids", name: "WellCare 小児検診" },
        { href: "/checkup/custom", name: "WellCare オーダーメイド検診" },
      ],
    },
    special: {
      heading: "特殊プログラム",
      items: {
        hbot: { name: "HBOT 高気圧酸素治療", summary: "高気圧環境で純酸素を吸入し、組織への酸素供給と回復をサポートします。" },
        tms: { name: "TMS 経頭蓋磁気刺激治療", summary: "集中・睡眠・情緒の変化に。脳の神経回路の調節をサポートします。" },
        pbm: { name: "PBM 光バイオモジュレーション治療", summary: "特定の波長の光で細胞のエネルギー代謝を刺激し、回復と炎症の調節をサポートします。" },
        fmt: { name: "FMT 経口糞便微生物移植治療", summary: "健康なドナーの腸内細菌を経口カプセルで移植し、腸内生態系の回復をサポートします。" },
      },
    },
    firstVisit: {
      heading: "初診のご案内",
      bring: "お持ちいただくもの",
      steps: [
        { title: "ご予約", desc: "カカオトークまたはお電話で予約可能な時間を確認し、ご予約ください。" },
        { title: "ご来院の準備", desc: "診療前にお持ちいただくものをご用意ください。", bring: "最近の健診結果・服用中のお薬とサプリメント" },
        { title: "初回相談", desc: "症状や生活習慣、食事、睡眠についてお話しします。" },
        { title: "検査", desc: "必要な機能性医学検査を一緒に選びます。" },
        { title: "結果相談・管理計画", desc: "検査結果をご説明し、生活・栄養の管理計画を立てます。" },
      ],
    },
    location: {
      heading: "診療時間・アクセス",
      address: "住所",
      koreanAddress: "韓国語の住所",
      subway: "地下鉄",
      subwayLine: "宣靖陵（ソンジョンヌン）駅4番出口から、宣陵（ソルルン）駅方面へ徒歩1分。",
      bus: "バス",
      busStop: "停留所「무형문화재 전수회관 앞」で下車。",
      busKinds: { 간선: "幹線（青）", 지선: "支線（緑）", 마을: "マウルバス" },
      hours: "診療時間",
      hourLabels: { 평일: "平日", 토요일: "土曜日", 점심시간: "昼休み", "일요일, 공휴일": "日曜・祝日" },
      hourValues: { 휴진: "休診" },
      phone: "電話",
      email: "メール",
      directions: "Naver 地図で経路を見る",
    },
  },
};
