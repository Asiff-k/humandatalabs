import { createFileRoute } from "@tanstack/react-router";
import { SectionHeader } from "@/components/site/Reveal";
import { FaqList } from "@/components/home/Blocks";
import { faq, faqJsonLd } from "@/content/faq";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/faq")({
  head: () =>
    pageHead({
      title: "POV data and partner questions | HumanData Labs",
      description: "Answers about first-person data collection, consent, household and workplace permission, vendor qualification and existing footage licensing.",
      path: "/faq",
      extraScripts: [faqJsonLd(faq)],
    }),
  component: () => (
    <main className="mx-auto max-w-3xl px-6 pb-10 pt-16 md:pt-24">
      <SectionHeader as="h1" eyebrow="FAQ" title="Frequently asked questions" />
      <div className="mt-12">
        <FaqList items={faq} twoCol={false} />
      </div>
    </main>
  ),
});
