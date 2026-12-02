import { Link, useRouterState } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { Menu, Search, X } from "lucide-react";
import { useMemo, useState } from "react";
import { joinLinks, nav } from "@/data/site";

export function FlagMark({ className = "h-10 w-14" }: { className?: string }) {
  return (
    <svg viewBox="0 0 140 90" className={className} aria-hidden>
      <rect width="140" height="90" fill="#d50000" />
      <rect width="36" height="90" fill="#fff" />
      <polygon points="18,10 21.2,18.4 30,18.8 23.2,24.4 25.6,33 18,28.2 10.4,33 12.8,24.4 6,18.8 14.8,18.4" fill="#d50000" />
      <text x="18" y="48" textAnchor="middle" fill="#101010" fontSize="7" fontFamily="Georgia, serif" fontWeight="700">A</text>
      <text x="18" y="58" textAnchor="middle" fill="#101010" fontSize="7" fontFamily="Georgia, serif" fontWeight="700">I</text>
      <text x="18" y="68" textAnchor="middle" fill="#101010" fontSize="7" fontFamily="Georgia, serif" fontWeight="700">S</text>
      <text x="18" y="78" textAnchor="middle" fill="#101010" fontSize="7" fontFamily="Georgia, serif" fontWeight="700">F</text>
    </svg>
  );
}

