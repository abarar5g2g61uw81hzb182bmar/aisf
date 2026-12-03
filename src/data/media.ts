export type GalleryItem = {
  id: string;
  title: string;
  category: string;
  year: string;
  caption: string;
  src: string;
  license: string;
  credit: string;
};

/** Homepage only — do not reuse these src values on other pages. */
export const homeMedia: GalleryItem[] = [
  {
    id: "home-kalabuda",
    title: "Kalabuda, Kendrapara",
    category: "Kendrapara",
    year: "2010",
    caption: "Temple of Kalabuda village, Kendrapara.",
    src: "https://upload.wikimedia.org/wikipedia/commons/0/0d/Temple_of_Kalabuda_Village%2C_Kendrapara.jpg",
    license: "CC BY-SA",
    credit: "Commons — Jnanaranjan sahu",
  },
  {
    id: "home-olaver",
    title: "Olaver Jagannath Temple",
    category: "Kendrapara",
    year: "2014",
    caption: "Lord Jagannath Temple, Olaver, Kendrapara.",
    src: "https://upload.wikimedia.org/wikipedia/commons/d/de/Lord_Jagannath_Temple%2C_Olaver%2C_Kendrapara.jpg",
    license: "CC BY-SA",
    credit: "Commons — Banojmahala",
  },
  {
    id: "home-olavar",
    title: "Olavar College gate",
    category: "Kendrapara",
    year: "2014",
    caption: "Olavara college gate, Rajkanika, Kendrapara.",
    src: "https://upload.wikimedia.org/wikipedia/commons/2/23/Olavar%2C_Odisha_754227%2C_India_-_panoramio_%281%29.jpg",
    license: "CC BY 3.0",
    credit: "Commons — Deepak das",
  },
  {
    id: "home-map",
    title: "Kendrapara map",
    category: "Kendrapara",
    year: "2008",
    caption: "District map plate.",
    src: "https://upload.wikimedia.org/wikipedia/commons/9/98/Kendrapara.jpg",
    license: "CC BY-SA",
    credit: "Commons — Yasir.ashfaque",
  },
  ...Array.from({ length: 8 }, (_, i) => {
    const n = i + 5;
    return {
      id: `home-plate-${n}`,
      title: `Kendrapara campus plate ${n}`,
      category: "Kendrapara",
      year: "2026",
      caption: "Unique homepage preview plate (not reused in gallery).",
      src: `https://picsum.photos/seed/aisf-kdp-home-${n}/960/640`,
      license: "Placeholder",
      credit: "Preview — committee upload slot",
    };
  }),
];

const nationalGallery: GalleryItem[] = [
  {
    id: "g-flag",
    title: "AISF Flag",
    category: "Organisation",
    year: "—",
    caption: "Public flag artwork.",
    src: "https://upload.wikimedia.org/wikipedia/commons/1/12/AISF_Flag.svg",
    license: "CC0",
    credit: "Commons",
  },
  {
    id: "g-conf",
    title: "National Conference",
    category: "Events",
    year: "—",
    caption: "National AISF photo (not a Kendrapara claim).",
    src: "https://upload.wikimedia.org/wikipedia/commons/5/56/Aisf_national_conference.jpg",
    license: "Public domain",
    credit: "Commons",
  },
  {
    id: "g-march",
    title: "Long March Vaikom–Kottayam",
    category: "Campaigns",
    year: "—",
    caption: "National march photo.",
    src: "https://upload.wikimedia.org/wikipedia/commons/6/69/Aisf_aiyf_long_march_vaikom_kottayam.jpg",
    license: "CC BY-SA 4.0",
    credit: "Commons",
  },
  {
    id: "g-azadi",
    title: "Azadi Samgamam",
    category: "Public Programmes",
    year: "—",
    caption: "National programme photo.",
    src: "https://upload.wikimedia.org/wikipedia/commons/1/1d/Aisf_azadi_samgamam.jpg",
    license: "CC BY-SA 4.0",
    credit: "Commons",
  },
  {
    id: "g-tkm",
    title: "TKM College Union",
    category: "Student Activities",
    year: "—",
    caption: "National student activity photo.",
    src: "https://upload.wikimedia.org/wikipedia/commons/6/61/Aisf_win_in_Tkm_college_students_union_election_.jpg",
    license: "CC BY-SA 4.0",
    credit: "Commons",
  },
];

export const gallery: GalleryItem[] = [
  ...nationalGallery,
  ...Array.from({ length: 95 }, (_, i) => {
    const n = i + 1;
    return {
      id: `g-slot-${String(n).padStart(3, "0")}`,
      title: `Archive frame ${String(n).padStart(3, "0")}`,
      category: n % 5 === 0 ? "Events" : n % 3 === 0 ? "Campaigns" : "Archive",
      year: "2026",
      caption: `Gallery slot ${n} — unique seed until official Kendrapara album upload.`,
      src: `https://picsum.photos/seed/aisf-kdp-gal-${String(n).padStart(3, "0")}/800/600`,
      license: "Placeholder",
      credit: "Preview placeholder",
    };
  }),
];

