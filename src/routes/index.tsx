import { createFileRoute, Link } from "@tanstack/react-router";
import { Shell, WavingFlag } from "@/components/site/chrome";
import { milestones, news, notices } from "@/data/content";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: "AISF କେନ୍ଦ୍ରାପଡ଼ା — ମୂଳପୃଷ୍ଠା" }] }),
  component: Home,
});

function Home() {
  return (
    <Shell>
      <section className="relative overflow-hidden bg-charcoal text-white">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(213,0,0,0.18),transparent_55%)]" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 md:grid-cols-2">
          <div>
            <p className="anim-fade-up text-xs tracking-[0.22em] text-white/55">KENDRAPARA · ODISHA</p>
            <h1 className="anim-fade-up anim-delay-1 mt-3 text-4xl font-semibold leading-tight sm:text-5xl">
              ଛାତ୍ରଛାତ୍ରୀଙ୍କ ସ୍ୱର।<br />Study and Struggle।
            </h1>
            <p className="anim-fade-up anim-delay-2 mt-5 max-w-md text-lg text-white/75">
              ଛାତ୍ରଛାତ୍ରୀଙ୍କ ଶିକ୍ଷା, ଅଧିକାର ଓ ଭବିଷ୍ୟତର ସୁରକ୍ଷା ପାଇଁ AISF ସର୍ବଦା ପ୍ରତିବଦ୍ଧ। ନୂଆ କାର୍ଯ୍ୟକ୍ରମ ଓ ଗୁରୁତ୍ୱପୂର୍ଣ୍ଣ Notice ପାଇଁ ଏଠାରେ ଯୋଡ଼ି ରୁହନ୍ତୁ।
            </p>
            <div className="anim-fade-up anim-delay-3 mt-6 flex flex-wrap gap-3">
              <Link to="/notices" className="rounded-md bg-primary px-4 py-3 text-sm font-semibold shadow-lg shadow-primary/25 transition hover:brightness-110">
                Notice ଦେଖନ୍ତୁ
              </Link>
              <Link to="/about" className="rounded-md border border-white/25 bg-white/5 px-4 py-3 text-sm backdrop-blur-sm transition hover:bg-white/10">
                About AISF
              </Link>
            </div>
          </div>
          <WavingFlag />
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-6 px-4 py-12 md:grid-cols-3">
        {[
          ["ପରିଚୟ", "୧୨ ଅଗଷ୍ଟ ୧୯୩୬, Lucknow। ଭାରତର ପୁରାତନ ଛାତ୍ର ସଂଘମାନଙ୍କ ମଧ୍ୟରୁ ଗୋଟିଏ।", "/history"],
          ["କେନ୍ଦ୍ରାପଡ଼ା", "ଜିଲ୍ଲା ପୃଷ୍ଠା ସ୍ଥାନୀୟ ପ୍ରସଙ୍ଗ ରଖେ। ଅଯାଞ୍ଚିତ ପଦବୀ ଲେଖାଯାଏ ନାହିଁ।", "/kendrapara"],
          ["ସମ୍ବଳ", "Scholarship, ଅଧିକାର ଓ ଶିକ୍ଷା ଲିଙ୍କ — ଛାତ୍ରଙ୍କ ପାଇଁ।", "/resources"],
        ].map(([t, d, to], i) => (
          <Link
            key={t}
            to={to}
            className={`glass-card anim-fade-up rounded-xl p-5 ${i === 0 ? "anim-delay-1" : i === 1 ? "anim-delay-2" : "anim-delay-3"}`}
          >
            <h2 className="text-xl font-semibold">{t}</h2>
            <p className="mt-2 text-sm text-muted">{d}</p>
          </Link>
        ))}
      </section>

      <section className="bg-charcoal text-white">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <h2 className="anim-fade-up text-2xl font-semibold">ଐତିହାସିକ ମାଇଲଖୁଣ୍ଟ</h2>
          <ol className="mt-6 grid gap-4 md:grid-cols-3">
            {milestones.map((m, i) => (
              <li
                key={m.year}
                className={`glass-dark anim-fade-up rounded-xl p-4 ${i === 0 ? "anim-delay-1" : i === 1 ? "anim-delay-2" : "anim-delay-3"}`}
              >
                <p className="text-primary">{m.year}</p>
                <p className="mt-2 text-sm text-white/80">{m.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-2">
        <div className="anim-fade-up">
          <h2 className="text-2xl font-semibold">ନବୀନ Notice</h2>
          <ul className="mt-4 divide-y divide-line overflow-hidden rounded-xl border border-line/80 bg-surface/90 shadow-sm backdrop-blur-sm">
            {notices.map((n) => (
              <li key={n.slug}>
                <Link to="/notices/$slug" params={{ slug: n.slug }} className="block px-4 py-3 transition hover:bg-paper">
                  <span className="text-xs text-deep">{n.date} · {n.category} · {n.status}</span>
                  <span className="mt-1 block font-medium">{n.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="anim-fade-up anim-delay-2">
          <h2 className="text-2xl font-semibold">News</h2>
          <ul className="mt-4 space-y-3">
            {news.map((a) => (
              <li key={a.slug} className="glass-card rounded-xl p-4">
                <Link to="/news/$slug" params={{ slug: a.slug }} className="font-medium">
                  {a.title}
                </Link>
                <p className="mt-1 text-sm text-muted">{a.excerpt}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-primary text-white">
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-4 px-4 py-12 sm:flex-row sm:items-center sm:justify-between">
          <div className="anim-fade-up">
            <h2 className="text-2xl font-semibold">ସଂଗଠନ ସହ ଯୋଡ଼ିବାକୁ ଚାହୁଁଛନ୍ତି?</h2>
            <p className="mt-1 text-sm text-white/85">ଫର୍ମ ଏବେ କେବଳ ପ୍ରଦର୍ଶନ। ପ୍ରକୃତ Membership ଗ୍ରହଣ ହୁଏ ନାହିଁ।</p>
          </div>
          <Link to="/join" className="anim-fade-up anim-delay-2 rounded-md bg-charcoal px-4 py-3 text-sm font-semibold transition hover:bg-ink">
            Join AISF
          </Link>
        </div>
      </section>
    </Shell>
  );
}
