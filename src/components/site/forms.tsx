import { useState, type FormEvent } from "react";

type Field = { name: string; label: string; type?: string; required?: boolean };

export function DemoForm({
  title,
  fields,
}: {
  title: string;
  fields: Field[];
}) {
  const [state, setState] = useState<"idle" | "ok" | "err">("idle");
  const [consent, setConsent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const email = String(data.get("email") || "");
    const phone = String(data.get("phone") || "");
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setState("err");
      return;
    }
    if (phone && !/^[0-9+\-\s]{8,15}$/.test(phone)) {
      setState("err");
      return;
    }
    if (!consent) {
      setState("err");
      return;
    }
    setState("ok");
    e.currentTarget.reset();
    setConsent(false);
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4 border border-line bg-surface p-5" noValidate>
      <h2 className="text-xl font-semibold">{title}</h2>
      <p className="text-sm text-muted">ଏହା କେବଳ preview। ତଥ୍ୟ ପଠାଯାଏ ନାହିଁ ଓ ସଞ୍ଚୟ ହୁଏ ନାହିଁ।</p>
      {fields.map((f) => (
        <label key={f.name} className="block text-sm">
          {f.label} {f.required && <span className="text-primary">*</span>}
          {f.type === "textarea" ? (
            <textarea name={f.name} required={f.required} maxLength={800} className="mt-1 w-full border border-line bg-paper px-3 py-2" rows={4} />
          ) : (
            <input name={f.name} type={f.type || "text"} required={f.required} maxLength={120} className="mt-1 w-full border border-line bg-paper px-3 py-2" />
          )}
        </label>
      ))}
      <label className="flex items-start gap-2 text-sm">
        <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-1" />
        ମୁଁ ବୁଝିଛି ଯେ ଏହା ଏକ ପ୍ରଦର୍ଶନ ଫର୍ମ, ପ୍ରକୃତ ଆବେଦନ ନୁହେଁ।
      </label>
      <div className="flex gap-3">
        <button type="submit" className="bg-primary px-4 py-2 text-sm font-semibold text-white">ଦେଖନ୍ତୁ</button>
        <button type="reset" className="border border-line px-4 py-2 text-sm" onClick={() => setState("idle")}>Reset</button>
      </div>
      {state === "ok" && <p className="bg-paper p-3 text-sm" role="status">ପ୍ରଦର୍ଶନ ସଫଳ। କୌଣସି ବାର୍ତ୍ତା AISF ପାଖକୁ ଯାଇନାହିଁ।</p>}
      {state === "err" && <p className="bg-paper p-3 text-sm text-deep" role="alert">ଇମେଲ୍, ଫୋନ କିମ୍ବା ସମ୍ମତି ଯାଞ୍ଚ କରନ୍ତୁ।</p>}
    </form>
  );
}
