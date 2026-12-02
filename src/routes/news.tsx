import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Shell } from "@/components/site/chrome";
import { news } from "@/data/content";

export const Route = createFileRoute("/news")({
  head: () => ({ meta: [{ title: "News — AISF କେନ୍ଦ୍ରାପଡ଼ା" }] }),
  component: NewsPage,
});

function NewsPage() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("ସବୁ");
  const cats = ["ସବୁ", ...new Set(news.map((n) => n.category))];
  const list = useMemo(
    () => news.filter((n) => cat === "ସବୁ" || n.category === cat).filter((n) => (n.title + n.excerpt).includes(q)),
    [q, cat],
  );
  return (
    <Shell>
      <main className="mx-auto max-w-3xl px-4 py-10">
        <h1 className="text-3xl font-semibold">News ଓ Updates</h1>
        <p className="mt-3 text-muted">ଲେଖାଗୁଡ଼ିକ ସାର୍ବଜନୀନ ଉତ୍ସ ଉପରେ। ଜିଲ୍ଲା ସ୍ତରର ଅଯାଞ୍ଚିତ ଖବର ନାହିଁ।</p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search" className="w-full border border-line px-3 py-2" />
          <select value={cat} onChange={(e) => setCat(e.target.value)} className="border border-line px-3 py-2">{cats.map((c) => <option key={c}>{c}</option>)}</select>
        </div>
        <ul className="mt-6 space-y-4">
          {list.map((a) => (
            <li key={a.slug} className="border border-line bg-surface p-4">
              <p className="text-xs text-deep">{a.date} · {a.category}</p>
              <Link to="/news/$slug" params={{ slug: a.slug }} className="mt-1 block text-xl font-medium">{a.title}</Link>
              <p className="mt-2 text-sm text-muted">{a.excerpt}</p>
            </li>
          ))}
        </ul>
      </main>
    </Shell>
  );
}
