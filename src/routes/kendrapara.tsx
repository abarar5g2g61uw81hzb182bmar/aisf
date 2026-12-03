import { createFileRoute } from "@tanstack/react-router";
import { Page } from "@/components/site/chrome";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/kendrapara")({
  head: () => ({ meta: [{ title: "AISF Kendrapara" }] }),
  component: KdpPage,
});

function KdpPage() {
  const { t } = useI18n();
  return (
    <Page title={t("kdpTitle")} lede={t("kdpLede")}>
      <p>{t("kdpP1")}</p>
      <p>{t("kdpP2")}</p>
    </Page>
  );
}
