import { createFileRoute } from "@tanstack/react-router";
import { Page } from "@/components/site/chrome";
import { DemoForm } from "@/components/site/forms";

export const Route = createFileRoute("/join")({
  head: () => ({ meta: [{ title: "Join AISF — କେନ୍ଦ୍ରାପଡ଼ା" }] }),
  component: () => (
    <Page title="Join AISF" kicker="Membership Enquiry" lede="ଏହି ଫର୍ମ ସଦସ୍ୟତା ଦେଖାଏ ନାହିଁ। କେବଳ ଇଣ୍ଟରଫେସ ପରୀକ୍ଷା।">
      <DemoForm title="ଆଗ୍ରହ ଫର୍ମ" fields={[
        { name: "name", label: "ପୂରା ନାମ", required: true },
        { name: "phone", label: "ଫୋନ", type: "tel", required: true },
        { name: "email", label: "ଇମେଲ୍", type: "email" },
        { name: "place", label: "ଜିଲ୍ଲା / ବ୍ଲକ୍" },
        { name: "college", label: "ମହାବିଦ୍ୟାଳୟ" },
        { name: "message", label: "କଥା", type: "textarea" },
      ]} />
    </Page>
  ),
});
