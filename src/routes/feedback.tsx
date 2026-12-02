import { createFileRoute } from "@tanstack/react-router";
import { Page } from "@/components/site/chrome";
import { DemoForm } from "@/components/site/forms";

export const Route = createFileRoute("/feedback")({
  head: () => ({ meta: [{ title: "Feedback — AISF କେନ୍ଦ୍ରାପଡ଼ା" }] }),
  component: () => (
    <Page title="Feedback" lede="ମତାମତ ସଞ୍ଚୟ ହୁଏ ନାହିଁ।">
      <DemoForm title="Feedback" fields={[
        { name: "name", label: "ନାମ" },
        { name: "message", label: "ମତ", type: "textarea", required: true },
      ]} />
    </Page>
  ),
});
