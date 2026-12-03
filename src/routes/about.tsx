import { createFileRoute } from "@tanstack/react-router";
import { Page } from "@/components/site/chrome";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: [{ title: "About AISF — AISF କେନ୍ଦ୍ରାପଡ଼ା" }] }),
  component: AboutPage,
});

function AboutPage() {
  const { t } = useI18n();
  return (
    <Page title={t("aboutTitle")} lede={t("aboutLede")}>
      <p>{t("aboutP1")}</p>
      <p>{t("aboutP2")}</p>
      <p>{t("aboutP3")}</p>
    </Page>
  );
}
