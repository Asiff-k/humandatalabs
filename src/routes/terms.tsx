import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/site/LegalPage";
import { site } from "@/content/site";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/terms")({
  head: () => pageHead({ title: "Terms of use | HumanData Labs", description: "Terms governing use of the HumanData Labs website, sample previews and partner program.", path: "/terms" }),
  component: () => (
    <LegalPage
      title="Terms of use"
      updated="[DATE]"
      sections={[
        { h: "Acceptance", p: ["By using this website you agree to these terms. If you do not agree, please do not use the site."] },
        { h: "Use of the website", p: ["You may browse the site and submit forms for legitimate business purposes. You may not attempt to disrupt the site, scrape it at scale or misuse forms."] },
        { h: "Sample previews", p: ["Previews on this site are short excerpts shown for evaluation only. They may not be downloaded, redistributed or used to train models. Full-resolution footage is licensed separately under NDA and a dataset agreement."] },
        { h: "Datasets and services", p: ["Dataset scope, specs, pricing, licensing and delivery are governed by a separate written agreement between HumanData Labs and the buyer."] },
        { h: "Capture partners", p: ["Partner applications do not create an engagement. Approved partners work under a separate partner agreement covering briefs, consent, QA and payment per approved hour."] },
        { h: "Intellectual property", p: ["Site content, branding and design belong to HumanData Labs. Nothing here grants you a license except as stated."] },
        { h: "Disclaimers and liability", p: ["The site is provided as is. To the extent permitted by law, we are not liable for indirect or consequential losses arising from use of the site."] },
        { h: "Contact", p: [`Questions about these terms: ${site.email.value}.`] },
      ]}
    />
  ),
});
