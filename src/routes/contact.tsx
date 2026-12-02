import { createFileRoute } from "@tanstack/react-router";
import { Page } from "@/components/site/chrome";
import { DemoForm } from "@/components/site/forms";

export const Route = createFileRoute("/contact")({
  head: () => ({ meta: [{ title: "Contact — AISF କେନ୍ଦ୍ରାପଡ଼ା" }] }),
  component: () => (
    <Page title="Contact Us" kicker="ଯୋଗାଯୋଗ" lede="ଅଧିକୃତ ଫୋନ ଓ ଠିକଣା ଯାଞ୍ଚ ହେବା ପର୍ଯ୍ୟନ୍ତ ଲେଖାଯାଇନାହିଁ। ଫର୍ମ କେଉଁଠାକୁ ଯାଏ ନାହିଁ।">
      <DemoForm title="ବାର୍ତ୍ତା" fields={[
        { name: "name", label: "ପୂରା ନାମ", required: true },
        { name: "phone", label: "ଫୋନ", type: "tel" },
        { name: "email", label: "ଇମେଲ୍", type: "email", required: true },
        { name: "place", label: "ଜିଲ୍ଲା / ବ୍ଲକ୍" },
        { name: "subject", label: "ବିଷୟ", required: true },
        { name: "message", label: "ବାର୍ତ୍ତା", type: "textarea", required: true },
      ]} />
    </Page>
  ),
});
