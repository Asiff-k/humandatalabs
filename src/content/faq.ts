export type FaqItem = { q: string; a: string; placeholder: boolean };

export const faq: FaqItem[] = [
  {
    q: "What kind of data do you collect?",
    a: "First-person video of people doing real tasks: cooking, cleaning, repairs, picking, packing and more. Footage is captured on head or chest mounted smartphones to your spec.",
    placeholder: false,
  },
  {
    q: "Which countries can you capture in?",
    a: "Our contributor and vendor network spans multiple countries across Asia, Africa and Latin America. Share your target regions and we will confirm coverage before scoping.",
    placeholder: true,
  },
  {
    q: "Can you capture a specific task or environment?",
    a: "Yes. Most projects are custom. We source the environments and workers your brief needs, then write task scripts contributors can follow consistently.",
    placeholder: false,
  },
  {
    q: "How do you check quality?",
    a: "A human reviewer checks every clip for framing, blur, hands in frame, task completion and privacy. Only approved clips count toward delivered hours.",
    placeholder: false,
  },
  {
    q: "How do contributors give consent?",
    a: "Every contributor signs an informed consent form that explains how their footage will be used for AI training. Consent records are kept for every delivered clip.",
    placeholder: false,
  },
  {
    q: "How fast can a pilot start?",
    a: "A paid pilot batch typically starts within [X] days of a signed brief, depending on region and task complexity.",
    placeholder: true,
  },
];
