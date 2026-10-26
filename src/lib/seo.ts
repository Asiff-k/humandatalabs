import { features, organizationJsonLd } from "../content/site";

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
      { property: "og:url", content: path },
      { property: "og:site_name", content: "HumanData Labs" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
    links: [{ rel: "canonical", href: path }],
    scripts: [organizationJsonLd, ...extraScripts].map((j) => ({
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
