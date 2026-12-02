export type Article = {
  slug: string;
  title: string;
  date: string;
  category: string;
  source: string;
  excerpt: string;
  body: string[];
  verified: boolean;
  image?: string;
};

export const news: Article[] = [
  {
    slug: "aisf-foundation-1936",
    title: "AISF ର ପ୍ରତିଷ୍ଠା — ୧୨ ଅଗଷ୍ଟ ୧୯୩୬",
    date: "1936-08-12",
    category: "History",
    source: "Wikipedia — All India Students' Federation",
    excerpt: "Lucknow ରେ ପ୍ରତିଷ୍ଠିତ ହୋଇଥିବା AISF ଭାରତର ପୁରାତନ ଛାତ୍ର ସଂଗଠନମାନଙ୍କ ମଧ୍ୟରୁ ଅନ୍ୟତମ।",
    body: [
      "All India Students' Federation (AISF) ୧୨ ଅଗଷ୍ଟ ୧୯୩୬ ରେ Lucknow ରେ ପ୍ରତିଷ୍ଠିତ ହୋଇଥିଲା। ସ୍ୱାଧୀନତା ଆନ୍ଦୋଳନର ନେତାମାନେ ଏହି ଛାତ୍ର ମଞ୍ଚକୁ ସମର୍ଥନ କରିଥିଲେ।",
      "ପ୍ରଥମ General Secretary ଭାବେ Prem Narayan Bhargava ନିର୍ବାଚିତ ହୋଇଥିବା କଥା ସାର୍ବଜନୀନ ଇତିହାସ ଉତ୍ସରେ ଲିପିବଦ୍ଧ।",
      "ଏହି ପୃଷ୍ଠା ଜାତୀୟ ଇତିହାସ କହେ। କେନ୍ଦ୍ରାପଡ଼ା ଜିଲ୍ଲା ସ୍ତରର ତାରିଖ ଓ ନାମ ଯେଉଁଠି ଅଧିକୃତ ସୂତ୍ରରୁ ଯାଞ୍ଚ ହୋଇନାହିଁ, ସେଠାରେ ଆମେ କଳ୍ପନା ଲେଖୁନାହୁଁ।",
    ],
    verified: true,
    image: "https://upload.wikimedia.org/wikipedia/commons/1/12/AISF_Flag.svg",
  },
  {
    slug: "study-and-struggle",
    title: "Study and Struggle — ଶିକ୍ଷା ଓ ସଂଗ୍ରାମ",
    date: "2026-01-01",
    category: "Identity",
    source: "AISF ସାର୍ବଜନୀନ ପରିଚୟ",
    excerpt: "ପଢ଼ିବା ଓ ଅଧିକାର ପାଇଁ ସଂଗ୍ରାମ — ଏହି ଦୁଇଟି ଏକାଠି AISF ର ପରିଚୟ।",
    body: [
      "AISF ର ପରିଚିତ ଆହ୍ୱାନ ହେଉଛି Study and Struggle। ଛାତ୍ରଛାତ୍ରୀ ପଢ଼ିବେ, ପ୍ରଶ୍ନ କରିବେ, ଏବଂ ଶିକ୍ଷା, ଅଧିକାର ଓ ସମାନତା ପାଇଁ ସଂଗଠିତ ହେବେ।",
      "କେନ୍ଦ୍ରାପଡ଼ା ଜିଲ୍ଲାର Website ଏହି ଆହ୍ୱାନକୁ ସ୍ଥାନୀୟ ଭାଷାରେ ରଖେ — ଓଡ଼ିଆ ପ୍ରଥମ, ଆବଶ୍ୟକ English ଶବ୍ଦ ଯେପରି Notice, Committee, Membership ସେପରି ରହିବ।",
    ],
    verified: true,
    image: "https://upload.wikimedia.org/wikipedia/commons/5/56/Aisf_national_conference.jpg",
  },
  {
    slug: "kendrapara-note",
    title: "କେନ୍ଦ୍ରାପଡ଼ା — ଜିଲ୍ଲା ପ୍ରସଙ୍ଗ",
    date: "2026-12-01",
    category: "District",
    source: "kendrapara.odisha.gov.in",
    excerpt: "କେନ୍ଦ୍ରାପଡ଼ା ଓଡ଼ିଶାର ଏକ ଉପକୂଳ ଜିଲ୍ଲା। ଶିକ୍ଷାନୁଷ୍ଠାନର ସରକାରୀ ତାଲିକା ଜିଲ୍ଲା Website ରେ ଅଛି।",
    body: [
      "କେନ୍ଦ୍ରାପଡ଼ା ଜିଲ୍ଲା ଓଡ଼ିଶାର ପୂର୍ବ ଉପକୂଳରେ ଅବସ୍ଥିତ। ଜିଲ୍ଲା ପ୍ରଶାସନର ସରକାରୀ ପୃଷ୍ଠାରେ ମହାବିଦ୍ୟାଳୟ ଓ ଜନସେବା ସୂଚୀ ଉପଲବ୍ଧ।",
      "AISF Kendrapara ର ଅଧିକୃତ କାର୍ଯ୍ୟାଳୟ ଠିକଣା, ଫୋନ ନମ୍ବର ଓ ବର୍ତ୍ତମାନର Office Bearers ଏହି preview ରେ ପ୍ରକାଶ କରାଯାଇନାହିଁ, କାରଣ ସେଗୁଡ଼ିକ ସ୍ୱାଧୀନ ଭାବେ ଯାଞ୍ଚ ହୋଇନାହିଁ।",
    ],
    verified: true,
  },
];

