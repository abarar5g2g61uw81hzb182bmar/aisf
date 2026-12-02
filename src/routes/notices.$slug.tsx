import { createFileRoute, Link } from "@tanstack/react-router";
import { Shell } from "@/components/site/chrome";
import { notices } from "@/data/media";

export const Route = createFileRoute("/notices/$slug")({
  head: ({ params }) => ({ meta: [{ title: `${params.slug} — Notice` }] }),
  component: NoticeDetail,
  notFoundComponent: Missing,
});

function NoticeDetail() {
  const { slug } = Route.useParams();
  const n = notices.find((x) => x.slug === slug);
  if (!n) return <Missing />;
  return (
    <Shell>
      <main className="mx-auto max-w-3xl px-4 py-10 anim-fade-up">
        <Link to="/notices" className="text-sm text-deep">
          ← Notice Board
        </Link>
        <p className="mt-4 text-xs tracking-wide text-deep">
          {n.date} · {n.category} · {n.status}
        </p>
        <h1 className="mt-2 text-3xl font-semibold">{n.title}</h1>
        <p className="mt-4">{n.summary}</p>
        <p className="mt-3">{n.body}</p>
        <p className="mt-6 text-sm text-muted">PDF attachment not published on this preview board.</p>
      </main>
    </Shell>
  );
}

function Missing() {
  return (
    <main className="p-10">
      Notice ମିଳିଲା ନାହିଁ। <a href="/notices">ଫେରନ୍ତୁ</a>
    </main>
  );
}
