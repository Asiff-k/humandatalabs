import { features, organizationJsonLd, site } from "../content/site";

export function pageHead({
  title,
  description,
  path,
  extraScripts = [],
}: {
  title: string;
  description: string;
  path: string;
  extraScripts?: object[];
}) {
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${site.url}${path === "/" ? "" : path}` },
      { property: "og:image", content: `${site.url}/brand/og-image.jpg` },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "HumanData Labs: real hands, real work, real life" },
      { property: "og:site_name", content: "HumanData Labs" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: `${site.url}/brand/og-image.jpg` },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
    links: [{ rel: "canonical", href: `${site.url}${path === "/" ? "" : path}` }],
    scripts: [organizationJsonLd, ...extraScripts, ...(path === "/" ? [{
      "@context": "https://schema.org", "@type": "WebSite", name: site.name, url: site.url,
    }] : [{
      "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: site.url },
        { "@type": "ListItem", position: 2, name: title.split(" | ")[0], item: `${site.url}${path}` },
      ],
    }])].map((j) => ({
      type: "application/ld+json",
      children: JSON.stringify(j),
    })),
  };
}

export const publicRoutes = [
  "/",
  "/ai-teams",
  "/vendors",
  ...(features.datasetLicensing ? ["/dataset-licensing"] : []),
  "/quality",
  "/faq",
  "/contact",
  "/privacy",
  "/terms",
  "/credits",
];

export function sitemapXml() {
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${publicRoutes.map((path) => `  <url><loc>${site.url}${path === "/" ? "" : path}</loc></url>`).join("\n")}
</urlset>`;
}
