import { createFileRoute, Link } from "@tanstack/react-router";
import { Shell } from "@/components/site/chrome";
import { videos } from "@/data/media";

export const Route = createFileRoute("/videos")({
  head: () => ({ meta: [{ title: "Video Gallery — AISF କେନ୍ଦ୍ରାପଡ଼ା" }] }),
  component: VideosPage,
});

function VideosPage() {
  return (
    <Shell>
      <main className="mx-auto max-w-5xl px-4 py-10 anim-fade-up">
        <h1 className="text-3xl font-semibold">Video Gallery</h1>
        <p className="mt-3 max-w-2xl text-muted">
          {videos.length} embeds. Kendrapara-related clips are marked; others are national Student Action / AISF channel uploads.
        </p>
        <ul className="mt-8 grid gap-8 md:grid-cols-2">
          {videos.map((v) => (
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
                <h2 className="font-semibold">{v.title}</h2>
                <p className="mt-1 text-sm text-muted">{v.channel}{v.home ? " · Kendrapara-related" : ""}</p>
                <p className="mt-1 text-xs text-muted">{v.note}</p>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-sm text-muted">
          <Link to="/gallery" className="text-primary underline">Photo Gallery</Link>
        </p>
      </main>
    </Shell>
  );
}
