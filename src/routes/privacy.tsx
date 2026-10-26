import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/site/LegalPage";
import { site } from "@/content/site";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/privacy")({
  head: () => pageHead({ title: "Privacy policy | HumanData Labs", description: "How HumanData Labs collects, uses and protects personal data from website forms and contributor footage.", path: "/privacy" }),
  component: () => (
    <LegalPage
      title="Privacy policy"
      updated="[DATE]"
      sections={[
        { h: "Who we are", p: ["HumanData Labs (\"we\", \"us\") collects and delivers egocentric video datasets. This policy explains how we handle personal data on this website and in our capture programs."] },
        { h: "Data we collect via forms", p: ["Contact form: name, work email, company, project description, estimated volume and referral source.", "Partner application: organization or name, contact person, email, WhatsApp number, country, team size, devices, environments and experience."] },
        { h: "How we use it", p: ["We use form data to reply to your request, scope projects, evaluate partner applications and manage our relationship with you. We do not sell form data."] },
        { h: "Contributor footage", p: ["Footage is recorded only after informed, documented consent. Contributors are told how footage will be used for AI training. Faces of bystanders, documents and other sensitive details are reviewed during QA and removed or excluded where required.", "Consent records are stored alongside each delivered clip so buyers can audit provenance."] },
        { h: "Sharing and processors", p: ["We share data with service providers that help us operate (hosting, email, storage) under contracts that protect your data. Datasets are delivered to buyers under written agreements."] },
        { h: "Retention", p: ["We keep form data for as long as needed for the purpose it was collected, then delete or anonymize it. Retention periods for footage are set per project agreement."] },
        { h: "Your rights", p: ["Depending on where you live, you may have the right to access, correct, delete or restrict use of your personal data, and to withdraw consent."] },
        { h: "Contact for requests", p: [`Send privacy requests to ${site.email.value}. We will respond within the time required by applicable law.`] },
      ]}
    />
  ),
});
