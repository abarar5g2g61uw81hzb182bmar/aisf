import { createFileRoute } from "@tanstack/react-router";
import { Page } from "@/components/site/chrome";
import { pages } from "@/data/pages";


export const Route = createFileRoute("/history")({
  head: () => ({ meta: [{ title: "History of AISF — AISF କେନ୍ଦ୍ରାପଡ଼ା" }] }),
  component: () => {
    const page = pages["history"];
    return (
      <Page title={page.title} kicker="AISF କେନ୍ଦ୍ରାପଡ଼ା" lede={page.lede}>
        {page.paras.map((p) => <p key={p.slice(0, 40)}>{p}</p>)}
        {(page.sections ?? []).map((s) => (
          <section key={s.h} className="mt-8 border-t border-line pt-6">
            <h2 className="text-xl font-semibold">{s.h}</h2>
            {s.p.map((para) => <p key={para.slice(0, 40)} className="mt-2">{para}</p>)}
          </section>
        ))}
        
      </Page>
    );
  },
});
