import { createFileRoute } from "@tanstack/react-router";
import { TaskCheck } from "@/components/home/TaskCheck";
import { Hero } from "@/components/home/Hero";
import { VideoWall } from "@/components/home/VideoWall";
import { AudienceCards, Environments, FaqPreview, HowItWorks, PovWall, Regions, Standards, WhatWeDo, homeFaq } from "@/components/home/Sections";
import { faqJsonLd } from "@/content/faq";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () =>
    pageHead({
      title: "HumanData Labs: Egocentric data from real workplaces",
      description:
        "First-person video of people doing genuine tasks in commercial and industrial workplaces, sourced through vetted partners across Asia, Africa and Latin America.",
      path: "/",
      extraScripts: [faqJsonLd(homeFaq)],
    }),
  component: Index,
});

function Index() {
  return (
    <main>
      <Hero />
      <VideoWall />
      <TaskCheck />
      <WhatWeDo />
      <Environments />
      <PovWall />
      <HowItWorks />
      <Standards />
      <Regions />
      <AudienceCards />
      <FaqPreview />
    </main>
  );
}
