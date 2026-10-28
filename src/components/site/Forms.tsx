import { useState, type ReactNode } from "react";
import { Controller, useForm, type FieldValues, type Path, type UseFormReturn } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowRight } from "lucide-react";
import { categoryNames } from "@/content/categories";
import { site } from "@/content/site";
import { ChipGroup, Field, inputCls, PrivacyNote } from "./FormFields";
import { pill } from "./pill";

const req = (msg: string, max = 200) => z.string().trim().min(1, msg).max(max);
const opt = (max = 500) => z.string().trim().max(max).optional();
const email = z.string().trim().email("Please enter a valid email").max(255);

/* Small helpers bound to a form instance */
function useHelpers<T extends FieldValues>(f: UseFormReturn<T>) {
  const errs = f.formState.errors as Record<string, { message?: string } | undefined>;
  const text = (name: Path<T>, label: string, o: { required?: boolean; type?: string; full?: boolean; area?: boolean; placeholder?: string } = {}) => (
    <Field id={name} label={label} required={!!o.required} error={errs[name]?.message} className={o.full || o.area ? "sm:col-span-2" : ""}>
      {o.area ? (
        <textarea id={name} rows={4} className={inputCls} placeholder={o.placeholder} aria-invalid={!!errs[name]} {...f.register(name)} />
      ) : (
        <input id={name} type={o.type ?? "text"} className={inputCls} placeholder={o.placeholder} aria-invalid={!!errs[name]} {...f.register(name)} />
      )}
    </Field>
  );
  const select = (name: Path<T>, label: string, options: string[], required = false, full = false) => (
    <Field id={name} label={label} required={required} error={errs[name]?.message} className={full ? "sm:col-span-2" : ""}>
      <select id={name} className={inputCls} aria-invalid={!!errs[name]} {...f.register(name)}>
        <option value="">Select</option>
        {options.map((o) => <option key={o}>{o}</option>)}
      </select>
    </Field>
  );
  const chips = (name: Path<T>, legend: string, options: string[], required = false) => (
    <Controller
      control={f.control}
      name={name}
      render={({ field }) => (
        <ChipGroup className="sm:col-span-2" legend={legend} options={options} value={(field.value as string[]) ?? []} onChange={field.onChange} required={required} error={errs[name]?.message} />
      )}
    />
  );
  return { text, select, chips, errs };
}

function FormShell({ onSubmit, submitting, label, children, footer, sent }: { onSubmit: () => void; submitting: boolean; label: string; children: ReactNode; footer?: ReactNode; sent?: boolean }) {
  return (
    <form noValidate onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2">
      {children}
      <div className="sm:col-span-2">
        {footer}
        <button type="submit" disabled={submitting} className={pill({ size: "lg" })}>
          {label} <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
        {sent && <MailNote />}
        <PrivacyNote />
      </div>
    </form>
  );
}

