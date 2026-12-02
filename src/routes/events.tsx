import { createFileRoute, Link } from "@tanstack/react-router";
import { Shell } from "@/components/site/chrome";
import { events } from "@/data/content";

export const Route = createFileRoute("/events")({
  head: () => ({ meta: [{ title: "Events — AISF କେନ୍ଦ୍ରାପଡ଼ା" }] }),
  component: () => (
    <Shell>
      <main className="mx-auto max-w-3xl px-4 py-10">
        <h1 className="text-3xl font-semibold">Events</h1>
        <p className="mt-3 text-muted">ଆଗାମୀ ଜିଲ୍ଲା କାର୍ଯ୍ୟକ୍ରମ ଅଧିକୃତ ଭାବେ ଘୋଷିତ ହେବା ପର୍ଯ୍ୟନ୍ତ ଖାଲି। ତଳେ ଥିବା ଆଇଟମ୍ ଇତିହାସ କିମ୍ବା ନୋଟ।</p>
        <ul className="mt-6 space-y-3">
          {events.map((e) => (
            <li key={e.id} className="border border-line bg-surface p-4">
              <p className="text-xs text-deep">{e.date} · {e.place} · {e.kind}</p>
              <h2 className="mt-1 text-lg font-semibold">{e.title}</h2>
              <p className="mt-1 text-sm">{e.summary}</p>
            </li>
          ))}
        </ul>
        <Link to="/calendar" className="mt-6 inline-block bg-charcoal px-4 py-2 text-sm text-white">Calendar ଖୋଲନ୍ତୁ</Link>
      </main>
    </Shell>
  ),
});
