import { useEffect, useState, type ReactNode } from "react";
import { Controller, useForm, type FieldValues, type Path, type UseFormReturn } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowRight } from "lucide-react";
import { categoryNames, categoryFromSlug } from "@/content/categories";
import { site } from "@/content/site";
import { ChipGroup, Field, inputCls, PrivacyNote, SuccessState } from "./FormFields";
import { Button } from "@/components/ui/button";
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

function FormShell({ onSubmit, submitting, label, children, footer }: { onSubmit: () => void; submitting: boolean; label: string; children: ReactNode; footer?: ReactNode }) {
  return (
    <form noValidate onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2">
      {children}
      <div className="sm:col-span-2">
        {footer}
        <Button type="submit" disabled={submitting} className={pill({ size: "lg" })}>
          {submitting ? "Sending..." : label} <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Button>
        <PrivacyNote />
      </div>
    </form>
  );
}

const fakeSend = () => new Promise((r) => setTimeout(r, 400));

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

export function InquiryForm({ categorySlug = "" }: { categorySlug?: string }) {
  const [done, setDone] = useState(false);
  const f = useForm<Inquiry>({ resolver: zodResolver(inquirySchema), defaultValues: { categories: [], regions: [] } });
  useEffect(() => {
    const category = categoryFromSlug(categorySlug);
    if (category) f.setValue("categories", [category.name]);
  }, [categorySlug, f]);
  const h = useHelpers(f);
  if (done) return <SuccessState />;
  return (
    <FormShell label="Request a dataset" submitting={f.formState.isSubmitting} onSubmit={f.handleSubmit(async () => { await fakeSend(); setDone(true); })}>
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
  categories: z.array(z.string()).min(1, "Choose at least one workplace category"),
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
  if (done) return <SuccessState text="We review every application. If there is a fit, we will contact you about qualification." />;
  return (
    <FormShell
      label="Submit application"
      submitting={f.formState.isSubmitting}
      onSubmit={f.handleSubmit(async () => { await fakeSend(); setDone(true); })}
      footer={<p className="mb-4 rounded-2xl border border-dashed border-teal-dark bg-accent/50 px-4 py-3 text-sm text-navy">{site.noGuarantee}</p>}
    >
      {h.text("team", "Company or team name", { required: true })}
      {h.text("contact", "Contact person and role", { required: true })}
      {h.text("email", "Email", { required: true, type: "email" })}
      {h.text("whatsapp", "WhatsApp number", { required: true, type: "tel" })}
      {h.text("coverage", "Country and cities of operation", { required: true })}
      {h.text("website", "Website or LinkedIn", { type: "url" })}
      {h.chips("categories", "Workplace categories you can access", categoryNames, true)}
      {h.text("contributors", "Number of active contributors")}
      {h.text("phones", "Smartphone models and counts")}
      {h.select("permission", "Can you secure written filming permission?", ["Yes", "No", "Some sites"], true)}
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
  if (done) return <SuccessState text="We will review your submission and contact you if it fits a current need." />;
  return (
    <FormShell label="Submit a dataset" submitting={f.formState.isSubmitting} onSubmit={f.handleSubmit(async () => { await fakeSend(); setDone(true); })}>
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
