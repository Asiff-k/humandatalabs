export type Placeholder<T> = T & { placeholder: boolean };

export const features = {
  /** Dataset licensing path. Set false to hide the route, nav link, home card and footer link. */
  datasetLicensing: true,
};

export const site = {
  name: "HumanData Labs",
  url: "https://humandatalabs.tech",
  tagline: "Working with partners across Asia, Africa, and Latin America.",
  description:
    "Egocentric (first-person) video of people doing genuine work in commercial and industrial workplaces, sourced through vetted regional partners for AI and robotics teams.",
  email: { value: "hello@humandatalabs.tech", placeholder: true },
  whatsapp: { value: "+00 0000 000000", placeholder: true },
  legalEntity: { value: "[Registered company name and address]", placeholder: true },
  noGuarantee: "Applying does not guarantee project allocation. Work is assigned after qualification and approval.",
  onboardingNote: "Detailed technical requirements are provided to approved partners during onboarding.",
  regionsLine: "We work with partners across Asia, Africa, and Latin America. Eligibility varies by project.",
};

export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  description: site.description,
  url: site.url,
  logo: `${site.url}/brand/favicon-512.png`,
};
