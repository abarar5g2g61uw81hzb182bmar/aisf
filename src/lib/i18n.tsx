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
    ticker: "Notice: ଏହା ଏକ preview Website। କେନ୍ଦ୍ରାପଡ଼ା Committee ର ଅଧିକୃତ ନାମ ଓ ଫୋନ ଯାଞ୍ଚ ପରେ ଯୋଡ଼ାଯିବ। · Study and Struggle",
    heroTitle: "ଛାତ୍ରଛାତ୍ରୀଙ୍କ ସ୍ୱର।\nStudy and Struggle।",
    heroBody:
      "ଛାତ୍ରଛାତ୍ରୀଙ୍କ ଶିକ୍ଷା, ଅଧିକାର ଓ ଭବିଷ୍ୟତର ସୁରକ୍ଷା ପାଇଁ AISF ସର୍ବଦା ପ୍ରତିବଦ୍ଧ। କେନ୍ଦ୍ରାପଡ଼ା ଜିଲ୍ଲା ପାଇଁ ଏହି ଡିଜିଟାଲ ମୁଖପୃଷ୍ଠା।",
    brand: "AISF କେନ୍ଦ୍ରାପଡ଼ା",
    moreBelow: "ତଳକୁ ସ୍କ୍ରୋଲ୍ କରନ୍ତୁ",
    feeNote: "ସଦସ୍ୟତା ଫି ₹10 (demo)। ପ୍ରତି ଆବେଦନକାରୀ ପାଇଁ unique QR।",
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
    ticker: "Notice: यह एक preview Website है। Kendrapara Committee के आधिकारिक नाम और फोन जाँच के बाद जोड़े जाएंगे। · Study and Struggle",
    heroTitle: "छात्र-छात्राओं की आवाज़।\nStudy and Struggle।",
    heroBody:
      "शिक्षा, अधिकार और भविष्य की सुरक्षा के लिए AISF प्रतिबद्ध है। यह डिजिटल मंच Kendrapara जिले के लिए है।",
    brand: "AISF କେନ୍ଦ୍ରାପଡ଼ା",
    moreBelow: "नीचे और मेनू",
    feeNote: "सदस्यता शुल्क ₹10 (demo)। हर आवेदक के लिए unique QR।",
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
    ticker: "Notice: This is a preview website. Verified Kendrapara committee contacts will be added after confirmation. · Study and Struggle",
    heroTitle: "The students' voice.\nStudy and Struggle.",
    heroBody:
      "AISF stands for education, rights and a secure future for students. This digital home is for Kendrapara district.",
    brand: "AISF Kendrapara",
    moreBelow: "Scroll for more",
    feeNote: "Membership fee ₹10 (demo). Unique QR for each applicant.",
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
