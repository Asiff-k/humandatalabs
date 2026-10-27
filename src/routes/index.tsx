import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/home/Hero";
import { VideoWall } from "@/components/home/VideoWall";
import { AudienceCards, Environments, FaqPreview, HowItWorks, PovWall, Regions, Standards, WhatWeDo, homeFaq } from "@/components/home/Sections";
import { faqJsonLd } from "@/content/faq";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () => {
    const head = pageHead({
      title: "HumanData Labs: POV data from homes and workplaces",
      description:
        "First-person video of real tasks in homes and commercial and industrial workplaces, collected through verified partners for AI and robotics teams.",
      path: "/",
      extraScripts: [faqJsonLd(homeFaq)],
    });
    return { ...head, links: [...head.links, { rel: "preload", as: "image", href: "/media/video/hero-wall.jpg", imageSrcSet: "/media/video/hero-wall-480.webp 480w, /media/video/hero-wall-960.webp 960w, /media/video/hero-wall.jpg 1612w", imageSizes: "100vw", fetchPriority: "high" }] };
  },
  component: Index,
});

function Index() {
  return (
    <main>
      <Hero />
      <VideoWall />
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