export type Notice = {
  slug: string;
  title: string;
  date: string;
  category: string;
  pinned: boolean;
  status: "Public" | "Sample";
  summary: string;
  body: string;
};

export const notices: Notice[] = [
  {
    slug: "preview-board",
    title: "Notice Board ଖୋଲାଯାଇଛି — Preview",
    date: "2026-12-02",
    category: "Announcement",
    pinned: true,
    status: "Sample",
    summary: "ଏହି Notice ଗୁଡ଼ିକ Website ର କାର୍ଯ୍ୟପ୍ରଣାଳୀ ଦେଖାଇବା ପାଇଁ ସ୍ଥାନୀୟ ନମୁନା। ଏଗୁଡ଼ିକ ଅଧିକୃତ ପରିପତ୍ର ନୁହେଁ।",
    body: "ଯେତେବେଳେ ଜିଲ୍ଲା Committee ଅଧିକୃତ PDF ଦେବ, ସେଗୁଡ଼ିକ Download Centre ରେ ଯୋଡ଼ାଯିବ। ଏବେ କୌଣସି Confidential ଦଲିଲ ରଖାଯାଇନାହିଁ।",
  },
  {
    slug: "how-to-read",
    title: "Notice କିପରି ପଢ଼ିବେ",
    date: "2026-11-20",
    category: "Guide",
    pinned: false,
    status: "Public",
    summary: "ତାରିଖ, ବର୍ଗ ଓ ସ୍ଥିତି ଦେଖି ବିଷୟ ବାଛନ୍ତୁ। Sample ଚିହ୍ନ ଥିଲେ ଏହା ପ୍ରଦର୍ଶନ ମାତ୍ର।",
    body: "Search ବାକ୍ସରେ ଶବ୍ଦ ଲେଖନ୍ତୁ। Category ଫିଲ୍ଟରରେ Meeting, Event କିମ୍ବା Membership ବାଛନ୍ତୁ। ବିସ୍ତୃତ ପୃଷ୍ଠାରେ ସମ୍ପୂର୍ଣ୍ଣ ବର୍ଣ୍ଣନା ଅଛି।",
  },
  {
    slug: "membership-enquiry-open",
    title: "Membership Enquiry — ପ୍ରଦର୍ଶନ ଫର୍ମ",
    date: "2026-11-02",
    category: "Membership",
    pinned: false,
    status: "Sample",
    summary: "Join ପୃଷ୍ଠାର ଫର୍ମ କେବଳ ଇଣ୍ଟରଫେସ ପରୀକ୍ଷା। ଏହା ଆବେଦନ ଗ୍ରହଣ କରେ ନାହିଁ।",
    body: "ଫର୍ମ ଭରିଲେ ଏକ ସ୍ଥାନୀୟ ନିଶ୍ଚିତକରଣ ଦେଖାଯିବ। ବାର୍ତ୍ତା ସଂଗଠନ ପାଖକୁ ପଠାଯାଏ ନାହିଁ ଏବଂ ସର୍ଭରରେ ସଞ୍ଚୟ ହୁଏ ନାହିଁ।",
  },
];

