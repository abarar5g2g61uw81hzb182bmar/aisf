import { createFileRoute, Link } from "@tanstack/react-router";
import { Shell, WavingFlag } from "@/components/site/chrome";
import { news } from "@/data/content";
import { homeMedia, notices, videos } from "@/data/media";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: "AISF କେନ୍ଦ୍ରାପଡ଼ା" }] }),
  component: Home,
});

function Home() {
  const { t, lang } = useI18n();
  const homeVideos = videos.filter((v) => v.home);
  const heroLines = t("heroTitle").split("\n");
  const milestones = [
    { year: "1936", text: t("m1936") },
    { year: "1942", text: t("m1942") },
    { year: "1958", text: t("m1958") },
    { year: "—", text: t("mToday") },
  ];

  return (
    <Shell>
      <section className="relative flex min-h-[calc(100svh-7rem)] items-center justify-center overflow-hidden bg-charcoal text-white">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(213,0,0,0.16),transparent_60%)]" />
        <div className="relative mx-auto grid w-full max-w-6xl items-center gap-10 px-4 py-12 md:grid-cols-2">
          <div className="text-center md:text-left">
            <h1 className="hero-enter text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">
              {heroLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </h1>
            <p className="hero-enter anim-delay-2 mx-auto mt-6 max-w-md text-lg text-white/75 md:mx-0">{t("heroBody")}</p>
          </div>
          <div className="hero-enter anim-delay-3">
            <WavingFlag />
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-6 px-4 py-14 md:grid-cols-3">
        {[
          [t("cardAbout"), t("cardAboutBody"), "/history"],
          [t("cardKdp"), t("cardKdpBody"), "/kendrapara"],
          [t("cardRes"), t("cardResBody"), "/resources"],
        ].map(([title, d, to]) => (
          <Link key={to} to={to} className="glass-card anim-fade-up rounded-xl p-6">
            <h2 className="text-xl font-semibold">{title}</h2>
            <p className="mt-2 text-sm text-muted">{d}</p>
          </Link>
        ))}
      </section>

      <section className="bg-charcoal text-white">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-2xl font-semibold sm:text-3xl">{t("homePhotos")}</h2>
            <Link to="/gallery" className="text-sm text-white/70 underline">
              {t("allGallery")}
            </Link>
          </div>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {homeMedia.map((g) => (
              <li key={g.id} className="overflow-hidden rounded-xl border border-white/10 bg-white/5">
                <img src={g.src} alt={g.title} className="h-48 w-full object-cover" loading="lazy" referrerPolicy="no-referrer" />
                <div className="p-3">
                  <p className="font-medium">{g.title}</p>
                  <p className="mt-1 text-xs text-white/50">{g.credit}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {homeVideos.length > 0 && (
        <section className="bg-paper">
          <div className="mx-auto max-w-6xl px-4 py-14">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="text-2xl font-semibold sm:text-3xl">{t("homeVideos")}</h2>
              <Link to="/videos" className="text-sm text-primary">
                {t("allVideos")}
              </Link>
            </div>
            <ul className="mt-8 grid gap-6 md:grid-cols-2">
              {homeVideos.map((v) => (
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
      )}

      <section className="bg-charcoal text-white">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <h2 className="text-2xl font-semibold sm:text-3xl">{t("milestones")}</h2>
          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {milestones.map((m) => (
              <li key={m.year + m.text.slice(0, 12)} className="glass-dark rounded-xl p-5">
                <p className="text-xl font-semibold text-primary">{m.year}</p>
                <p className="mt-2 text-sm text-white/80">{m.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-2">
        <div>
          <div className="flex items-end justify-between">
            <h2 className="text-2xl font-semibold">{t("notices")}</h2>
            <Link to="/notices" className="text-sm text-primary">
              {t("seeAll")}
            </Link>
          </div>
          <ul className="mt-4 divide-y divide-line overflow-hidden rounded-xl border border-line/80 bg-surface/90">
            {notices.slice(0, 8).map((n) => (
              <li key={n.slug}>
                <Link to="/notices/$slug" params={{ slug: n.slug }} className="block px-4 py-3.5 transition hover:bg-paper">
                  <span className="text-xs text-deep">
                    {n.date} · {n.category}
                  </span>
                  <span className="mt-1 block font-medium">{lang === "en" ? n.titleEn ?? n.title : lang === "hi" ? n.titleHi ?? n.title : n.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <div className="flex items-end justify-between">
            <h2 className="text-2xl font-semibold">{t("news")}</h2>
            <Link to="/news" className="text-sm text-primary">
              {t("seeAll")}
            </Link>
          </div>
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

      <section className="border-t border-line bg-surface">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <h2 className="text-2xl font-semibold">{t("morePages")}</h2>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              [t("linkCommittee"), "/committee"],
              [t("linkLeadership"), "/leadership"],
              [t("linkDownloads"), "/downloads"],
              [t("linkScholarships"), "/scholarships"],
              [t("linkRights"), "/rights"],
              [t("linkLinks"), "/links"],
              [t("linkFaq"), "/faq"],
              [t("join"), "/join"],
            ].map(([label, to]) => (
              <Link key={to} to={to} className="rounded-lg border border-line px-4 py-3 text-sm transition hover:border-primary hover:bg-paper">
                {label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-primary text-white">
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-4 px-4 py-14 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-2xl font-semibold sm:text-3xl">{t("ctaTitle")}</h2>
            <p className="mt-2 text-sm text-white/85">{t("feeNote")}</p>
          </div>
          <Link to="/join" className="rounded-md bg-charcoal px-5 py-3 text-sm font-semibold transition hover:bg-ink">
            {t("join")}
          </Link>
        </div>
      </section>
    </Shell>
  );
}