/** Builds a prefilled mailto link. Stopgap until a backend stores submissions. */
export function buildMailto(subject: string, rows: [string, unknown][]) {
  const body = rows
    .map(([label, v]) => `${label}: ${Array.isArray(v) ? v.join(", ") : v === true ? "Yes" : v ?? ""}`)
    .join("\n");
  return `mailto:${site.email.value}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

function openMail(href: string) {
  window.location.href = href;
}

function MailNote() {
  return (
    <p role="status" className="mt-4 rounded-2xl border border-border bg-accent/50 px-4 py-3 text-sm text-navy sm:col-span-2">
      Your email app should open with your details filled in. If it does not, email us at{" "}
      <a href={`mailto:${site.email.value}`} className="font-medium text-teal-dark underline">{site.email.value}</a>.
    </p>
  );
}

/* ---------- AI teams inquiry ---------- */
export const inquirySchema = z.object({
  name: req("Please enter your name", 100),
  company: req("Please enter your company", 120),
  email,
  useCase: z.enum(["Robotics", "Physical AI", "Research", "Other"], { errorMap: () => ({ message: "Please choose a use case" }) }),
  categories: z.array(z.string()),
  volume: opt(200),
  regions: z.array(z.string()),
  timeline: opt(200),
  message: opt(2000),
});
type Inquiry = z.infer<typeof inquirySchema>;

export function InquiryForm() {
  const [done, setDone] = useState(false);
  const f = useForm<Inquiry>({ resolver: zodResolver(inquirySchema), defaultValues: { categories: [], regions: [] } });
  const h = useHelpers(f);
  return (
    <FormShell label="Request a dataset" sent={done} submitting={f.formState.isSubmitting} onSubmit={f.handleSubmit((v) => {
      openMail(buildMailto(`Dataset request: ${v.company}`, [["Name", v.name], ["Company", v.company], ["Email", v.email], ["Use case", v.useCase], ["Categories needed", v.categories], ["Estimated volume", v.volume], ["Timeline", v.timeline], ["Preferred regions", v.regions], ["Message", v.message]]));
      setDone(true);
    })}>
      {h.text("name", "Name", { required: true })}
      {h.text("company", "Company", { required: true })}
      {h.text("email", "Email", { required: true, type: "email" })}
      {h.select("useCase", "Use case", ["Robotics", "Physical AI", "Research", "Other"], true)}
      {h.chips("categories", "Categories needed", categoryNames)}
      {h.text("volume", "Estimated volume", { placeholder: "e.g. hours or clips" })}
      {h.text("timeline", "Timeline")}
      {h.chips("regions", "Preferred regions", ["Asia", "Africa", "Latin America", "No preference"])}
      {h.text("message", "Message", { area: true })}
    </FormShell>
  );
}

/* ---------- Vendor application ---------- */
export const vendorSchema = z.object({
  team: req("Please enter your company or team name", 150),
  contact: req("Please enter a contact person and role", 150),
  email,
  whatsapp: req("Please enter a WhatsApp number", 30),
  coverage: req("Please enter your country and cities of operation", 300),
  website: opt(255),
  categories: z.array(z.string()).min(1, "Choose at least one category"),
  contributors: opt(50),
  phones: opt(500),
  permission: z.enum(["Yes", "No", "Some sites"], { errorMap: () => ({ message: "Please choose an option" }) }),
  experience: opt(2000),
  hours: opt(100),
  rate: opt(50),
  sample: opt(500),
  lawful: z.literal(true, { errorMap: () => ({ message: "Please confirm to continue" }) }),
});
type Vendor = z.infer<typeof vendorSchema>;

export function VendorForm() {
  const [done, setDone] = useState(false);
  const f = useForm<Vendor>({ resolver: zodResolver(vendorSchema), defaultValues: { categories: [] } });
  const h = useHelpers(f);
  return (
    <FormShell
      label="Submit application"
      sent={done}
      submitting={f.formState.isSubmitting}
      onSubmit={f.handleSubmit((v) => {
        openMail(buildMailto(`Vendor application: ${v.team}`, [["Company or team name", v.team], ["Contact person and role", v.contact], ["Email", v.email], ["WhatsApp number", v.whatsapp], ["Country and cities of operation", v.coverage], ["Website or LinkedIn", v.website], ["Categories you can access", v.categories], ["Number of active contributors", v.contributors], ["Smartphone models and counts", v.phones], ["Can you secure filming permission (workplace or household)?", v.permission], ["Estimated recording hours over 15 days", v.hours], ["Expected rate per approved hour (USD)", v.rate], ["Sample link", v.sample], ["Previous POV or field data experience", v.experience], ["Samples recorded lawfully with permission and consent", v.lawful]]));
        setDone(true);
      })}
      footer={<p className="mb-4 rounded-2xl border border-dashed border-teal-dark bg-accent/50 px-4 py-3 text-sm text-navy">{site.noGuarantee}</p>}
    >
      {h.text("team", "Company or team name", { required: true })}
      {h.text("contact", "Contact person and role", { required: true })}
      {h.text("email", "Email", { required: true, type: "email" })}
      {h.text("whatsapp", "WhatsApp number", { required: true, type: "tel" })}
      {h.text("coverage", "Country and cities of operation", { required: true })}
      {h.text("website", "Website or LinkedIn", { type: "url" })}
      {h.chips("categories", "Categories you can access", categoryNames, true)}
      {h.text("contributors", "Number of active contributors")}
      {h.text("phones", "Smartphone models and counts")}
      {h.select("permission", "Can you secure filming permission (workplace or household)?", ["Yes", "No", "Some sites"], true)}
      {h.text("hours", "Estimated recording hours over 15 days")}
      {h.text("rate", "Expected rate per approved hour (USD)")}
      {h.text("sample", "Sample link (optional)", { type: "url" })}
      {h.text("experience", "Previous POV or field data experience", { area: true })}
      <div className="sm:col-span-2">
        <label className="flex items-start gap-3 text-sm text-navy">
          <input type="checkbox" className="mt-0.5 h-4 w-4 accent-[var(--teal-dark)]" aria-invalid={!!h.errs["lawful"]} {...f.register("lawful")} />
          <span>We confirm samples were recorded lawfully with permission and consent. <span className="text-teal-dark">*</span></span>
        </label>
        {h.errs["lawful"] && <p className="mt-1 text-sm text-destructive" role="alert">{h.errs["lawful"].message}</p>}
      </div>
    </FormShell>
  );
}

/* ---------- Dataset licensing submission ---------- */
export const licensingSchema = z.object({
  owner: req("Please enter the owner or company name", 150),
  contact: req("Please enter a contact person", 100),
  email,
  hoursPerCategory: req("Please list categories and hours per category", 2000),
  country: req("Please enter the country where footage was recorded", 100),
  clipInfo: opt(200),
  camera: z.enum(["Head-mounted", "Other"]).optional().or(z.literal("")),
  consent: z.enum(["Yes", "No", "Partly"], { errorMap: () => ({ message: "Please choose an option" }) }),
  rights: z.enum(["Yes", "No"], { errorMap: () => ({ message: "Please choose an option" }) }),
  price: opt(50),
  sample: opt(500),
});
type Licensing = z.infer<typeof licensingSchema>;

export function LicensingForm() {
  const [done, setDone] = useState(false);
  const f = useForm<Licensing>({ resolver: zodResolver(licensingSchema) });
  const h = useHelpers(f);
  return (
    <FormShell label="Submit a dataset" sent={done} submitting={f.formState.isSubmitting} onSubmit={f.handleSubmit((v) => {
      openMail(buildMailto(`Dataset licensing: ${v.owner}`, [["Owner or company name", v.owner], ["Contact person", v.contact], ["Email", v.email], ["Country where recorded", v.country], ["Categories and hours per category", v.hoursPerCategory], ["Clip length and resolution", v.clipInfo], ["Camera position", v.camera], ["Consent and workplace permission documented?", v.consent], ["Do you hold rights to license non-exclusively?", v.rights], ["Asking price per hour (USD)", v.price], ["Sample link", v.sample]]));
      setDone(true);
    })}>
      {h.text("owner", "Owner or company name", { required: true })}
      {h.text("contact", "Contact person", { required: true })}
      {h.text("email", "Email", { required: true, type: "email" })}
      {h.text("country", "Country where recorded", { required: true })}
      {h.text("hoursPerCategory", "Categories and hours per category", { required: true, area: true })}
      {h.text("clipInfo", "Clip length and resolution")}
      {h.select("camera", "Camera position", ["Head-mounted", "Other"])}
      {h.select("consent", "Consent and workplace permission documented?", ["Yes", "No", "Partly"], true)}
      {h.select("rights", "Do you hold rights to license non-exclusively?", ["Yes", "No"], true)}
      {h.text("price", "Asking price per hour (USD)")}
      {h.text("sample", "Sample link", { type: "url" })}
    </FormShell>
  );
}
