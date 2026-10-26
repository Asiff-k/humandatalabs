import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Field, inputCls, SuccessState } from "./FormFields";
import { pill } from "./pill";

export const volumeOptions = ["Under 100 hours", "100 to 1,000 hours", "1,000 to 10,000 hours", "10,000+ hours", "Not sure yet"];
export const sourceOptions = ["Search", "LinkedIn", "Referral", "Event or conference", "Other"];

export const leadSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name").max(100),
  email: z.string().trim().email("Please enter a valid work email").max(255),
  company: z.string().trim().min(1, "Please enter your company").max(120),
  need: z.string().trim().min(10, "Tell us a bit more (at least 10 characters)").max(2000),
  volume: z.string().optional(),
  source: z.string().optional(),
});
type Lead = z.infer<typeof leadSchema>;

export function ContactForm({ defaultNeed = "", submitLabel = "Send request" }: { defaultNeed?: string; submitLabel?: string }) {
  const [done, setDone] = useState(false);
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<Lead>({
    resolver: zodResolver(leadSchema),
    values: { name: "", email: "", company: "", need: defaultNeed, volume: "", source: "" },
  });

  if (done) return <SuccessState />;

  const onSubmit = async () => {
    // No backend connected yet: show the success state only.
    await new Promise((r) => setTimeout(r, 400));
    setDone(true);
  };

  const err = (k: keyof Lead) => ({ "aria-invalid": !!errors[k], "aria-describedby": errors[k] ? `${k}-error` : undefined });

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-5 sm:grid-cols-2">
      <Field id="name" label="Name" required error={errors.name?.message}>
        <input id="name" autoComplete="name" className={inputCls} {...register("name")} {...err("name")} />
      </Field>
      <Field id="email" label="Work email" required error={errors.email?.message}>
        <input id="email" type="email" autoComplete="email" className={inputCls} {...register("email")} {...err("email")} />
      </Field>
      <Field id="company" label="Company" required error={errors.company?.message} className="sm:col-span-2">
        <input id="company" autoComplete="organization" className={inputCls} {...register("company")} {...err("company")} />
      </Field>
      <Field id="need" label="What do you need captured?" required error={errors.need?.message} className="sm:col-span-2">
        <textarea id="need" rows={4} className={inputCls} placeholder="Tasks, environments, regions, specs" {...register("need")} {...err("need")} />
      </Field>
      <Field id="volume" label="Estimated volume">
        <select id="volume" className={inputCls} {...register("volume")}>
          <option value="">Select</option>
          {volumeOptions.map((o) => <option key={o}>{o}</option>)}
        </select>
      </Field>
      <Field id="source" label="How did you hear about us?">
        <select id="source" className={inputCls} {...register("source")}>
          <option value="">Select</option>
          {sourceOptions.map((o) => <option key={o}>{o}</option>)}
        </select>
      </Field>
      <div className="sm:col-span-2">
        <button type="submit" disabled={isSubmitting} className={pill({ size: "lg" })}>
          {isSubmitting ? "Sending..." : submitLabel} <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </form>
  );
}
