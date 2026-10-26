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
    <main className="mx-auto max-w-3xl px-6 pb-10 pt-16 md:pt-24">
      <SectionHeader as="h1" eyebrow="FAQ" title="Frequently asked questions" />
      <div className="mt-12">
        <FaqList twoCol={false} />
      </div>
    </main>
  ),
});
