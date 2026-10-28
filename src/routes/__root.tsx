import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";
import { ArrowRight } from "lucide-react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { BridgeArt } from "@/components/site/Illustrations";
import { pill } from "@/components/site/pill";
import { Cursor } from "@/components/site/Cursor";

function NotFoundComponent() {
  return (
    <main className="mx-auto flex max-w-3xl flex-col items-center px-6 py-24 text-center">
      <BridgeArt className="w-full max-w-md opacity-80" />
      <p className="eyebrow mt-6">ERROR 404</p>
      <h1 className="mt-3 text-4xl font-bold md:text-5xl">This bridge leads nowhere</h1>
      <p className="mt-4 text-muted-foreground">The page you are looking for does not exist or has moved.</p>
      <Link to="/" className={pill({ className: "mt-8" })}>
        Back to home <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </Link>
    </main>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <main className="flex min-h-[60vh] items-center justify-center px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold">This page did not load</h1>
        <p className="mt-2 text-sm text-muted-foreground">Something went wrong on our end. Try again or head back home.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button onClick={() => { router.invalidate(); reset(); }} className={pill({ size: "sm" })}>Try again</button>
          <a href="/" className={pill({ variant: "secondary", size: "sm" })}>Go home</a>
        </div>
      </div>
    </main>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: ({ matches }) => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "google-site-verification", content: "2ZFhVjo8pO7Egk5nusAe-LEcHhEBAE82y9-E8tIPytI" },
      { title: "HumanData Labs: Egocentric video datasets" },
      { name: "description", content: "First-person video of genuine work in homes and in commercial and industrial workplaces for AI and robotics teams." },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "HumanData Labs" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "theme-color", content: "#001D47" },
      ...(matches.some((match) => match._notFound || match.status === "notFound") ? [{ name: "robots", content: "noindex" }] : []),
    ],
    links: [
      { rel: "preload", as: "font", type: "font/woff2", href: "/fonts/sora-700.woff2", crossOrigin: "anonymous" },
      { rel: "preload", as: "font", type: "font/woff2", href: "/fonts/inter-400.woff2", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.ico", sizes: "48x48" },
      { rel: "icon", type: "image/png", sizes: "192x192", href: "/brand/icon-192.png" },
      { rel: "apple-touch-icon", href: "/brand/apple-touch-icon.png" },
      { rel: "icon", type: "image/svg+xml", href: "/brand/favicon.svg" },
      { rel: "manifest", href: "/site.webmanifest" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-surface focus:px-4 focus:py-2">
        Skip to content
      </a>
      <div className="dot-grid min-h-screen">
        <Navbar />
        <div id="main">
          <Outlet />
        </div>
        <Footer />
      </div>
      <Cursor />
    </QueryClientProvider>
  );
}
