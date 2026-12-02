import { createFileRoute } from "@tanstack/react-router";
import { Page } from "@/components/site/chrome";
import { DemoForm } from "@/components/site/forms";

export const Route = createFileRoute("/enquiry")({
  head: () => ({ meta: [{ title: "Enquiry — AISF କେନ୍ଦ୍ରାପଡ଼ା" }] }),
  component: () => (
    <Page title="Submit an Enquiry" lede="ପ୍ରଶ୍ନ ପଠାଯାଏ ନାହିଁ। ସଫଳ ବାର୍ତ୍ତା କେବଳ ସ୍କ୍ରିନ୍‌ରେ।">
      <DemoForm title="Enquiry" fields={[
        { name: "name", label: "ନାମ", required: true },
        { name: "email", label: "ଇମେଲ୍", type: "email", required: true },
        { name: "subject", label: "ବିଷୟ", required: true },
        { name: "message", label: "ବିବରଣୀ", type: "textarea", required: true },
      ]} />
    </Page>
  ),
});
