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
      <main className="mx-auto max-w-5xl px-4 py-10 anim-fade-up">
        <h1 className="text-3xl font-semibold">Photo Gallery</h1>
        <p className="mt-3 max-w-2xl text-muted">
          ନିମ୍ନ ଫଟୋ Wikimedia Commons ରୁ (CC BY-SA / Public domain / CC0)।
          ଜାତୀୟ କାର୍ଯ୍ୟକଳାପ — କେନ୍ଦ୍ରାପଡ଼ା ଘଟଣା ବୋଲି ଦାବି କରାଯାଉନାହିଁ। ପ୍ରତି ଫଟୋ ତଳେ credit ଅଛି।
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {cats.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCat(c)}
              className={`rounded-md px-3 py-2 text-sm ${cat === c ? "bg-primary text-white" : "border border-line bg-surface"}`}
            >
              {c}
            </button>
          ))}
        </div>
        <ul className="mt-6 columns-1 gap-4 sm:columns-2 lg:columns-3">
          {list.map((g) => (
            <li key={g.id} className="mb-4 break-inside-avoid">
              <button type="button" onClick={() => setOpen(g.id)} className="w-full overflow-hidden rounded-xl border border-line bg-surface text-left shadow-sm transition hover:border-primary">
                <img src={g.src} alt={g.title} className="h-48 w-full object-cover" loading="lazy" referrerPolicy="no-referrer" />
                <span className="block p-3">
                  <span className="font-semibold">{g.title}</span>
                  <span className="mt-1 block text-xs text-muted">{g.category} · {g.license}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>

        {current && (
          <div className="fixed inset-0 z-50 grid place-items-center bg-charcoal/90 p-4" role="dialog" aria-modal>
            <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl bg-charcoal p-4 text-white">
              <img src={current.src} alt={current.title} className="max-h-[55vh] w-full rounded-lg object-contain" referrerPolicy="no-referrer" />
              <h2 className="mt-3 text-xl font-semibold">{current.title}</h2>
              <p className="mt-2 text-sm text-white/80">{current.caption}</p>
              <p className="mt-2 text-xs text-white/50">{current.credit} · {current.license}</p>
              <a href={current.src} target="_blank" rel="noreferrer" className="mt-2 inline-block text-xs text-primary underline">
                ମୂଳ ଫାଇଲ୍ ଖୋଲନ୍ତୁ
              </a>
              <div className="mt-4 flex gap-2">
                <button type="button" className="rounded-md border border-white/30 px-3 py-2" onClick={() => idx > 0 && setOpen(list[idx - 1].id)}>
                  ପୂର୍ବ
                </button>
                <button type="button" className="rounded-md border border-white/30 px-3 py-2" onClick={() => idx < list.length - 1 && setOpen(list[idx + 1].id)}>
                  ପର
                </button>
                <button type="button" className="ml-auto rounded-md bg-primary px-3 py-2" onClick={() => setOpen(null)}>
                  ବନ୍ଦ
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </Shell>
  );
}