export type EventItem = {
  id: string;
  title: string;
  date: string;
  place: string;
  kind: "Note" | "Historical" | "National";
  summary: string;
  image?: string;
  source?: string;
};

export const events: EventItem[] = [
  {
    id: "founding",
    title: "AISF ପ୍ରତିଷ୍ଠା ଦିବସ (ଜାତୀୟ)",
    date: "1936-08-12",
    place: "Lucknow",
    kind: "Historical",
    summary: "ସାର୍ବଜନୀନ ଇତିହାସ ଅନୁସାରେ ପ୍ରତିଷ୍ଠା ତାରିଖ। ଏହା କେନ୍ଦ୍ରାପଡ଼ାର ଏକ ନିଶ୍ଚିତ କାର୍ଯ୍ୟକ୍ରମ ନୁହେଁ।",
    image: "https://upload.wikimedia.org/wikipedia/commons/1/12/AISF_Flag.svg",
    source: "Wikimedia Commons / Wikipedia",
  },
  {
    id: "national-conference",
    title: "AISF National Conference — ସାର୍ବଜନୀନ ଫଟୋ",
    date: "—",
    place: "India",
    kind: "National",
    summary: "Wikimedia Commons ରେ ଥିବା AISF national conference ଫଟୋ। କେନ୍ଦ୍ରାପଡ଼ା ଘଟଣା ବୋଲି ଦାବି କରାଯାଉନାହିଁ।",
    image: "https://upload.wikimedia.org/wikipedia/commons/5/56/Aisf_national_conference.jpg",
    source: "Wikimedia Commons (Public domain)",
  },
  {
    id: "long-march",
    title: "AISF–AIYF Long March — Vaikom–Kottayam",
    date: "—",
    place: "Kerala",
    kind: "National",
    summary: "Commons ରେ ନଥିଭୁକ୍ତ ଲଙ୍ଗ ମାର୍ଚ୍ଚ ଫଟୋ। ଜାତୀୟ କାର୍ଯ୍ୟକଳାପର ଉଦାହରଣ।",
    image: "https://upload.wikimedia.org/wikipedia/commons/6/69/Aisf_aiyf_long_march_vaikom_kottayam.jpg",
    source: "Wikimedia Commons (CC BY-SA 4.0)",
  },
  {
    id: "azadi-samgamam",
    title: "AISF Azadi Samgamam",
    date: "—",
    place: "India",
    kind: "National",
    summary: "Azadi Samgamam କାର୍ଯ୍ୟକ୍ରମର Commons ଫଟୋ। ସ୍ରୋତ ଓ ଲାଇସେନ୍ସ ଗ୍ୟାଲେରୀରେ।",
    image: "https://upload.wikimedia.org/wikipedia/commons/1/1d/Aisf_azadi_samgamam.jpg",
    source: "Wikimedia Commons (CC BY-SA 4.0)",
  },
  {
    id: "tkm-election",
    title: "TKM College Students' Union — AISF win",
    date: "—",
    place: "Kerala",
    kind: "National",
    summary: "କଲେଜ ୟୁନିଅନ ନିର୍ବାଚନ ସମ୍ପର୍କୀୟ Commons ଫଟୋ। କେନ୍ଦ୍ରାପଡ଼ା ଘଟଣା ନୁହେଁ।",
    image: "https://upload.wikimedia.org/wikipedia/commons/6/61/Aisf_win_in_Tkm_college_students_union_election_.jpg",
    source: "Wikimedia Commons (CC BY-SA 4.0)",
  },
  {
    id: "calendar-empty",
    title: "ଆଗାମୀ କେନ୍ଦ୍ରାପଡ଼ା କାର୍ଯ୍ୟକ୍ରମ — ଖାଲି",
    date: "2026-12-15",
    place: "Kendrapara",
    kind: "Note",
    summary: "ଅଧିକୃତ ତାରିଖ ନମିଳିବା ଯାଏଁ କାଳ୍ପନିକ ଜିଲ୍ଲା Event ଯୋଡ଼ାଯାଇନାହିଁ।",
  },
];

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

