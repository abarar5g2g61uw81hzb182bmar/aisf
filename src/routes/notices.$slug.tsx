import { createFileRoute, Link } from "@tanstack/react-router";
import { Shell } from "@/components/site/chrome";
import { noticeBody, noticeSummary, noticeTitle, notices } from "@/data/media";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/notices/$slug")({
  head: ({ params }) => ({ meta: [{ title: `${params.slug} — Notice` }] }),
  component: NoticeDetail,
  notFoundComponent: Missing,
});

function NoticeDetail() {
  const { slug } = Route.useParams();
  const { lang, t } = useI18n();
  const n = notices.find((x) => x.slug === slug);
  if (!n) return <Missing />;
  return (
    <Shell>
      <main className="mx-auto max-w-3xl px-4 py-10 anim-fade-up">
        <Link to="/notices" className="text-sm text-deep">
          ← {t("noticeBoard")}
        </Link>
        <p className="mt-4 text-xs tracking-wide text-deep">
          {n.date} · {n.category} · {n.status}
        </p>
        <h1 className="mt-2 text-3xl font-semibold">{noticeTitle(n, lang)}</h1>
        <p className="mt-4">{noticeSummary(n, lang)}</p>
        <p className="mt-3">{noticeBody(n, lang)}</p>
      </main>
    </Shell>
  );
}

function Missing() {
  return (
    <main className="p-10">
      <a href="/notices">← Notices</a>
    </main>
  );
}
