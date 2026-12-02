import { writeFileSync } from "node:fs";
import { pages } from "../src/data/pages.ts";

const faqExtra = `
import { faqs } from "@/data/content";
`;

for (const [slug, page] of Object.entries(pages)) {
  const extra = slug === "faq"
    ? `{faqs.map((f) => (<details key={f.q} className="border border-line bg-surface p-3"><summary className="cursor-pointer font-medium">{f.q}</summary><p className="mt-2 text-sm">{f.a}</p></details>))}`
    : "null";
  const body = `import { createFileRoute } from "@tanstack/react-router";
import { Page } from "@/components/site/chrome";
import { pages } from "@/data/pages";
${slug === "faq" ? 'import { faqs } from "@/data/content";' : ""}

export const Route = createFileRoute("/${slug}")({
  head: () => ({ meta: [{ title: ${JSON.stringify(page.title + " — AISF କେନ୍ଦ୍ରାପଡ଼ା")} }] }),
  component: () => {
    const page = pages[${JSON.stringify(slug)}];
    return (
      <Page title={page.title} kicker="AISF କେନ୍ଦ୍ରାପଡ଼ା" lede={page.lede}>
        {page.paras.map((p) => <p key={p.slice(0, 32)}>{p}</p>)}
        ${slug === "faq" ? "{faqs.map((f) => (<details key={f.q} className=\"border border-line bg-surface p-3\"><summary className=\"cursor-pointer font-medium\">{f.q}</summary><p className=\"mt-2 text-sm\">{f.a}</p></details>))}" : ""}
      </Page>
    );
  },
});
`;
  writeFileSync(new URL(`../src/routes/${slug}.tsx`, import.meta.url), body);
  console.log(slug);
}
void extra;
void faqExtra;
