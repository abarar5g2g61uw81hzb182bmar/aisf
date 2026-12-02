import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Shell } from "@/components/site/chrome";
import { events } from "@/data/content";

export const Route = createFileRoute("/calendar")({
  head: () => ({ meta: [{ title: "Event Calendar — AISF କେନ୍ଦ୍ରାପଡ଼ା" }] }),
  component: CalendarPage,
});

function CalendarPage() {
  const [cursor, setCursor] = useState(() => new Date(2026, 11, 1));
  const year = cursor.getFullYear();
  const month = cursor.getMonth();
  const label = cursor.toLocaleDateString("or-IN", { month: "long", year: "numeric" });
  const cells = useMemo(() => {
    const first = new Date(year, month, 1).getDay();
    const days = new Date(year, month + 1, 0).getDate();
    const arr: Array<number | null> = Array.from({ length: first }, () => null);
    for (let d = 1; d <= days; d++) arr.push(d);
    return arr;
  }, [year, month]);
  function iso(d: number) {
    return `${year}-${String(month + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
  }
  return (
    <Shell>
      <main className="mx-auto max-w-3xl px-4 py-10">
        <h1 className="text-3xl font-semibold">Event Calendar</h1>
        <p className="mt-3 text-muted">କେବଳ ଚିହ୍ନିତ ତାରିଖ। କାଳ୍ପନିକ ସଭା ଯୋଡ଼ାଯାଇନାହିଁ।</p>
        <div className="mt-4 flex items-center justify-between">
          <button type="button" className="border border-line px-3 py-2" onClick={() => setCursor(new Date(year, month - 1, 1))}>ପୂର୍ବ</button>
          <p className="font-medium">{label}</p>
          <button type="button" className="border border-line px-3 py-2" onClick={() => setCursor(new Date(year, month + 1, 1))}>ପର</button>
        </div>
        <div className="mt-4 grid grid-cols-7 gap-1 text-center text-xs text-muted">
          {["ରବି", "ସୋମ", "ମଙ୍ଗଳ", "ବୁଧ", "ଗୁରୁ", "ଶୁକ୍ର", "ଶନି"].map((d) => <div key={d}>{d}</div>)}
        </div>
        <div className="mt-1 grid grid-cols-7 gap-1">
          {cells.map((d, i) => {
            const hit = d ? events.filter((e) => e.date === iso(d)) : [];
            return (
              <div key={i} className="min-h-16 border border-line bg-surface p-1 text-sm">
                {d}
                {hit.map((h) => <p key={h.id} className="mt-1 text-[11px] leading-tight text-deep">{h.title}</p>)}
              </div>
            );
          })}
        </div>
      </main>
    </Shell>
  );
}
