import { Link, useRouterState } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { Menu, Search, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { joinLinks, nav } from "@/data/site";

export function FlagMark({ className = "h-10 w-14" }: { className?: string }) {
  return (
    <svg viewBox="0 0 140 90" className={className} aria-hidden>
      <rect width="140" height="90" fill="#d50000" />
      <rect width="36" height="90" fill="#ffffff" />
      <polygon points="18,10 21.2,18.4 30,18.8 23.2,24.4 25.6,33 18,28.2 10.4,33 12.8,24.4 6,18.8 14.8,18.4" fill="#d50000" />
      <text x="18" y="48" textAnchor="middle" fill="#101010" fontSize="7" fontFamily="Georgia, serif" fontWeight="700">A</text>
      <text x="18" y="58" textAnchor="middle" fill="#101010" fontSize="7" fontFamily="Georgia, serif" fontWeight="700">I</text>
      <text x="18" y="68" textAnchor="middle" fill="#101010" fontSize="7" fontFamily="Georgia, serif" fontWeight="700">S</text>
      <text x="18" y="78" textAnchor="middle" fill="#101010" fontSize="7" fontFamily="Georgia, serif" fontWeight="700">F</text>
    </svg>
  );
}

/** Real AISF colours only: red field, white hoist, red star, black AISF. Cloth wave via canvas mesh. */
export function WavingFlag() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduced = useRef(false);

  useEffect(() => {
    reduced.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const W = 640;
    const H = 360;
    canvas.width = W;
    canvas.height = H;

    const cols = 28;
    const rows = 16;
    let t = 0;
    let raf = 0;

    function drawStar(cx: number, cy: number, r: number, color: string) {
      ctx!.beginPath();
      for (let i = 0; i < 5; i++) {
        const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5;
        const b = a + Math.PI / 5;
        const x1 = cx + Math.cos(a) * r;
        const y1 = cy + Math.sin(a) * r;
        const x2 = cx + Math.cos(b) * (r * 0.4);
        const y2 = cy + Math.sin(b) * (r * 0.4);
        if (i === 0) ctx!.moveTo(x1, y1);
        else ctx!.lineTo(x1, y1);
        ctx!.lineTo(x2, y2);
      }
      ctx!.closePath();
      ctx!.fillStyle = color;
      ctx!.fill();
    }

    function paint() {
      t += reduced.current ? 0 : 0.045;
      ctx!.clearRect(0, 0, W, H);

      const marginX = 28;
      const marginY = 28;
      const flagW = W - marginX - 20;
      const flagH = H - marginY * 2;
      const hoistW = flagW * 0.22;

      // Draw as vertical strips with progressive wave (cloth feel)
      const strips = 48;
      for (let s = 0; s < strips; s++) {
        const u = s / (strips - 1);
        const x0 = marginX + u * flagW;
        const amp = 10 + u * 22;
        const phase = t * 2.2 + u * 4.2;
        const wave = Math.sin(phase) * amp;
        const wave2 = Math.sin(phase * 1.7 + 0.8) * (amp * 0.35);
        const x = x0 + wave * 0.15;

        // Colour: solid white hoist, solid red field — no gradient fake colours
        const isHoist = x0 - marginX < hoistW;
        ctx!.fillStyle = isHoist ? "#ffffff" : "#d50000";

        const stripW = flagW / strips + 1.2;
        ctx!.beginPath();
        ctx!.moveTo(x, marginY + wave2 * 0.2);
        ctx!.lineTo(x + stripW, marginY + wave2 * 0.2);
        ctx!.lineTo(x + stripW + wave * 0.08, marginY + flagH + wave2 * 0.35);
        ctx!.lineTo(x + wave * 0.08, marginY + flagH + wave2 * 0.35);
        ctx!.closePath();
        ctx!.fill();

        // Soft cloth shade only on red (darken slightly in troughs)
        if (!isHoist) {
          const shade = 0.08 + 0.12 * (0.5 + 0.5 * Math.sin(phase + 1));
          ctx!.fillStyle = `rgba(0,0,0,${shade})`;
          ctx!.fill();
        }
      }

      // Star + AISF on hoist — follow mild wave of hoist centre
      const hoistCentreX = marginX + hoistW * 0.5;
      const hoistPhase = t * 2.2 + 0.15 * 4.2;
      const hoistWave = Math.sin(hoistPhase) * 4;
      const sx = hoistCentreX + hoistWave * 0.3;
      const sy = marginY + flagH * 0.18;
      drawStar(sx, sy, 22, "#d50000");

      ctx!.fillStyle = "#101010";
      ctx!.font = "bold 22px Georgia, serif";
      ctx!.textAlign = "center";
      const letters = ["A", "I", "S", "F"];
      letters.forEach((ch, i) => {
        const ly = marginY + flagH * 0.42 + i * 28 + Math.sin(hoistPhase + i * 0.2) * 1.5;
        ctx!.fillText(ch, sx, ly);
      });

      // Soft ground shadow under free end
      ctx!.fillStyle = "rgba(0,0,0,0.18)";
      ctx!.beginPath();
      ctx!.ellipse(marginX + flagW * 0.72, H - 18, flagW * 0.28, 10, 0, 0, Math.PI * 2);
      ctx!.fill();

      raf = requestAnimationFrame(paint);
    }

    paint();
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div className="flag-stage anim-fade-up anim-delay-2 relative mx-auto w-full max-w-xl p-3 sm:p-4">
      <div className="flag-pole" aria-hidden />
      <canvas
        ref={canvasRef}
        className="flag-wave-canvas"
        role="img"
        aria-label="AISF ପତାକା — ଲାଲ କ୍ଷେତ୍ର, ଧଳା hoist, ଲାଲ ତାରା"
      />
      <p className="mt-2 text-center text-xs tracking-wide text-white/55">
        ଲାଲ କ୍ଷେତ୍ର · ଧଳା hoist · ଲାଲ ତାରା · AISF
      </p>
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
    <header className="sticky top-0 z-40 border-b border-white/10 glass-nav text-white">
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
              <div className="invisible absolute left-0 top-full z-50 min-w-56 rounded-lg border border-white/10 bg-charcoal/95 p-2 opacity-0 shadow-xl backdrop-blur-md transition group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                {g.items.map((item) => (
                  <Link key={item.to} to={item.to} className={`block rounded-md px-3 py-2 text-sm hover:bg-white/10 ${path === item.to ? "text-primary" : ""}`}>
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
        <Link to="/join" className="hidden rounded-md bg-primary px-3 py-2 text-sm font-semibold lg:inline">Join AISF</Link>
        <button type="button" className="grid h-11 w-11 place-items-center lg:hidden" aria-label="ମେନୁ" onClick={() => setOpen(true)}>
          <Menu />
        </button>
      </div>
      {searchOpen && (
        <div className="border-t border-white/10 px-4 py-3">
          <label className="mx-auto block max-w-6xl text-sm">
            ପୃଷ୍ଠା ଖୋଜନ୍ତୁ
            <input value={q} onChange={(e) => setQ(e.target.value)} className="mt-1 w-full rounded-md bg-white px-3 py-2 text-ink" />
          </label>
          <ul className="mx-auto max-w-6xl">
            {results.map((r) => (
              <li key={r.to}><Link to={r.to} className="block py-2 text-sm underline" onClick={() => setSearchOpen(false)}>{r.label}</Link></li>
            ))}
          </ul>
        </div>
      )}
      {open && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-charcoal/95 text-white backdrop-blur-md lg:hidden">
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
      <main className="mx-auto max-w-3xl px-4 py-10 anim-fade-up">
        {kicker && <p className="text-xs tracking-[0.2em] text-deep">{kicker}</p>}
        <h1 className="mt-2 text-3xl font-semibold leading-tight sm:text-4xl">{title}</h1>
        <p className="mt-4 text-lg text-muted">{lede}</p>
        <div className="mt-8 space-y-4 text-base leading-relaxed">{children}</div>
      </main>
    </Shell>
  );
}
