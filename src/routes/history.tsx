import { createFileRoute } from "@tanstack/react-router";
import { Page } from "@/components/site/chrome";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/history")({
  head: () => ({ meta: [{ title: "History — AISF କେନ୍ଦ୍ରାପଡ଼ା" }] }),
  component: HistoryPage,
});

function HistoryPage() {
  const { t } = useI18n();
  return (
    <Page title={t("histTitle")} lede={t("histLede")}>
      <p>{t("histP1")}</p>
      <p>{t("histP2")}</p>
    </Page>
  );
}