export function WavingFlag() {
  return (
    <div className="relative mx-auto w-full max-w-xl">
      <div className="flag-cloth origin-left shadow-2xl" style={{ filter: "drop-shadow(12px 18px 18px rgba(0,0,0,.45))" }}>
        <svg viewBox="0 0 640 400" className="w-full" role="img" aria-label="AISF ପତାକା">
          <defs>
            <linearGradient id="cloth" x1="0" x2="1">
              <stop offset="0" stopColor="#fff" />
              <stop offset="0.18" stopColor="#f2f2f2" />
              <stop offset="0.22" stopColor="#c40000" />
              <stop offset="0.55" stopColor="#d50000" />
              <stop offset="1" stopColor="#8e0000" />
            </linearGradient>
          </defs>
          <rect width="640" height="400" fill="url(#cloth)" />
          <rect width="150" height="400" fill="#f7f7f7" />
          <polygon points="75,36 90,78 136,80 100,108 114,154 75,128 36,154 50,108 14,80 60,78" fill="#d50000" />
          {["A", "I", "S", "F"].map((ch, i) => (
            <text key={ch} x="75" y={200 + i * 36} textAnchor="middle" fontSize="28" fontFamily="Georgia, serif" fontWeight="700" fill="#101010">{ch}</text>
          ))}
          <path className="fold" d="M220 0 C260 80 200 140 240 200 C280 260 210 320 250 400 L640 400 L640 0 Z" fill="#000" opacity="0.18" />
          <path className="fold" d="M360 0 C400 90 340 160 390 230 C430 290 360 340 400 400 L520 400 L500 0 Z" fill="#fff" opacity="0.08" />
        </svg>
      </div>
      <p className="mt-3 text-center text-sm text-white/70">ଲାଲ କ୍ଷେତ୍ର · ଧଳା hoist ପଟି · ଲାଲ ତାରା · AISF</p>
    </div>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const path = useRouterState({ select: (s) => s.location.pathname });
  const results = useMemo(() => {
    const query = q.trim().toLowerCase();
    if (query.length < 1) return [];
    return nav.flatMap((g) => g.items).concat(joinLinks).filter((i) => i.label.toLowerCase().includes(query)).slice(0, 6);
  }, [q]);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-charcoal text-white">
      <div className="bg-primary text-white">
        <div className="overflow-hidden">
          <div className="ticker-track py-1.5 text-sm">
            {[0, 1].map((n) => (
              <span key={n} className="px-8">
                Notice: ଏହା ଏକ preview Website। କେନ୍ଦ୍ରାପଡ଼ା Committee ର ଅଧିକୃତ ନାମ ଓ ଫୋନ ଯାଞ୍ଚ ପରେ ଯୋଡ଼ାଯିବ। · Study and Struggle · ୧୨ ଅଗଷ୍ଟ ୧୯୩୬
              </span>
            ))}
          </div>
        </div>
      </div>
      <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3">
        <Link to="/" className="flex items-center gap-3">
          <FlagMark />
          <span className="leading-tight">
            <span className="block text-xs tracking-[0.18em] text-white/60">ALL INDIA STUDENTS' FEDERATION</span>
            <span className="block text-base font-semibold">AISF କେନ୍ଦ୍ରାପଡ଼ା</span>
          </span>
        </Link>
        <nav className="ml-auto hidden items-center gap-1 lg:flex" aria-label="ମୁଖ୍ୟ">
          {nav.map((g) => (
            <div key={g.label} className="group relative">
              <button className="px-2 py-2 text-sm text-white/85" type="button">{g.label}</button>
              <div className="invisible absolute left-0 top-full z-50 min-w-56 border border-white/10 bg-charcoal p-2 opacity-0 shadow-xl transition group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                {g.items.map((item) => (
                  <Link key={item.to} to={item.to} className={`block px-3 py-2 text-sm hover:bg-white/10 ${path === item.to ? "text-primary" : ""}`}>
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </nav>
        <button type="button" className="ml-auto grid h-11 w-11 place-items-center lg:ml-2" aria-label="Search" onClick={() => setSearchOpen((v) => !v)}>
          <Search size={18} />
        </button>
        <Link to="/join" className="hidden bg-primary px-3 py-2 text-sm font-semibold lg:inline">Join AISF</Link>
        <button type="button" className="grid h-11 w-11 place-items-center lg:hidden" aria-label="ମେନୁ" onClick={() => setOpen(true)}>
          <Menu />
        </button>
      </div>
      {searchOpen && (
        <div className="border-t border-white/10 px-4 py-3">
          <label className="mx-auto block max-w-6xl text-sm">
            ପୃଷ୍ଠା ଖୋଜନ୍ତୁ
            <input value={q} onChange={(e) => setQ(e.target.value)} className="mt-1 w-full bg-white px-3 py-2 text-ink" />
          </label>
          <ul className="mx-auto max-w-6xl">
            {results.map((r) => (
              <li key={r.to}><Link to={r.to} className="block py-2 text-sm underline" onClick={() => setSearchOpen(false)}>{r.label}</Link></li>
            ))}
          </ul>
        </div>
      )}
      {open && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-charcoal text-white lg:hidden">
          <div className="flex items-center justify-between px-4 py-3">
            <span className="font-semibold">ମେନୁ</span>
            <button type="button" className="grid h-11 w-11 place-items-center" aria-label="ବନ୍ଦ" onClick={() => setOpen(false)}><X /></button>
          </div>
          <div className="space-y-6 px-4 pb-16">
            {nav.map((g) => (
              <div key={g.label}>
                <p className="text-xs tracking-widest text-white/50">{g.label}</p>
                {g.items.map((item) => (
                  <Link key={item.to} to={item.to} className="block py-2 text-lg" onClick={() => setOpen(false)}>{item.label}</Link>
                ))}
              </div>
            ))}
            {joinLinks.map((item) => (
              <Link key={item.to} to={item.to} className="block py-2 text-lg text-primary" onClick={() => setOpen(false)}>{item.label}</Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}

export function Footer() {
  return (
    <footer className="bg-charcoal text-white">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:grid-cols-3">
        <div>
          <FlagMark className="h-12 w-16" />
          <p className="mt-3 text-sm text-white/70">ଛାତ୍ରଛାତ୍ରୀଙ୍କ ଶିକ୍ଷା, ଅଧିକାର ଓ ଭବିଷ୍ୟତର ସୁରକ୍ଷା ପାଇଁ AISF ସର୍ବଦା ପ୍ରତିବଦ୍ଧ।</p>
        </div>
        <div className="text-sm">
          <p className="font-semibold">ପୃଷ୍ଠା</p>
          <Link to="/notices" className="mt-2 block text-white/75">Notice</Link>
          <Link to="/news" className="block text-white/75">News</Link>
          <Link to="/gallery" className="block text-white/75">Gallery</Link>
          <Link to="/downloads" className="block text-white/75">Download</Link>
        </div>
        <div className="text-sm">
          <p className="font-semibold">ନୀତି</p>
          <Link to="/privacy" className="mt-2 block text-white/75">Privacy Policy</Link>
          <Link to="/terms" className="block text-white/75">Terms</Link>
          <Link to="/disclaimer" className="block text-white/75">Disclaimer</Link>
          <Link to="/copyright" className="block text-white/75">Copyright</Link>
        </div>
      </div>
      <p className="border-t border-white/10 py-4 text-center text-xs tracking-wide text-white/45">Preview - Developed by Abrar</p>
    </footer>
  );
}

export function Shell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-bg text-ink">
      <Header />
      {children}
      <Footer />
    </div>
  );
}

export function Page({
  title,
  kicker,
  lede,
  children,
}: {
  title: string;
  kicker?: string;
  lede: string;
  children: ReactNode;
}) {
  return (
    <Shell>
      <main className="mx-auto max-w-3xl px-4 py-10">
        {kicker && <p className="text-xs tracking-[0.2em] text-deep">{kicker}</p>}
        <h1 className="mt-2 text-3xl font-semibold leading-tight sm:text-4xl">{title}</h1>
        <p className="mt-4 text-lg text-muted">{lede}</p>
        <div className="mt-8 space-y-4 text-base leading-relaxed">{children}</div>
      </main>
    </Shell>
  );
}
