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
      <section className="bg-charcoal text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 md:grid-cols-2">
          <div>
            <p className="text-xs tracking-[0.22em] text-white/55">KENDRAPARA · ODISHA</p>
            <h1 className="mt-3 text-4xl font-semibold leading-tight sm:text-5xl">ଛାତ୍ରଛାତ୍ରୀଙ୍କ ସ୍ୱର।<br />Study and Struggle।</h1>
            <p className="mt-5 max-w-md text-lg text-white/75">
              ଛାତ୍ରଛାତ୍ରୀଙ୍କ ଶିକ୍ଷା, ଅଧିକାର ଓ ଭବିଷ୍ୟତର ସୁରକ୍ଷା ପାଇଁ AISF ସର୍ବଦା ପ୍ରତିବଦ୍ଧ। ନୂଆ କାର୍ଯ୍ୟକ୍ରମ ଓ ଗୁରୁତ୍ୱପୂର୍ଣ୍ଣ Notice ପାଇଁ ଏଠାରେ ଯୋଡ଼ି ରୁହନ୍ତୁ।
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/notices" className="bg-primary px-4 py-3 text-sm font-semibold">Notice ଦେଖନ୍ତୁ</Link>
              <Link to="/about" className="border border-white/30 px-4 py-3 text-sm">About AISF</Link>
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
        ].map(([t, d, to]) => (
          <Link key={t} to={to} className="border border-line bg-surface p-5 hover:border-primary">
            <h2 className="text-xl font-semibold">{t}</h2>
            <p className="mt-2 text-sm text-muted">{d}</p>
          </Link>
        ))}
      </section>

      <section className="bg-charcoal text-white">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <h2 className="text-2xl font-semibold">ଐତିହାସିକ ମାଇଲଖୁଣ୍ଟ</h2>
          <ol className="mt-6 grid gap-4 md:grid-cols-3">
            {milestones.map((m) => (
              <li key={m.year} className="border border-white/15 p-4">
                <p className="text-primary">{m.year}</p>
                <p className="mt-2 text-sm text-white/80">{m.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-2">
        <div>
          <h2 className="text-2xl font-semibold">ନବୀନ Notice</h2>
          <ul className="mt-4 divide-y divide-line border border-line bg-surface">
            {notices.map((n) => (
              <li key={n.slug}>
                <Link to="/notices/$slug" params={{ slug: n.slug }} className="block px-4 py-3">
                  <span className="text-xs text-deep">{n.date} · {n.category} · {n.status}</span>
                  <span className="mt-1 block font-medium">{n.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-2xl font-semibold">News</h2>
          <ul className="mt-4 space-y-3">
            {news.map((a) => (
              <li key={a.slug} className="border border-line bg-surface p-4">
                <Link to="/news/$slug" params={{ slug: a.slug }} className="font-medium">{a.title}</Link>
                <p className="mt-1 text-sm text-muted">{a.excerpt}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-primary text-white">
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-4 px-4 py-12 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-2xl font-semibold">ସଂଗଠନ ସହ ଯୋଡ଼ିବାକୁ ଚାହୁଁଛନ୍ତି?</h2>
            <p className="mt-1 text-sm text-white/85">ଫର୍ମ ଏବେ କେବଳ ପ୍ରଦର୍ଶନ। ପ୍ରକୃତ Membership ଗ୍ରହଣ ହୁଏ ନାହିଁ।</p>
          </div>
          <Link to="/join" className="bg-charcoal px-4 py-3 text-sm font-semibold">Join AISF</Link>
        </div>
      </section>
    </Shell>
  );
}
