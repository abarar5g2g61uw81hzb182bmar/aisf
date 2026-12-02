import { createFileRoute, Link } from "@tanstack/react-router";
import { Shell } from "@/components/site/chrome";
import { events } from "@/data/content";

export const Route = createFileRoute("/events")({
  head: () => ({ meta: [{ title: "Events — AISF କେନ୍ଦ୍ରାପଡ଼ା" }] }),
  component: EventsPage,
});

function EventsPage() {
  return (
    <Shell>
      <main className="mx-auto max-w-5xl px-4 py-10 anim-fade-up">
        <h1 className="text-3xl font-semibold">Events</h1>
        <p className="mt-3 max-w-2xl text-muted">
          ଜାତୀୟ / ଐତିହାସିକ କାର୍ଯ୍ୟକ୍ରମ Wikimedia Commons ଫଟୋ ସହ।
          କେନ୍ଦ୍ରାପଡ଼ା ଜିଲ୍ଲାର ଅଧିକୃତ ଆଗାମୀ କାର୍ଯ୍ୟକ୍ରମ ଏଯାଏଁ ଖାଲି — କାଳ୍ପନିକ ତାରିଖ ଲେଖାଯାଇନାହିଁ।
        </p>
        <ul className="mt-8 grid gap-6 md:grid-cols-2">
          {events.map((e) => (
            <li key={e.id} className="overflow-hidden rounded-xl border border-line bg-surface shadow-sm">
              {e.image ? (
                <img src={e.image} alt="" className="h-48 w-full object-cover" loading="lazy" referrerPolicy="no-referrer" />
              ) : (
                <div className="flex h-32 items-center justify-center bg-paper text-sm text-muted">ଫଟୋ ନାହିଁ — Note</div>
              )}
              <div className="p-4">
                <p className="text-xs text-deep">{e.date} · {e.place} · {e.kind}</p>
                <h2 className="mt-1 text-lg font-semibold">{e.title}</h2>
                <p className="mt-2 text-sm text-muted">{e.summary}</p>
                {e.source && <p className="mt-2 text-xs text-muted">ସ୍ରୋତ: {e.source}</p>}
              </div>
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/calendar" className="rounded-md bg-charcoal px-4 py-2 text-sm text-white">Calendar</Link>
          <Link to="/gallery" className="rounded-md border border-line px-4 py-2 text-sm">Gallery</Link>
          <Link to="/videos" className="rounded-md border border-line px-4 py-2 text-sm">Videos</Link>
        </div>
      </main>
    </Shell>
  );
}
