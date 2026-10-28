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
  email: { value: "manager@humandatalabs.tech", placeholder: false },
  whatsapp: { value: "+880 1305-273979", href: "https://wa.me/8801305273979", placeholder: false },
  phones: [
    { display: "+880 1305-273979", tel: "tel:+8801305273979" },
    { display: "+880 1707-613617", tel: "tel:+8801707613617" },
    { display: "+880 1747-699172", tel: "tel:+8801747699172" },
  ],
  linkedin: "https://www.linkedin.com/company/144039934/",
  legalEntity: { value: "[Registered company name and address]", placeholder: true },
  noGuarantee: "Applying does not guarantee project allocation. Work is assigned after qualification and approval.",
  onboardingNote: "Detailed technical requirements are provided to approved partners during onboarding.",
  regionsLine: "We work with partners across Asia, Africa, and Latin America. Eligibility varies by project.",
};

export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  description:
    "HumanData Labs (humandatalabs.tech) sources and quality-checks head-mounted, first-person video of real work in homes and workplaces, for robotics and physical AI teams.",
  url: site.url,
  logo: `${site.url}/brand/favicon-512.png`,
  email: site.email.value,
  sameAs: [site.linkedin],
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "sales",
    email: site.email.value,
    telephone: "+8801305273979",
    availableLanguage: ["English"],
  },
  knowsAbout: ["egocentric video data", "first-person video datasets", "physical AI training data", "robotics training data"],
};
