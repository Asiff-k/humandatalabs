import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/home/Hero";
import { Contact, Faq, HowItWorks, Network, PartnerBand, SamplesWall, Services, SpecSheet, StatsBand } from "@/components/home/Sections";
import { faq } from "@/content/faq";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () =>
    pageHead({
      title: "HumanData Labs: Egocentric video datasets for robotics and AI",
      description:
        "First-person video of real people doing real work, captured by a vetted global network and checked by human QA. Datasets for robotics, embodied AI and video models.",
      path: "/",
      extraScripts: [
        {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        },
      ],
    }),
  component: Index,
});

function Index() {
  return (
    <main>
      <Hero />
      <SamplesWall />
      <Services />
      <HowItWorks />
      <SpecSheet />
      <Network />
      <StatsBand />
      <PartnerBand />
      <Faq />
      <Contact />
    </main>
  );
}