/** Real photos from Wikimedia Commons (CC / PD). Not Kendrapara-specific unless stated. */
export const gallery: GalleryItem[] = [
  {
    id: "g-flag",
    title: "AISF Flag",
    category: "Organisation",
    year: "—",
    caption: "ସାର୍ବଜନୀନ AISF ପତାକା (ଧଳା hoist, ଲାଲ ତାରା, ଲାଲ କ୍ଷେତ୍ର)।",
    src: "https://upload.wikimedia.org/wikipedia/commons/1/12/AISF_Flag.svg",
    license: "CC0",
    credit: "Wikimedia Commons — AISF Flag.svg",
  },
  {
    id: "g-conference",
    title: "National Conference",
    category: "Events",
    year: "—",
    caption: "AISF national conference — Commons ଫଟୋ।",
    src: "https://upload.wikimedia.org/wikipedia/commons/5/56/Aisf_national_conference.jpg",
    license: "Public domain",
    credit: "Wikimedia Commons — Aisf national conference.jpg",
  },
  {
    id: "g-long-march",
    title: "Long March (Vaikom–Kottayam)",
    category: "Campaigns",
    year: "—",
    caption: "AISF–AIYF long march, Kerala।",
    src: "https://upload.wikimedia.org/wikipedia/commons/6/69/Aisf_aiyf_long_march_vaikom_kottayam.jpg",
    license: "CC BY-SA 4.0",
    credit: "Wikimedia Commons — Aisf aiyf long march vaikom kottayam.jpg",
  },
  {
    id: "g-azadi",
    title: "Azadi Samgamam",
    category: "Public Programmes",
    year: "—",
    caption: "AISF Azadi Samgamam କାର୍ଯ୍ୟକ୍ରମ।",
    src: "https://upload.wikimedia.org/wikipedia/commons/1/1d/Aisf_azadi_samgamam.jpg",
    license: "CC BY-SA 4.0",
    credit: "Wikimedia Commons — Aisf azadi samgamam.jpg",
  },
  {
    id: "g-tkm",
    title: "TKM College Union",
    category: "Student Activities",
    year: "—",
    caption: "TKM College students' union — AISF win (Commons)।",
    src: "https://upload.wikimedia.org/wikipedia/commons/6/61/Aisf_win_in_Tkm_college_students_union_election_.jpg",
    license: "CC BY-SA 4.0",
    credit: "Wikimedia Commons — Aisf win in Tkm college…",
  },
];

export type VideoItem = {
  id: string;
  title: string;
  youtubeId: string;
  channel: string;
  note: string;
};

/** Public YouTube embeds — Student Action / AISF-related educational uploads. */
export const videos: VideoItem[] = [
  {
    id: "v1",
    title: "UGC March | AISF at UGC headquarters",
    youtubeId: "5_t6Tc-LCaQ",
    channel: "Student Action",
    note: "ଜାତୀୟ କାର୍ଯ୍ୟକଳାପ — YouTube ଏମ୍ବେଡ୍। କେନ୍ଦ୍ରାପଡ଼ା ଘଟଣା ନୁହେଁ।",
  },
  {
    id: "v2",
    title: "1946 Royal Indian Navy Uprising & AISF",
    youtubeId: "LDP_mqq8yVQ",
    channel: "Student Action",
    note: "ଐତିହାସିକ ବ୍ୟାଖ୍ୟା ଭିଡିଓ।",
  },
  {
    id: "v3",
    title: "Beware JNU admin | AISF campus note",
    youtubeId: "AtS2h7kwNjY",
    channel: "Student Action",
    note: "Campus democracy ସମ୍ପର୍କୀୟ କ୍ଲିପ୍।",
  },
  {
    id: "v4",
    title: "NEP 2020 & Three Language Policy",
    youtubeId: "GjeOrMgvNIg",
    channel: "Student Action",
    note: "ଶିକ୍ଷା ନୀତି ଆଲୋଚନା।",
  },
];

