import { createFileRoute } from "@tanstack/react-router";
import { SectionHeader } from "@/components/site/Reveal";
import { FaqList } from "@/components/home/Blocks";
import { faq, faqJsonLd } from "@/content/faq";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/faq")({
  head: () =>
    pageHead({
      title: "FAQ | HumanData Labs",
      description: "Answers about egocentric data, permissions, regions, vendor payment, existing footage and how partner allocation works.",
      path: "/faq",
      extraScripts: [faqJsonLd(faq)],
    }),
  component: () => (
    <main className="site-wrap editorial-section">
      <SectionHeader as="h1" eyebrow="FAQ" title="Common questions" />
      <div className="mt-12">
        <FaqList twoCol={false} />
      </div>
    </main>
  ),
});
