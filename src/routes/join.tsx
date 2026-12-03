import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState, type FormEvent } from "react";
import { Page } from "@/components/site/chrome";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/join")({
  head: () => ({ meta: [{ title: "Join AISF — କେନ୍ଦ୍ରାପଡ଼ା" }] }),
  component: JoinPage,
});

function makeId() {
  const part = () => Math.random().toString(36).slice(2, 8).toUpperCase();
  return `AISF-KDP-${part()}-${part()}`;
}

function JoinPage() {
  const { t } = useI18n();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [consent, setConsent] = useState(false);
  const [memberId, setMemberId] = useState<string | null>(null);
  const [err, setErr] = useState(false);

  const qrSrc = useMemo(() => {
    if (!memberId) return null;
    const payload = encodeURIComponent(
      JSON.stringify({
        org: "AISF Kendrapara",
        fee: "INR 10",
        mode: "demo",
        id: memberId,
        name: name || "Applicant",
        ts: new Date().toISOString(),
      }),
    );
    return `https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=${payload}`;
  }, [memberId, name]);

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!name.trim() || !/^[0-9+\-\s]{8,15}$/.test(phone) || !consent) {
      setErr(true);
      return;
    }
    setErr(false);
    setMemberId(makeId());
  }

  return (
    <Page title={t("joinTitle")} lede={t("feeNote")}>
      <p className="text-sm text-muted">{t("joinIntro")}</p>

      <form onSubmit={onSubmit} className="mt-6 space-y-4 rounded-xl border border-line bg-surface p-5" noValidate>
        <label className="block text-sm">
          {t("fullName")} <span className="text-primary">*</span>
          <input value={name} onChange={(e) => setName(e.target.value)} className="mt-1 w-full border border-line bg-paper px-3 py-2" required maxLength={80} />
        </label>
        <label className="block text-sm">
          {t("phone")} <span className="text-primary">*</span>
          <input value={phone} onChange={(e) => setPhone(e.target.value)} type="tel" className="mt-1 w-full border border-line bg-paper px-3 py-2" required />
        </label>
        <label className="block text-sm">
          {t("college")}
          <input name="college" className="mt-1 w-full border border-line bg-paper px-3 py-2" maxLength={120} />
        </label>

        <div className="rounded-lg border border-primary/30 bg-paper p-4">
          <p className="font-semibold">{t("memFee")}</p>
          <p className="mt-1 text-2xl font-semibold text-primary">₹10</p>
          <p className="mt-1 text-xs text-muted">{t("feeDemo")}</p>
        </div>

        <label className="flex items-start gap-2 text-sm">
          <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-1" />
          {t("consent")}
        </label>

        <button type="submit" className="rounded-md bg-primary px-4 py-2.5 text-sm font-semibold text-white">
          {t("genQr")}
        </button>
        {err && <p className="text-sm text-deep">{t("formErr")}</p>}
      </form>

      {memberId && qrSrc && (
        <div className="mt-8 rounded-xl border border-line bg-surface p-5 text-center">
          <p className="text-sm text-muted">{t("yourId")}</p>
          <p className="mt-1 font-mono text-lg font-semibold">{memberId}</p>
          <img src={qrSrc} alt={`QR ${memberId}`} className="mx-auto mt-4 rounded-lg border border-line" width={220} height={220} />
          <p className="mt-3 text-xs text-muted">{t("qrHint")}</p>
        </div>
      )}
    </Page>
  );
}
