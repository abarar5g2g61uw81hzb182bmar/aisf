import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

export type Lang = "or" | "hi" | "en";
const ORDER: Lang[] = ["or", "hi", "en"];
const STORAGE_KEY = "aisf-kdp-lang";

type Dict = Record<string, string>;

const ui: Record<Lang, Dict> = {
  or: {
    search: "ପୃଷ୍ଠା ଖୋଜନ୍ତୁ",
    menu: "ମେନୁ",
    close: "ବନ୍ଦ",
    join: "Join AISF",
    notices: "Notice",
    news: "News",
    gallery: "Gallery",
    downloads: "Download",
    pages: "ପୃଷ୍ଠା",
    policy: "ନୀତି",
    langHint: "ଭାଷା",
    ticker:
      "Notice: ଏହା ଏକ preview Website। କେନ୍ଦ୍ରାପଡ଼ା Committee ର ଅଧିକୃତ ନାମ ଓ ଫୋନ ଯାଞ୍ଚ ପରେ ଯୋଡ଼ାଯିବ। · Study and Struggle",
    heroTitle: "ଛାତ୍ରଛାତ୍ରୀଙ୍କ ସ୍ୱର।\nStudy and Struggle।",
    heroBody:
      "ଛାତ୍ରଛାତ୍ରୀଙ୍କ ଶିକ୍ଷା, ଅଧିକାର ଓ ଭବିଷ୍ୟତର ସୁରକ୍ଷା ପାଇଁ AISF ସର୍ବଦା ପ୍ରତିବଦ୍ଧ। କେନ୍ଦ୍ରାପଡ଼ା ଜିଲ୍ଲା ପାଇଁ ଏହି ଡିଜିଟାଲ ମୁଖପୃଷ୍ଠା।",
    brand: "AISF କେନ୍ଦ୍ରାପଡ଼ା",
    moreBelow: "ତଳକୁ ସ୍କ୍ରୋଲ୍ କରନ୍ତୁ",
    feeNote: "ସଦସ୍ୟତା ଫି ₹10 (demo)। ପ୍ରତି ଆବେଦନକାରୀ ପାଇଁ unique QR।",
    cardAbout: "ପରିଚୟ",
    cardAboutBody: "୧୨ ଅଗଷ୍ଟ ୧୯୩୬, Lucknow। ଭାରତର ପୁରାତନ ଛାତ୍ର ସଂଘମାନଙ୍କ ମଧ୍ୟରୁ ଗୋଟିଏ।",
    cardKdp: "କେନ୍ଦ୍ରାପଡ଼ା",
    cardKdpBody: "ଜିଲ୍ଲା ପୃଷ୍ଠା ସ୍ଥାନୀୟ ପ୍ରସଙ୍ଗ ରଖେ। ଅଯାଞ୍ଚିତ ପଦବୀ ଲେଖାଯାଏ ନାହିଁ।",
    cardRes: "ସମ୍ବଳ",
    cardResBody: "Scholarship, ଅଧିକାର ଓ ଶିକ୍ଷା ଲିଙ୍କ — ଛାତ୍ରଙ୍କ ପାଇଁ।",
    homePhotos: "କେନ୍ଦ୍ରାପଡ଼ା ଫଟୋ",
    homeVideos: "କେନ୍ଦ୍ରାପଡ଼ା ଭିଡିଓ",
    allGallery: "Gallery →",
    allVideos: "ସବୁ ଭିଡିଓ →",
    milestones: "ଐତିହାସିକ ମାଇଲଖୁଣ୍ଟ",
    seeAll: "ସବୁ →",
    morePages: "ଅଧିକ ପୃଷ୍ଠା",
    ctaTitle: "ସଂଗଠନ ସହ ଯୋଡ଼ିବାକୁ ଚାହୁଁଛନ୍ତି?",
    m1936: "୧୨ ଅଗଷ୍ଟ, Lucknow ରେ AISF ପ୍ରତିଷ୍ଠା।",
    m1942: "ସ୍ୱାଧୀନତା ଆନ୍ଦୋଳନରେ ଛାତ୍ର ଅଂଶଗ୍ରହଣ — ସାର୍ବଜନୀନ ଇତିହାସ।",
    m1958: "National Convention ପରେ motto: Study and Struggle।",
    mToday: "ଶିକ୍ଷା, ଅଧିକାର ଓ ସମାନ ସୁଯୋଗ — ଜାତୀୟ ଧାରା ଜାରି।",
    noticeBoard: "Notice Board",
    noticeIntro: "ଜିଲ୍ଲା ଛାତ୍ର ବୋର୍ଡ ନମୁନା। Sample ମାନେ official circular ନୁହେଁ।",
    galleryTitle: "Photo Gallery",
    galleryIntro: "ଫଟୋ ଫ୍ରେମ୍। National Commons ଓ unique archive slots। Homepage Kendrapara images ଏଠାରେ repeat ନୁହେଁ।",
    videoTitle: "Video Gallery",
    videoIntro: "YouTube embeds। Kendrapara-related ଓ national Student Action / AISF uploads।",
    joinTitle: "Join AISF",
    joinIntro: "କେନ୍ଦ୍ରାପଡ଼ା ଜିଲ୍ଲା membership enquiry (preview)। Real UPI ଏବେ ନାହିଁ।",
    fullName: "ପୂରା ନାମ",
    phone: "ଫୋନ",
    college: "ମହାବିଦ୍ୟାଳୟ / ବ୍ଲକ୍",
    memFee: "Membership fee",
    feeDemo: "Demo fee। Domain go-live ପରେ live UPI ଯୋଡ଼ାଯିବ।",
    consent: "ମୁଁ ବୁଝିଛି ଯେ ଏହା demo membership ଓ QR preview; ପ୍ରକୃତ payment capture ଏବେ ନାହିଁ।",
    genQr: "Generate demo QR · ₹10",
    formErr: "ନାମ, ଫୋନ ଓ ସମ୍ମତି ଯାଞ୍ଚ କରନ୍ତୁ।",
    yourId: "ଆପଣଙ୍କ unique demo membership id",
    qrHint: "Scan demo payload ଦେଖାଏ। ପୁଣି submit କଲେ ନୂଆ QR।",
    aboutTitle: "About AISF",
    aboutLede: "All India Students' Federation — ପଢ଼ୁଥିବା ପିଢ଼ିର ପୁରୁଣା ମଞ୍ଚ। ଏହି ପୃଷ୍ଠା ସଂଗଠନକୁ ଓଡ଼ିଆରେ ବୁଝାଏ।",
    aboutP1:
      "AISF ୧୨ ଅଗଷ୍ଟ ୧୯୩୬ ରେ Lucknow ରେ ପ୍ରତିଷ୍ଠିତ। ସାର୍ବଜନୀନ ଇତିହାସ ଅନୁସାରେ ଏହା ସ୍ୱାଧୀନତା ଆନ୍ଦୋଳନ ସହ ଯୋଡ଼ି ଥିବା ଛାତ୍ର ମଞ୍ଚ।",
    aboutP2: "ପରିଚୟ: Study and Struggle। ପଢ଼ିବା, ପ୍ରଶ୍ନ କରିବା, ଶିକ୍ଷା ଓ ଅଧିକାର ପାଇଁ ସଂଗଠିତ ହେବା।",
    aboutP3:
      "ଏହି Website ଜାତୀୟ ପରିଚୟକୁ କେନ୍ଦ୍ରାପଡ଼ା ଜିଲ୍ଲା ପାଇଁ ରଖେ। ଯାଞ୍ଚ ନହୋଇଥିବା ନାମ/ଫୋନ ଏଠାରେ ନାହିଁ।",
    histTitle: "History of AISF",
    histLede: "୧୯୩୬ ରୁ ଚାଲିଥିବା ଜାତୀୟ ଧାରା। ଏହା କେନ୍ଦ୍ରାପଡ଼ାର ବର୍ଷପଞ୍ଜି ନୁହେଁ।",
    histP1: "୧୨ ଅଗଷ୍ଟ ୧୯୩୬, Lucknow। ଛାତ୍ରଛାତ୍ରୀଙ୍କ ଏକ ସଂଘୀୟ ମଞ୍ଚ ଗଢ଼ାଗଲା।",
    histP2: "Study and Struggle ଆଜି ମଧ୍ୟ ପରିଚୟ। ଜିଲ୍ଲା ରିପୋର୍ଟ ଅଲଗା ଅଧ୍ୟାୟ।",
    kdpTitle: "AISF Kendrapara",
    kdpLede: "କେନ୍ଦ୍ରାପଡ଼ା ଜିଲ୍ଲା ପାଇଁ ସଂଗଠନର ଡିଜିଟାଲ ଘର।",
    kdpP1: "କେନ୍ଦ୍ରାପଡ଼ା ଓଡ଼ିଶାର ପୂର୍ବ ଉପକୂଳ ଜିଲ୍ଲା। ଚାଷ, ନଦୀ ଓ କଲେଜ ଏଠାର ଜୀବନର ଅଂଶ।",
    kdpP2: "କାର୍ଯ୍ୟାଳୟ ଫୋନ ଓ ପଦବୀ ଯାଞ୍ଚ ପରେ ଯୋଡ଼ାଯିବ। ଖାଲି ରଖିବା ଭୁଲ ନମ୍ବରଠାରୁ ଭଲ।",
    linkCommittee: "Committee",
    linkLeadership: "Leadership",
    linkDownloads: "Downloads",
    linkScholarships: "Scholarships",
    linkRights: "Student Rights",
    linkLinks: "Important Links",
    linkFaq: "FAQ",
  },
  hi: {
    search: "पेज खोजें",
    menu: "मेनू",
    close: "बंद",
    join: "Join AISF",
    notices: "Notice",
    news: "News",
    gallery: "Gallery",
    downloads: "Download",
    pages: "पेज",
    policy: "नीति",
    langHint: "भाषा",
    ticker:
      "Notice: यह एक preview Website है। Kendrapara Committee के आधिकारिक नाम और फोन जाँच के बाद जोड़े जाएंगे। · Study and Struggle",
    heroTitle: "छात्र-छात्राओं की आवाज़।\nStudy and Struggle।",
    heroBody: "शिक्षा, अधिकार और भविष्य की सुरक्षा के लिए AISF प्रतिबद्ध है। यह डिजिटल मंच Kendrapara जिले के लिए है।",
    brand: "AISF केंद्रापाड़ा",
    moreBelow: "नीचे और मेनू",
    feeNote: "सदस्यता शुल्क ₹10 (demo)। हर आवेदक के लिए unique QR।",
    cardAbout: "परिचय",
    cardAboutBody: "12 अगस्त 1936, Lucknow। भारत के पुराने छात्र संगठनों में से एक।",
    cardKdp: "केंद्रापाड़ा",
    cardKdpBody: "जिला पृष्ठ स्थानीय प्रसंग रखता है। बिना जाँच पदनाम नहीं लिखे जाते।",
    cardRes: "संसाधन",
    cardResBody: "Scholarship, अधिकार और शिक्षा लिंक — छात्रों के लिए।",
    homePhotos: "केंद्रापाड़ा फोटो",
    homeVideos: "केंद्रापाड़ा वीडियो",
    allGallery: "Gallery →",
    allVideos: "सभी वीडियो →",
    milestones: "ऐतिहासिक मील के पत्थर",
    seeAll: "सभी →",
    morePages: "और पेज",
    ctaTitle: "संगठन से जुड़ना चाहते हैं?",
    m1936: "12 अगस्त, Lucknow में AISF की स्थापना।",
    m1942: "स्वतंत्रता आंदोलन में छात्र भागीदारी — सार्वजनिक इतिहास।",
    m1958: "National Convention के बाद motto: Study and Struggle।",
    mToday: "शिक्षा, अधिकार और समान अवसर — राष्ट्रीय धारा जारी।",
    noticeBoard: "Notice Board",
    noticeIntro: "जिला छात्र बोर्ड के नमूने। Sample का अर्थ official circular नहीं।",
    galleryTitle: "Photo Gallery",
    galleryIntro: "फोटो फ्रेम। National Commons और unique archive slots। Homepage की Kendrapara images यहाँ दोहराई नहीं गईं।",
    videoTitle: "Video Gallery",
    videoIntro: "YouTube embeds। Kendrapara-related और national Student Action / AISF uploads।",
    joinTitle: "Join AISF",
    joinIntro: "केंद्रापाड़ा जिला membership enquiry (preview)। अभी real UPI नहीं।",
    fullName: "पूरा नाम",
    phone: "फोन",
    college: "महाविद्यालय / ब्लॉक",
    memFee: "Membership fee",
    feeDemo: "Demo fee। Domain go-live के बाद live UPI जुड़ेगा।",
    consent: "मैं समझता/समझती हूँ कि यह demo membership और QR preview है; वास्तविक payment अभी नहीं।",
    genQr: "Generate demo QR · ₹10",
    formErr: "नाम, फोन और सहमति जाँचें।",
    yourId: "आपका unique demo membership id",
    qrHint: "Scan demo payload दिखाता है। फिर submit करें तो नया QR।",
    aboutTitle: "About AISF",
    aboutLede: "All India Students' Federation — पढ़ती पीढ़ी का पुराना मंच। यह पृष्ठ संगठन को सरल भाषा में समझाता है।",
    aboutP1: "AISF 12 अगस्त 1936 को Lucknow में स्थापित हुई। सार्वजनिक इतिहास के अनुसार यह स्वतंत्रता आंदोलन से जुड़ा छात्र मंच है।",
    aboutP2: "परिचय: Study and Struggle। पढ़ना, प्रश्न करना, शिक्षा और अधिकार के लिए संगठित होना।",
    aboutP3: "यह Website राष्ट्रीय परिचय को केंद्रापाड़ा जिले के लिए रखती है। बिना जाँच नाम/फोन यहाँ नहीं हैं।",
    histTitle: "History of AISF",
    histLede: "1936 से चलती राष्ट्रीय धारा। यह केंद्रापाड़ा की साल-तालिका नहीं।",
    histP1: "12 अगस्त 1936, Lucknow। छात्रों का एक संघीय मंच बना।",
    histP2: "Study and Struggle आज भी परिचय है। जिला रिपोर्ट अलग अध्याय है।",
    kdpTitle: "AISF Kendrapara",
    kdpLede: "केंद्रापाड़ा जिले के लिए संगठन का डिजिटल घर।",
    kdpP1: "केंद्रापाड़ा ओडिशा का पूर्वी तटीय जिला है। खेती, नदी और कॉलेज यहाँ की ज़िंदगी का हिस्सा हैं।",
    kdpP2: "कार्यालय फोन और पद जाँच के बाद जोड़े जाएंगे। खाली रखना गलत नंबर से बेहतर है।",
    linkCommittee: "Committee",
    linkLeadership: "Leadership",
    linkDownloads: "Downloads",
    linkScholarships: "Scholarships",
    linkRights: "Student Rights",
    linkLinks: "Important Links",
    linkFaq: "FAQ",
  },
  en: {
    search: "Search pages",
    menu: "Menu",
    close: "Close",
    join: "Join AISF",
    notices: "Notices",
    news: "News",
    gallery: "Gallery",
    downloads: "Downloads",
    pages: "Pages",
    policy: "Policy",
    langHint: "Language",
    ticker:
      "Notice: This is a preview website. Verified Kendrapara committee contacts will be added after confirmation. · Study and Struggle",
    heroTitle: "The students' voice.\nStudy and Struggle.",
    heroBody:
      "AISF stands for education, rights and a secure future for students. This digital home is for Kendrapara district.",
    brand: "AISF Kendrapara",
    moreBelow: "Scroll for more",
    feeNote: "Membership fee ₹10 (demo). Unique QR for each applicant.",
    cardAbout: "About",
    cardAboutBody: "12 August 1936, Lucknow. One of India’s oldest student federations.",
    cardKdp: "Kendrapara",
    cardKdpBody: "The district page keeps local context. Unverified posts are not listed.",
    cardRes: "Resources",
    cardResBody: "Scholarships, rights and education links for students.",
    homePhotos: "Kendrapara photos",
    homeVideos: "Kendrapara video",
    allGallery: "Gallery →",
    allVideos: "All videos →",
    milestones: "Historical milestones",
    seeAll: "See all →",
    morePages: "More pages",
    ctaTitle: "Want to connect with the organisation?",
    m1936: "AISF founded on 12 August in Lucknow.",
    m1942: "Student participation in the freedom movement — public history.",
    m1958: "After the National Convention, motto: Study and Struggle.",
    mToday: "Education, rights and equal opportunity — the national thread continues.",
    noticeBoard: "Notice Board",
    noticeIntro: "Sample district student board entries. Sample does not mean an official circular.",
    galleryTitle: "Photo Gallery",
    galleryIntro: "Photo frames: national Commons images and unique archive slots. Homepage Kendrapara images are not repeated here.",
    videoTitle: "Video Gallery",
    videoIntro: "YouTube embeds: Kendrapara-related and national Student Action / AISF uploads.",
    joinTitle: "Join AISF",
    joinIntro: "Kendrapara district membership enquiry (preview). No live UPI yet.",
    fullName: "Full name",
    phone: "Phone",
    college: "College / block",
    memFee: "Membership fee",
    feeDemo: "Demo fee. Live UPI will be added after domain go-live.",
    consent: "I understand this is a demo membership and QR preview; no real payment is captured yet.",
    genQr: "Generate demo QR · ₹10",
    formErr: "Check name, phone and consent.",
    yourId: "Your unique demo membership id",
    qrHint: "Scan shows a demo payload. Submit again for a new QR.",
    aboutTitle: "About AISF",
    aboutLede: "All India Students' Federation — one of the older platforms of the student generation. This page explains the organisation clearly.",
    aboutP1:
      "AISF was founded on 12 August 1936 in Lucknow. Public history records it as a student platform linked to the freedom movement.",
    aboutP2: "Identity: Study and Struggle — study, question, and organise for education and rights.",
    aboutP3:
      "This website keeps the national identity for Kendrapara district. Unverified names and phone numbers are not published here.",
    histTitle: "History of AISF",
    histLede: "A national thread since 1936. This is not a Kendrapara yearbook.",
    histP1: "12 August 1936, Lucknow. A federal student platform was formed.",
    histP2: "Study and Struggle remains the identity. District reports are a separate chapter.",
    kdpTitle: "AISF Kendrapara",
    kdpLede: "The organisation’s digital home for Kendrapara district.",
    kdpP1: "Kendrapara is a coastal district of Odisha. Farming, rivers and colleges shape local life.",
    kdpP2: "Office phones and posts will be added after verification. Leaving blanks is better than wrong numbers.",
    linkCommittee: "Committee",
    linkLeadership: "Leadership",
    linkDownloads: "Downloads",
    linkScholarships: "Scholarships",
    linkRights: "Student Rights",
    linkLinks: "Important Links",
    linkFaq: "FAQ",
  },
};

type Ctx = {
  lang: Lang;
  t: (key: string) => string;
  cycleLang: () => void;
  label: string;
};

const I18nContext = createContext<Ctx | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("or");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY) as Lang | null;
      if (saved && ORDER.includes(saved)) setLang(saved);
    } catch {
      /* ignore */
    }
  }, []);

  const cycleLang = useCallback(() => {
    setLang((cur) => {
      const next = ORDER[(ORDER.indexOf(cur) + 1) % ORDER.length];
      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch {
        /* ignore */
      }
      if (typeof document !== "undefined") {
        document.documentElement.lang = next === "or" ? "or" : next;
      }
      return next;
    });
  }, []);

  const value = useMemo<Ctx>(
    () => ({
      lang,
      t: (key) => ui[lang][key] ?? ui.or[key] ?? key,
      cycleLang,
      label: lang === "or" ? "ଓଡ଼ିଆ" : lang === "hi" ? "हिन्दी" : "EN",
    }),
    [lang, cycleLang],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n outside provider");
  return ctx;
}

/** Pick a string for the active language from a trilingual object. */
export function pickL<
  T extends { or: string; hi: string; en: string },
>(lang: Lang, row: T): string {
  return row[lang] ?? row.or;
}
