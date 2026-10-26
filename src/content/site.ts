export type Placeholder<T> = T & { placeholder: boolean };

export const site = {
  name: "HumanData Labs",
  description:
    "Egocentric (first-person) video datasets for robotics, embodied AI and video model teams. Captured by a vetted global network, checked by human QA.",
  email: { value: "hello@yourdomain.com", placeholder: true },
  linkedin: { value: "https://www.linkedin.com/", placeholder: true },
  replyTime: { value: "[X] BUSINESS DAY", placeholder: true },
  pilotTurnaround: { value: "[X] days", placeholder: true },
  story: {
    placeholder: true,
    paragraphs: [
      "HumanData Labs started with a simple observation: models that act in the physical world learn best from people doing real work in real places. Most available video is staged, third-person, or scraped without consent.",
      "We built a network of contributors and capture vendors who record everyday tasks from a first-person view, and a QA process that checks every hour before it is delivered. Replace this paragraph with the founding story.",
    ],
  },
  team: [
    { initials: "AB", name: "Founder name", role: "Co-founder, CEO", placeholder: true },
    { initials: "CD", name: "Founder name", role: "Co-founder, Operations", placeholder: true },
    { initials: "EF", name: "Team member", role: "Head of QA", placeholder: true },
  ],
};

export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  description: site.description,
  logo: "/brand/favicon-512.png",
  email: site.email.value,
};