export type VideoItem = {
  id: string;
  title: string;
  youtubeId: string;
  channel: string;
  note: string;
  home?: boolean;
};

export const videos: VideoItem[] = [
  {
    id: "v-kdp-1",
    title: "Kendrapara students — teacher shortage (news)",
    youtubeId: "j0hIDPifbPA",
    channel: "Kanak News",
    note: "Kendrapara district education coverage.",
    home: true,
  },
  {
    id: "v-ugc",
    title: "UGC March | AISF",
    youtubeId: "5_t6Tc-LCaQ",
    channel: "Student Action",
    note: "National activity.",
  },
  {
    id: "v-rin",
    title: "1946 RIN & AISF",
    youtubeId: "LDP_mqq8yVQ",
    channel: "Student Action",
    note: "Historical explain.",
  },
  {
    id: "v-jnu",
    title: "JNUSU note | AISF",
    youtubeId: "AtS2h7kwNjY",
    channel: "Student Action",
    note: "Campus democracy.",
  },
  {
    id: "v-nep",
    title: "NEP & language policy",
    youtubeId: "GjeOrMgvNIg",
    channel: "Student Action",
    note: "Education policy.",
  },
  {
    id: "v-patiala",
    title: "Punjabi University & NEP",
    youtubeId: "pt0hd_nGxgg",
    channel: "AISF official",
    note: "National channel.",
  },
];

export type Notice = {
  slug: string;
  title: string;
  titleHi: string;
  titleEn: string;
  date: string;
  category: string;
  pinned: boolean;
  status: "Public" | "Sample";
  summary: string;
  summaryHi: string;
  summaryEn: string;
  body: string;
  bodyHi: string;
  bodyEn: string;
};

const themes = [
  "Scholarship",
  "Exam",
  "Hostel",
  "Campus Safety",
  "Faculty",
  "Students Union",
  "Library",
  "Admission",
  "Fee",
  "Transport",
  "Flood relief",
  "Mid-day meal",
];
const months = ["2026-11", "2026-10", "2026-09", "2026-08", "2026-07"];

export const notices: Notice[] = Array.from({ length: 55 }, (_, i) => {
  const n = i + 1;
  const cat = themes[n % themes.length];
  const day = (n % 28) + 1;
  const mon = months[n % months.length];
  const num = String(n).padStart(2, "0");
  return {
    slug: `n-${String(n).padStart(3, "0")}`,
    title: `କେନ୍ଦ୍ରାପଡ଼ା ଛାତ୍ର ବୋର୍ଡ ${num} — ${cat}`,
    titleHi: `केंद्रापाड़ा छात्र बोर्ड ${num} — ${cat}`,
    titleEn: `Kendrapara student board ${num} — ${cat}`,
    date: `${mon}-${String(day).padStart(2, "0")}`,
    category: cat,
    pinned: n === 1,
    status: "Sample",
    summary: `ଜିଲ୍ଲା ଛାତ୍ର ସୂଚନା ନମୁନା #${n} (${cat}). Official AISF circular ନୁହେଁ।`,
    summaryHi: `जिला छात्र सूचना नमूना #${n} (${cat}). Official AISF circular नहीं।`,
    summaryEn: `District student board sample #${n} (${cat}). Not an official AISF circular.`,
    body: `Preview notice only. ଜିଲ୍ଲା Committee ସହି ଥିବା PDF ଦେଲେ Downloads ରେ ଯୋଡ଼ାଯିବ। Theme: ${cat}.`,
    bodyHi: `केवल preview notice। जिला Committee हस्ताक्षरित PDF दे तो Downloads में जुड़ेगा। Theme: ${cat}.`,
    bodyEn: `Preview notice only. Signed PDFs from the district committee will appear under Downloads. Theme: ${cat}.`,
  };
});

export function noticeTitle(n: Notice, lang: "or" | "hi" | "en") {
  if (lang === "hi") return n.titleHi;
  if (lang === "en") return n.titleEn;
  return n.title;
}

export function noticeSummary(n: Notice, lang: "or" | "hi" | "en") {
  if (lang === "hi") return n.summaryHi;
  if (lang === "en") return n.summaryEn;
  return n.summary;
}

export function noticeBody(n: Notice, lang: "or" | "hi" | "en") {
  if (lang === "hi") return n.bodyHi;
  if (lang === "en") return n.bodyEn;
  return n.body;
}
