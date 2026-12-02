import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Shell } from "@/components/site/chrome";
import { gallery } from "@/data/content";

export const Route = createFileRoute("/gallery")({
  head: () => ({ meta: [{ title: "Gallery — AISF କେନ୍ଦ୍ରାପଡ଼ା" }] }),
  component: GalleryPage,
});

function GalleryPage() {
  const [cat, setCat] = useState("ସବୁ");
  const [open, setOpen] = useState<string | null>(null);
  const cats = ["ସବୁ", ...new Set(gallery.map((g) => g.category))];
  const list = useMemo(() => gallery.filter((g) => cat === "ସବୁ" || g.category === cat), [cat]);
  const current = gallery.find((g) => g.id === open);
  const idx = current ? list.findIndex((g) => g.id === current.id) : -1;
  return (
    <Shell>
      <main className="mx-auto max-w-5xl px-4 py-10">
        <h1 className="text-3xl font-semibold">Photo Gallery</h1>
        <p className="mt-3 max-w-2xl text-muted">ଯାଞ୍ଚ ହୋଇଥିବା କାର୍ଯ୍ୟକ୍ରମ ଫଟୋ ନଥିବାରୁ ଏଠାରେ ପତାକା ଓ ପ୍ରତୀକ ପ୍ଲେଟ ଅଛି। ଅସମ୍ପର୍କିତ ଷ୍ଟକ ଫଟୋ ବ୍ୟବହାର ହୋଇନାହିଁ।</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {cats.map((c) => (
            <button key={c} type="button" onClick={() => setCat(c)} className={`px-3 py-2 text-sm ${cat === c ? "bg-primary text-white" : "bg-surface border border-line"}`}>{c}</button>
          ))}
        </div>
        <ul className="mt-6 columns-1 gap-3 sm:columns-2 lg:columns-3">
          {list.map((g) => (
            <li key={g.id} className="mb-3 break-inside-avoid">
              <button type="button" onClick={() => setOpen(g.id)} className="w-full text-left">
                <div className="flex h-40 items-end p-4 text-white" style={{ background: g.tone }}>
                  <span className="font-semibold">{g.title}</span>
                </div>
                <span className="mt-1 block text-xs text-muted">{g.category} · {g.year}</span>
              </button>
            </li>
          ))}
        </ul>
        {current && (
          <div className="fixed inset-0 z-50 grid place-items-center bg-charcoal/90 p-4" role="dialog" aria-modal>
            <div className="w-full max-w-lg bg-charcoal p-4 text-white">
              <div className="flex h-64 items-end p-6 text-3xl font-semibold" style={{ background: current.tone }}>{current.title}</div>
              <p className="mt-3 text-sm">{current.caption}</p>
              <div className="mt-4 flex gap-2">
                <button type="button" className="border border-white/30 px-3 py-2" onClick={() => idx > 0 && setOpen(list[idx - 1].id)}>ପୂର୍ବ</button>
                <button type="button" className="border border-white/30 px-3 py-2" onClick={() => idx < list.length - 1 && setOpen(list[idx + 1].id)}>ପର</button>
                <button type="button" className="ml-auto bg-primary px-3 py-2" onClick={() => setOpen(null)}>ବନ୍ଦ</button>
              </div>
            </div>
          </div>
        )}
      </main>
    </Shell>
  );
}
