import { createFileRoute, Link } from "@tanstack/react-router";
import { Shell } from "@/components/site/chrome";
import { news } from "@/data/content";

export const Route = createFileRoute("/news/$slug")({
  component: ArticlePage,
  head: ({ params }) => ({ meta: [{ title: `${params.slug} — News` }] }),
});

function ArticlePage() {
  const { slug } = Route.useParams();
  const a = news.find((x) => x.slug === slug);
  if (!a) return <main className="p-10">ଲେଖା ମିଳିଲା ନାହିଁ।</main>;
  const words = a.body.join(" ").split(/\s+/).length;
  const related = news.filter((x) => x.slug !== a.slug).slice(0, 2);
  return (
    <Shell>
      <main className="mx-auto max-w-3xl px-4 py-10">
        <Link to="/news" className="text-sm text-deep">← News</Link>
        <p className="mt-4 text-xs text-deep">{a.date} · {a.category} · ପଢ଼ିବା ସମୟ ପ୍ରାୟ {Math.max(1, Math.round(words / 80))} ମିନିଟ</p>
        <h1 className="mt-2 text-3xl font-semibold">{a.title}</h1>
        <p className="mt-2 text-sm text-muted">ଉତ୍ସ: {a.source}</p>
        <div className="mt-2 h-1 bg-line"><div className="h-1 w-1/3 bg-primary" /></div>
        {a.body.map((p) => <p key={p.slice(0, 24)} className="mt-4">{p}</p>)}
        <p className="mt-8 text-sm">ଅଂଶୀଦାର: ଲିଙ୍କ କପି କରନ୍ତୁ — ଏହି ପୃଷ୍ଠାର ଠିକଣା।</p>
        <h2 className="mt-8 text-lg font-semibold">ସମ୍ବନ୍ଧିତ</h2>
        <ul className="mt-2">
          {related.map((r) => (
            <li key={r.slug}><Link to="/news/$slug" params={{ slug: r.slug }} className="underline">{r.title}</Link></li>
          ))}
        </ul>
      </main>
    </Shell>
  );
}
