export type FaqItem = { q: string; a: string; audience: "buyer" | "vendor" | "all"; placeholder: boolean };

export const faq: FaqItem[] = [
  { q: "What is egocentric data?", a: "Video recorded from a person's own point of view, showing what they see and how their hands interact with objects while they work.", audience: "all", placeholder: false },
  { q: "Do you record in homes?", a: "Yes. Household recordings need permission from the household and consent from everyone who appears. We also record in commercial and industrial workplaces.", audience: "all", placeholder: false },
  { q: "Is filming done with permission?", a: "Yes. Every home needs household permission, every workplace needs written workplace permission, plus and consent from people who appear.", audience: "all", placeholder: false },
  { q: "Can vendors apply from any country?", a: "We work across Asia, Africa, and Latin America. Eligibility depends on the project.", audience: "vendor", placeholder: false },
  { q: "Which phones can contributors use?", a: "Specific models are confirmed per project during onboarding.", audience: "vendor", placeholder: false },
  { q: "How are vendors paid?", a: "Payment is based on approved recording hours under a written agreement. Footage that fails quality review is not billable.", audience: "vendor", placeholder: false },
  { q: "Do you accept existing footage?", a: "Yes, through our dataset licensing review, if origin, consent, and licensing rights can be verified.", audience: "all", placeholder: false },
  { q: "Does applying guarantee work? ", a: "No. Allocation follows qualification, sample review, and approval.", audience: "vendor", placeholder: false },
].map((f) => ({ ...f, q: f.q.trim() })) as FaqItem[];

export const faqJsonLd = (items: FaqItem[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});
