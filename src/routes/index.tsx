import { createFileRoute, Link } from "@tanstack/react-router";
import { Shell, WavingFlag } from "@/components/site/chrome";
import { events, gallery, homeAbout, milestones, news, notices, videos } from "@/data/content";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: "AISF କେନ୍ଦ୍ରାପଡ଼ା — ମୂଳପୃଷ୍ଠା" }] }),
  component: Home,
});

function Home() {
  const photoEvents = events.filter((e) => e.image);
  return (
    <Shell>
      {/* HERO */}
      <section className="relative overflow-hidden bg-charcoal text-white">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(213,0,0,0.18),transparent_55%)]" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 md:grid-cols-2 md:py-20">
          <div>
            <p className="anim-fade-up text-xs tracking-[0.22em] text-white/55">KENDRAPARA · ODISHA · EST. 1936</p>
            <h1 className="anim-fade-up anim-delay-1 mt-3 text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">
              ଛାତ୍ରଛାତ୍ରୀଙ୍କ ସ୍ୱର।<br />Study and Struggle।
            </h1>
            <p className="anim-fade-up anim-delay-2 mt-5 max-w-lg text-lg text-white/75">
              ଛାତ୍ରଛାତ୍ରୀଙ୍କ ଶିକ୍ଷା, ଅଧିକାର ଓ ଭବିଷ୍ୟତର ସୁରକ୍ଷା ପାଇଁ AISF ସର୍ବଦା ପ୍ରତିବଦ୍ଧ।
              ଏହି ପୃଷ୍ଠାରେ ଜାତୀୟ ଇତିହାସ, ସାର୍ବଜନୀନ ଫଟୋ, Notice ଓ ଛାତ୍ର ସମ୍ବଳ — ସବୁ ଏକାଠି।
            </p>
            <div className="anim-fade-up anim-delay-3 mt-8 flex flex-wrap gap-3">
              <Link to="/notices" className="rounded-md bg-primary px-5 py-3 text-sm font-semibold shadow-lg shadow-primary/25 transition hover:brightness-110">
                Notice ଦେଖନ୍ତୁ
              </Link>
              <Link to="/gallery" className="rounded-md border border-white/25 bg-white/5 px-5 py-3 text-sm backdrop-blur-sm transition hover:bg-white/10">
                Photo Gallery
              </Link>
              <Link to="/about" className="rounded-md border border-white/15 px-5 py-3 text-sm text-white/80 transition hover:bg-white/5">
                About AISF
              </Link>
            </div>
          </div>
          <WavingFlag />
        </div>
      </section>

      {/* ABOUT BLOCK */}
      <section className="border-b border-line bg-surface">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 md:grid-cols-2">
          <div className="anim-fade-up">
            <p className="text-xs tracking-[0.2em] text-deep">ପରିଚୟ</p>
            <h2 className="mt-2 text-3xl font-semibold">AISF କ'ଣ? ଏହି ସାଇଟ୍ କ'ଣ କରେ?</h2>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-muted">
              {homeAbout.map((p) => (
                <p key={p.slice(0, 28)}>{p}</p>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/history" className="rounded-md bg-charcoal px-4 py-2.5 text-sm text-white">History</Link>
              <Link to="/kendrapara" className="rounded-md border border-line px-4 py-2.5 text-sm">Kendrapara</Link>
              <Link to="/structure" className="rounded-md border border-line px-4 py-2.5 text-sm">Structure</Link>
            </div>
          </div>
          <div className="anim-fade-up anim-delay-2 grid gap-3 sm:grid-cols-2">
            {[
              ["୧୯୩୬", "ପ୍ରତିଷ୍ଠା ବର୍ଷ", "/history"],
              ["Study", "& Struggle", "/vision"],
              ["Gallery", "Commons ଫଟୋ", "/gallery"],
              ["Resources", "ଛାତ୍ର ସମ୍ବଳ", "/resources"],
            ].map(([a, b, to]) => (
              <Link key={a} to={to} className="glass-card rounded-xl p-5">
                <p className="text-2xl font-semibold text-primary">{a}</p>
                <p className="mt-1 text-sm text-muted">{b}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* QUICK LINKS */}
      <section className="mx-auto grid max-w-6xl gap-6 px-4 py-14 md:grid-cols-3">
        {[
          ["ପରିଚୟ", "୧୨ ଅଗଷ୍ଟ ୧୯୩୬, Lucknow। ଭାରତର ପୁରାତନ ଛାତ୍ର ସଂଘମାନଙ୍କ ମଧ୍ୟରୁ ଗୋଟିଏ।", "/history"],
          ["କେନ୍ଦ୍ରାପଡ଼ା", "ଜିଲ୍ଲା ପୃଷ୍ଠା ସ୍ଥାନୀୟ ପ୍ରସଙ୍ଗ ରଖେ। ଅଯାଞ୍ଚିତ ପଦବୀ ଲେଖାଯାଏ ନାହିଁ।", "/kendrapara"],
          ["ସମ୍ବଳ", "Scholarship, ଅଧିକାର ଓ ଶିକ୍ଷା ଲିଙ୍କ — ଛାତ୍ରଙ୍କ ପାଇଁ।", "/resources"],
        ].map(([t, d, to], i) => (
          <Link
            key={t}
            to={to}
            className={`glass-card anim-fade-up rounded-xl p-6 ${i === 0 ? "anim-delay-1" : i === 1 ? "anim-delay-2" : "anim-delay-3"}`}
          >
            <h2 className="text-xl font-semibold">{t}</h2>
            <p className="mt-2 text-sm text-muted">{d}</p>
          </Link>
        ))}
      </section>

      {/* PHOTO STRIP */}
      <section className="bg-charcoal text-white">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs tracking-[0.2em] text-white/50">WIKIMEDIA COMMONS</p>
              <h2 className="mt-1 text-2xl font-semibold sm:text-3xl">ଫଟୋ — ଜାତୀୟ କାର୍ଯ୍ୟକଳାପ</h2>
              <p className="mt-2 max-w-xl text-sm text-white/65">
                ନିମ୍ନ ଫଟୋଗୁଡ଼ିକ Commons ରୁ (CC / Public domain)। କେନ୍ଦ୍ରାପଡ଼ା ଘଟଣା ବୋଲି ଦାବି କରାଯାଉନାହିଁ।
              </p>
            </div>
            <Link to="/gallery" className="rounded-md border border-white/25 px-4 py-2 text-sm hover:bg-white/10">
              ସମ୍ପୂର୍ଣ୍ଣ Gallery →
            </Link>
          </div>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {gallery.slice(0, 6).map((g) => (
              <li key={g.id} className="overflow-hidden rounded-xl border border-white/10 bg-white/5">
                <Link to="/gallery">
                  <img
                    src={g.src}
                    alt={g.title}
                    className="h-48 w-full object-cover"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                  <div className="p-3">
                    <p className="font-medium">{g.title}</p>
                    <p className="mt-1 text-xs text-white/50">{g.category} · {g.license}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* EVENTS */}
      <section className="mx-auto max-w-6xl px-4 py-14">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs tracking-[0.2em] text-deep">EVENTS</p>
            <h2 className="mt-1 text-2xl font-semibold sm:text-3xl">କାର୍ଯ୍ୟକ୍ରମ ଓ ଇତିହାସ</h2>
          </div>
          <Link to="/events" className="text-sm font-medium text-primary">ସବୁ Events →</Link>
        </div>
        <ul className="mt-8 grid gap-5 md:grid-cols-2">
          {photoEvents.map((e) => (
            <li key={e.id} className="glass-card overflow-hidden rounded-xl">
              {e.image && (
                <img src={e.image} alt="" className="h-44 w-full object-cover" loading="lazy" referrerPolicy="no-referrer" />
              )}
              <div className="p-4">
                <p className="text-xs text-deep">{e.date} · {e.place} · {e.kind}</p>
                <h3 className="mt-1 text-lg font-semibold">{e.title}</h3>
                <p className="mt-2 text-sm text-muted">{e.summary}</p>
                {e.source && <p className="mt-2 text-xs text-muted/80">ସ୍ରୋତ: {e.source}</p>}
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* VIDEOS */}
      <section className="bg-paper">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs tracking-[0.2em] text-deep">VIDEO</p>
              <h2 className="mt-1 text-2xl font-semibold sm:text-3xl">ଭିଡିଓ — Student Action / AISF</h2>
              <p className="mt-2 max-w-xl text-sm text-muted">YouTube ଏମ୍ବେଡ୍। ଚ୍ୟାନେଲ ନାମ ତଳେ। କେନ୍ଦ୍ରାପଡ଼ା ନିଜ ଭିଡିଓ ଏଯାଏଁ ନାହିଁ।</p>
            </div>
            <Link to="/videos" className="text-sm font-medium text-primary">Video Gallery →</Link>
          </div>
          <ul className="mt-8 grid gap-6 md:grid-cols-2">
            {videos.slice(0, 4).map((v) => (
              <li key={v.id} className="overflow-hidden rounded-xl border border-line bg-surface shadow-sm">
                <div className="aspect-video w-full bg-charcoal">
                  <iframe
                    title={v.title}
                    src={`https://www.youtube-nocookie.com/embed/${v.youtubeId}`}
                    className="h-full w-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    loading="lazy"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-semibold">{v.title}</h3>
                  <p className="mt-1 text-xs text-muted">{v.channel} · {v.note}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* MILESTONES */}
      <section className="bg-charcoal text-white">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <h2 className="text-2xl font-semibold sm:text-3xl">ଐତିହାସିକ ମାଇଲଖୁଣ୍ଟ</h2>
          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {milestones.map((m, i) => (
              <li key={m.year} className={`glass-dark anim-fade-up rounded-xl p-5 ${i === 0 ? "anim-delay-1" : i === 1 ? "anim-delay-2" : "anim-delay-3"}`}>
                <p className="text-xl font-semibold text-primary">{m.year}</p>
                <p className="mt-2 text-sm text-white/80">{m.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* NOTICE + NEWS */}
      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-2">
        <div className="anim-fade-up">
          <div className="flex items-end justify-between">
            <h2 className="text-2xl font-semibold">ନବୀନ Notice</h2>
            <Link to="/notices" className="text-sm text-primary">ସବୁ →</Link>
          </div>
          <ul className="mt-4 divide-y divide-line overflow-hidden rounded-xl border border-line/80 bg-surface/90 shadow-sm">
            {notices.map((n) => (
              <li key={n.slug}>
                <Link to="/notices/$slug" params={{ slug: n.slug }} className="block px-4 py-3.5 transition hover:bg-paper">
                  <span className="text-xs text-deep">{n.date} · {n.category} · {n.status}</span>
                  <span className="mt-1 block font-medium">{n.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="anim-fade-up anim-delay-2">
          <div className="flex items-end justify-between">
            <h2 className="text-2xl font-semibold">News</h2>
            <Link to="/news" className="text-sm text-primary">ସବୁ →</Link>
          </div>
          <ul className="mt-4 space-y-3">
            {news.map((a) => (
              <li key={a.slug} className="glass-card overflow-hidden rounded-xl">
                {a.image && (
                  <img src={a.image} alt="" className="h-32 w-full object-cover" loading="lazy" referrerPolicy="no-referrer" />
                )}
                <div className="p-4">
                  <Link to="/news/$slug" params={{ slug: a.slug }} className="font-medium">
                    {a.title}
                  </Link>
                  <p className="mt-1 text-sm text-muted">{a.excerpt}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* MORE LINKS */}
      <section className="border-t border-line bg-surface">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <h2 className="text-2xl font-semibold">ଅଧିକ ପୃଷ୍ଠା</h2>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["Committee", "/committee"],
              ["Leadership", "/leadership"],
              ["Downloads", "/downloads"],
              ["Scholarships", "/scholarships"],
              ["Student Rights", "/rights"],
              ["Important Links", "/links"],
              ["FAQ", "/faq"],
              ["Join AISF", "/join"],
            ].map(([label, to]) => (
              <Link key={to} to={to} className="rounded-lg border border-line px-4 py-3 text-sm transition hover:border-primary hover:bg-paper">
                {label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary text-white">
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-4 px-4 py-14 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-2xl font-semibold sm:text-3xl">ସଂଗଠନ ସହ ଯୋଡ଼ିବାକୁ ଚାହୁଁଛନ୍ତି?</h2>
            <p className="mt-2 text-sm text-white/85">ଫର୍ମ ଏବେ କେବଳ ପ୍ରଦର୍ଶନ। ପ୍ରକୃତ Membership ଗ୍ରହଣ ହୁଏ ନାହିଁ।</p>
          </div>
          <Link to="/join" className="rounded-md bg-charcoal px-5 py-3 text-sm font-semibold transition hover:bg-ink">
            Join AISF
          </Link>
        </div>
      </section>
    </Shell>
  );
}
