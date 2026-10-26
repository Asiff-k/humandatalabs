import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/site/LegalPage";
import { site } from "@/content/site";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/privacy")({
  head: () => pageHead({ title: "Privacy policy | HumanData Labs", description: "How HumanData Labs handles personal data from buyer inquiries, vendor applications, dataset submissions and recorded footage.", path: "/privacy" }),
  component: () => (
    <LegalPage
      title="Privacy policy"
      updated="[DATE]"
      sections={[
        { h: "Who we are", p: ["HumanData Labs (\"we\", \"us\") is a data collection operations team. We source, coordinate and quality-check first-person video recorded in homes and in commercial and industrial workplaces. This policy explains how we handle personal data on this website and in our collection work."] },
        { h: "Legal entity", p: [site.legalEntity.value], placeholder: site.legalEntity.placeholder },
        { h: "Buyer inquiry form", p: ["When you request a dataset we collect your name, company, email, use case, categories, volume, preferred regions, timeline and message. We use this to reply and scope your request."] },
        { h: "Vendor application form", p: ["When you apply as a vendor partner we collect your team name, contact person and role, email, WhatsApp number, areas of operation, website, categories, contributor numbers, device details, permission capability, experience, estimated hours, expected rate and sample links. We use this to assess qualification. Applying does not guarantee project allocation."] },
        { h: "Dataset licensing submission", p: ["When you submit existing footage for review we collect owner and contact details, email, categories and hours, recording region, clip details, camera position, consent and rights status, asking price and sample links. We use this to review the footage and verify origin, consent and rights."] },
        { h: "Footage handling", p: ["Footage is recorded only with household or written workplace permission and consent from people who appear. Customers, sensitive documents, screens and restricted areas must not be filmed. Footage is reviewed before delivery, and footage that fails review is not accepted.", "Licensed existing footage is kept separate from fresh collection and is never presented as newly recorded."] },
        { h: "Sharing", p: ["We share data with service providers that help us operate, under contracts that protect it. Footage is shared with buyers under written agreements. We do not sell form data."] },
        { h: "Retention", p: ["We keep form data for as long as needed for the purpose it was collected, then delete or anonymize it. Retention of footage and consent records is set in project agreements."] },
        { h: "Your rights", p: ["Depending on where you live, you may have the right to access, correct or delete your personal data, or to withdraw consent."] },
        { h: "Contact for requests", p: [`Send privacy requests to ${site.email.value}.`] },
      ]}
    />
  ),
});
