import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/site/LegalPage";
import { site } from "@/content/site";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/terms")({
  head: () => pageHead({ title: "Website terms of use | HumanData Labs", description: "Read the terms for using the HumanData Labs website, submitting dataset inquiries, applying as a vendor and sharing existing footage for licensing review.", path: "/terms" }),
  component: () => (
    <LegalPage
      title="Terms of use"
      updated="[DATE]"
      sections={[
        { h: "Legal entity", p: [site.legalEntity.value], placeholder: site.legalEntity.placeholder },
        { h: "Acceptance", p: ["By using this website you agree to these terms. If you do not agree, please do not use the site."] },
        { h: "Use of the website", p: ["You may use the site and its forms for legitimate business purposes. Do not disrupt the site, scrape it at scale or submit false information."] },
        { h: "Buyer inquiries", p: ["Submitting an inquiry does not create an agreement. Dataset scope, delivery and licensing are governed by a separate written agreement."] },
        { h: "Vendor applications", p: ["Applying does not guarantee project allocation. Work is assigned after qualification and approval, under a separate written agreement. Nothing on this site promises work, income, hours, start dates, equipment or advance payment."] },
        { h: "Dataset licensing submissions", p: ["By submitting footage details you confirm you have the right to share them for review. Any licensing is non-exclusive and agreed in writing after verification of origin, consent and rights."] },
        { h: "Footage you submit", p: ["Samples and footage must be recorded lawfully, with household or written workplace permission and consent from people who appear."] },
        { h: "Intellectual property", p: ["Site content, branding and design belong to HumanData Labs."] },
        { h: "Disclaimers and liability", p: ["The site is provided as is. To the extent permitted by law, we are not liable for indirect or consequential losses from using it."] },
        { h: "Contact", p: [`Questions about these terms: ${site.email.value}.`] },
      ]}
    />
  ),
});
