import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Shell } from "@/components/site/chrome";
import { notices } from "@/data/media";

export const Route = createFileRoute("/notices")({
  head: () => ({ meta: [{ title: "Notice — AISF କେନ୍ଦ୍ରାପଡ଼ା" }] }),
  component: NoticesPage,
});

function NoticesPage() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("ସବୁ");
  const cats = ["ସବୁ", ...new Set(notices.map((n) => n.category))];
  const list = useMemo(
    () =>
      notices
        .filter((n) => (cat === "ସବୁ" ? true : n.category === cat))
        .filter((n) => (n.title + n.summary).toLowerCase().includes(q.toLowerCase()))
        .sort((a, b) => b.date.localeCompare(a.date) || Number(b.pinned) - Number(a.pinned)),
    [q, cat],
  );
  return (
    <Shell>
      <main className="mx-auto max-w-3xl px-4 py-10 anim-fade-up">
        <h1 className="text-3xl font-semibold">Notice Board</h1>
        <p className="mt-3 text-muted">
          {notices.length}+ sample entries for the district student board. Sample status means not an official AISF circular.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search" className="w-full rounded-md border border-line bg-surface px-3 py-2" />
          <select value={cat} onChange={(e) => setCat(e.target.value)} className="rounded-md border border-line bg-surface px-3 py-2">
            {cats.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </div>
        <ul className="mt-6 divide-y divide-line overflow-hidden rounded-xl border border-line bg-surface">
          {list.map((n) => (
            <li key={n.slug} className="px-4 py-4">
              <p className="text-xs text-deep">
                {n.pinned ? "Pinned · " : ""}
                {n.date} · {n.category} · {n.status}
              </p>
              <Link to="/notices/$slug" params={{ slug: n.slug }} className="mt-1 block text-lg font-medium">
                {n.title}
              </Link>
              <p className="mt-1 text-sm text-muted">{n.summary}</p>
            </li>
          ))}
          {list.length === 0 && <li className="px-4 py-6 text-sm">କିଛି ମିଳିଲା ନାହିଁ।</li>}
        </ul>
      </main>
    </Shell>
  );
}