export const faqs = [
  { q: "ଏହି Website କ'ଣ?", a: "AISF Kendrapara ପାଇଁ ଏକ ଓଡ଼ିଆ-ପ୍ରଥମ ଡିଜିଟାଲ ମୁଖପୃଷ୍ଠା। ଏହା ଏବେ frontend preview।" },
  { q: "ଫଟୋ କେଉଁଠୁ?", a: "Gallery ର ଅଧିକାଂଶ ଫଟୋ Wikimedia Commons (CC BY-SA / Public domain / CC0) ରୁ। ପ୍ରତି ଫଟୋ ତଳେ credit ଅଛି।" },
  { q: "ଫର୍ମ ଭରିଲେ ସଦସ୍ୟତା ହୋଇଯିବ କି?", a: "ନା। ଫର୍ମ କେବଳ ପ୍ରଦର୍ଶନ। ଆବେଦନ କେଉଁଠି ପହଞ୍ଚେ ନାହିଁ।" },
  { q: "Office Bearer ନାମ କାହିଁକି ନାହିଁ?", a: "ଯାଞ୍ଚ ନହୋଇଥିବା ନାମ, ଫୋନ ଓ ଠିକଣା ଲେଖାଯାଏ ନାହିଁ।" },
  { q: "Confidential Notice କେଉଁଠି?", a: "ସାର୍ବଜନୀନ ପୃଷ୍ଠାରେ ଗୋପନୀୟ ଦଲିଲ ରଖାଯାଏ ନାହିଁ।" },
];

export const milestones = [
  { year: "1936", text: "୧୨ ଅଗଷ୍ଟ, Lucknow ରେ AISF ପ୍ରତିଷ୍ଠା।" },
  { year: "1942", text: "ସ୍ୱାଧୀନତା ଆନ୍ଦୋଳନରେ ଛାତ୍ର ଅଂଶଗ୍ରହଣ — ସାର୍ବଜନୀନ ଇତିହାସ।" },
  { year: "1958", text: "National Convention ପରେ motto: Study and Struggle।" },
  { year: "ଆଜି", text: "ଶିକ୍ଷା, ଅଧିକାର ଓ ସମାନ ସୁଯୋଗ — ଜାତୀୟ ଧାରା ଜାରି।" },
];

export const homeAbout = [
  "All India Students' Federation (AISF) ୧୯୩୬ ରୁ ଭାରତର ଛାତ୍ର ଆନ୍ଦୋଳନର ଏକ ମୁଖ୍ୟ ଧାରା। ପ୍ରତିଷ୍ଠା Lucknow ରେ; ପରିଚୟ Study and Struggle।",
  "ଏହି Website ଜାତୀୟ ଇତିହାସକୁ କେନ୍ଦ୍ରାପଡ଼ା ଜିଲ୍ଲା ପାଇଁ ଓଡ଼ିଆରେ ରଖେ। ଜିଲ୍ଲା Office Bearer, ଫୋନ ଓ କାର୍ଯ୍ୟାଳୟ ଠିକଣା ଯାଞ୍ଚ ପରେ ଯୋଡ଼ାଯିବ।",
  "ତଳେ ଥିବା ଫଟୋ ଓ ଭିଡିଓ Wikimedia Commons ଓ ସାର୍ବଜନୀନ YouTube ଚ୍ୟାନେଲରୁ। ସେଗୁଡ଼ିକ କେନ୍ଦ୍ରାପଡ଼ାର ନିଜ ଘଟଣା ବୋଲି ଦାବି କରାଯାଉନାହିଁ — ସ୍ରୋତ ସ୍ପଷ୍ଟ ରଖାଯାଇଛି।",
];
