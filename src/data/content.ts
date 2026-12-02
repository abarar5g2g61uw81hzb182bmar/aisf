export type Article = {
  slug: string;
  title: string;
  date: string;
  category: string;
  source: string;
  excerpt: string;
  body: string[];
  verified: boolean;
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
  kind: "Note" | "Historical";
  summary: string;
};

export const events: EventItem[] = [
  {
    id: "founding",
    title: "AISF ପ୍ରତିଷ୍ଠା ଦିବସ (ଜାତୀୟ)",
    date: "1936-08-12",
    place: "Lucknow",
    kind: "Historical",
    summary: "ସାର୍ବଜନୀନ ଇତିହାସ ଅନୁସାରେ ପ୍ରତିଷ୍ଠା ତାରିଖ। ଏହା କେନ୍ଦ୍ରାପଡ଼ାର ଏକ ନିଶ୍ଚିତ କାର୍ଯ୍ୟକ୍ରମ ନୁହେଁ।",
  },
  {
    id: "calendar-empty",
    title: "ଆଗାମୀ ଜିଲ୍ଲା କାର୍ଯ୍ୟକ୍ରମ — ଖାଲି",
    date: "2026-12-15",
    place: "Kendrapara",
    kind: "Note",
    summary: "ଅଧିକୃତ ତାରିଖ ନମିଳିବା ଯାଏଁ କାଳ୍ପନିକ Event ଯୋଡ଼ାଯାଇନାହିଁ। Calendar ରେ କେବଳ ଚିହ୍ନିତ ନୋଟ ଦେଖାଯାଏ।",
  },
];

export type GalleryItem = {
  id: string;
  title: string;
  category: string;
  year: string;
  caption: string;
  tone: string;
};

/** Graphic plates, not photographs of real events. */
export const gallery: GalleryItem[] = [
  { id: "g1", title: "ଲାଲ ପତାକା", category: "Organisation", year: "—", caption: "AISF ପତାକା ଅନୁସାରେ ତିଆରି ଗ୍ରାଫିକ୍। ଫଟୋ ନୁହେଁ।", tone: "#d50000" },
  { id: "g2", title: "ଧଳା ପଟି ଓ ତାରା", category: "Organisation", year: "—", caption: "Hoist ପଟେ ଧଳା ପଟି, ଉପରେ ଲାଲ ତାରା।", tone: "#f4f4f4" },
  { id: "g3", title: "Study", category: "Student Activities", year: "—", caption: "ଅଧ୍ୟୟନ ପ୍ରତୀକ। କୌଣସି ବାସ୍ତବ ସଭାର ଫଟୋ ନୁହେଁ।", tone: "#191919" },
  { id: "g4", title: "Struggle", category: "Awareness Campaigns", year: "—", caption: "ଅଧିକାର ପାଇଁ ସଂଗଠନର ପ୍ରତୀକ ପ୍ଲେଟ।", tone: "#a90000" },
  { id: "g5", title: "କେନ୍ଦ୍ରାପଡ଼ା", category: "Public Programmes", year: "—", caption: "ଜିଲ୍ଲା ନାମ ପ୍ଲେଟ। କାର୍ଯ୍ୟକ୍ରମ ଫଟୋ ଯୋଡ଼ାଯାଇନାହିଁ।", tone: "#3a2a28" },
  { id: "g6", title: "Archive", category: "Historical Photos", year: "1936", caption: "୧୯୩୬ ସ୍ମାରକ ପ୍ଲେଟ। ଐତିହାସିକ ଫଟୋ ଏଠାରେ ନାହିଁ।", tone: "#101010" },
];

export const faqs = [
  { q: "ଏହି Website କ'ଣ?", a: "AISF Kendrapara ପାଇଁ ଏକ ଓଡ଼ିଆ-ପ୍ରଥମ ସରକାରୀ ଶୈଳୀର ଡିଜିଟାଲ ମୁଖପୃଷ୍ଠା। ଏହା ଏବେ frontend preview।" },
  { q: "ଫର୍ମ ଭରିଲେ ସଦସ୍ୟତା ହୋଇଯିବ କି?", a: "ନା। ଫର୍ମ କେବଳ ପ୍ରଦର୍ଶନ। ଆବେଦନ କେଉଁଠି ପହଞ୍ଚେ ନାହିଁ।" },
  { q: "Office Bearer ନାମ କାହିଁକି ନାହିଁ?", a: "ଯାଞ୍ଚ ନହୋଇଥିବା ନାମ, ଫୋନ ଓ ଠିକଣା ଲେଖାଯାଏ ନାହିଁ।" },
  { q: "Confidential Notice କେଉଁଠି?", a: "ସାର୍ବଜନୀନ ପୃଷ୍ଠାରେ ଗୋପନୀୟ ଦଲିଲ ରଖାଯାଏ ନାହିଁ।" },
];

export const milestones = [
  { year: "1936", text: "୧୨ ଅଗଷ୍ଟ, Lucknow ରେ AISF ପ୍ରତିଷ୍ଠା।" },
  { year: "1942", text: "ସ୍ୱାଧୀନତା ଆନ୍ଦୋଳନରେ ଛାତ୍ର ଅଂଶଗ୍ରହଣ — ସାର୍ବଜନୀନ ଇତିହାସ।" },
  { year: "ଆଜି", text: "ଶିକ୍ଷା, ଅଧିକାର ଓ ସମାନ ସୁଯୋଗ — Study and Struggle।" },
];
