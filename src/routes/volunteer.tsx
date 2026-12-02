import { createFileRoute } from "@tanstack/react-router";
import { Page } from "@/components/site/chrome";
import { DemoForm } from "@/components/site/forms";

export const Route = createFileRoute("/volunteer")({
  head: () => ({ meta: [{ title: "Volunteer — AISF କେନ୍ଦ୍ରାପଡ଼ା" }] }),
  component: () => (
    <Page title="Volunteer Registration" lede="ସ୍ୱେଚ୍ଛାସେବୀ ପଞ୍ଜିକରଣ ହୁଏ ନାହିଁ। ଏହା ଡେମୋ।">
      <DemoForm title="Volunteer" fields={[
        { name: "name", label: "ନାମ", required: true },
        { name: "phone", label: "ଫୋନ", type: "tel", required: true },
        { name: "place", label: "ବ୍ଲକ୍" },
        { name: "message", label: "କେଉଁ କାମରେ ସମୟ ଦେବେ", type: "textarea" },
      ]} />
    </Page>
  ),
});
