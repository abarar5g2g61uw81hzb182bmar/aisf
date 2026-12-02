import { createRootRoute, HeadContent, Outlet, Scripts } from "@tanstack/react-router";
import { AuthProvider } from "@/lib/auth/provider";
import { I18nProvider } from "@/lib/i18n";
import { PreviewHostBridge } from "@/components/preview-host-bridge";
import appCss from "../styles.css?url";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "AISF କେନ୍ଦ୍ରାପଡ଼ା" },
      { name: "description", content: "All India Students' Federation, Kendrapara — official-style digital home." },
      { name: "theme-color", content: "#101010" },
    ],
    links: [
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Noto+Sans+Devanagari:wght@400;600;700&family=Noto+Sans+Odia:wght@400;600;700&family=Noto+Sans:wght@400;600;700&display=swap",
      },
      { rel: "manifest", href: "/__grok/manifest.webmanifest" },
      { rel: "apple-touch-icon", href: "/__grok/icon-180.png" },
    ],
  }),
  component: () => (
    <html lang="or" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        <PreviewHostBridge />
        <AuthProvider>
          <I18nProvider>
            <Outlet />
          </I18nProvider>
        </AuthProvider>
        <Scripts />
      </body>
    </html>
  ),
  notFoundComponent: () => (
    <main className="mx-auto max-w-lg px-4 py-24 text-center">
      <h1 className="mt-2 text-3xl font-semibold">ପୃଷ୍ଠା ମିଳିଲା ନାହିଁ</h1>
      <p className="mt-3 text-muted">ଏହି ଠିକଣାରେ କିଛି ନାହିଁ। ମୂଳପୃଷ୍ଠାକୁ ଫେରନ୍ତୁ।</p>
      <a href="/" className="mt-6 inline-block bg-primary px-4 py-2 text-white">ଘର</a>
      <p className="mt-16 text-xs text-muted">Preview - Developed by Abrar</p>
    </main>
  ),
});
