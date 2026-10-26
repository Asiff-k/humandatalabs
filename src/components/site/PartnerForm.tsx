import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { Field, inputCls, SuccessState } from "./FormFields";
import { pill } from "./pill";
import { cn } from "@/lib/utils";

export const teamSizes = ["Just me", "2 to 10", "11 to 50", "50+"];
export const environments = ["Homes", "Kitchens", "Restaurants", "Retail stores", "Warehouses", "Factories", "Workshops", "Outdoor"];

export const partnerSchema = z.object({
  org: z.string().trim().min(1, "Please enter an organization or full name").max(150),
  contact: z.string().trim().min(1, "Please enter a contact person").max(100),
  email: z.string().trim().email("Please enter a valid email").max(255),
  whatsapp: z.string().trim().max(30).optional(),
  country: z.string().trim().min(1, "Please enter your country").max(80),
  teamSize: z.string().optional(),
  devices: z.string().trim().max(300).optional(),
  environments: z.array(z.string()),
  experience: z.string().trim().max(2000).optional(),
});
type Partner = z.infer<typeof partnerSchema>;

export function PartnerForm() {
  const [done, setDone] = useState(false);
  const { register, control, handleSubmit, formState: { errors, isSubmitting } } = useForm<Partner>({
    resolver: zodResolver(partnerSchema),
    defaultValues: { environments: [] },
  });
  if (done) return <SuccessState title="Thanks, we will be in touch." text="Our partner team reviews every application and will reach out with a test task." />;
  const inv = (k: keyof Partner) => ({ "aria-invalid": !!errors[k], "aria-describedby": errors[k] ? `${k}-error` : undefined });

  return (
    <form
      noValidate
      onSubmit={handleSubmit(async () => {
        await new Promise((r) => setTimeout(r, 400));
        setDone(true);
      })}
      className="grid gap-5 sm:grid-cols-2"
    >
      <Field id="org" label="Organization or full name" required error={errors.org?.message}>
        <input id="org" className={inputCls} {...register("org")} {...inv("org")} />
      </Field>
      <Field id="contact" label="Contact person" required error={errors.contact?.message}>
        <input id="contact" autoComplete="name" className={inputCls} {...register("contact")} {...inv("contact")} />
      </Field>
      <Field id="email" label="Email" required error={errors.email?.message}>
        <input id="email" type="email" autoComplete="email" className={inputCls} {...register("email")} {...inv("email")} />
      </Field>
      <Field id="whatsapp" label="WhatsApp number">
        <input id="whatsapp" type="tel" autoComplete="tel" className={inputCls} {...register("whatsapp")} />
      </Field>
      <Field id="country" label="Country" required error={errors.country?.message}>
        <input id="country" autoComplete="country-name" className={inputCls} {...register("country")} {...inv("country")} />
      </Field>
      <Field id="teamSize" label="Team size">
        <select id="teamSize" className={inputCls} {...register("teamSize")}>
          <option value="">Select</option>
          {teamSizes.map((t) => <option key={t}>{t}</option>)}
        </select>
      </Field>
      <Field id="devices" label="Devices you use" className="sm:col-span-2">
        <input id="devices" className={inputCls} placeholder="e.g. iPhone 13, Samsung Galaxy S22" {...register("devices")} />
      </Field>
      <fieldset className="sm:col-span-2">
        <legend className="mb-2 text-sm font-medium text-navy">Environments you can access</legend>
        <Controller
          control={control}
          name="environments"
          render={({ field }) => (
            <div className="flex flex-wrap gap-2">
              {environments.map((e) => {
                const on = field.value.includes(e);
                return (
                  <button
                    type="button"
                    key={e}
                    aria-pressed={on}
                    onClick={() => field.onChange(on ? field.value.filter((v) => v !== e) : [...field.value, e])}
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-sm font-medium transition-colors",
                      on ? "border-teal-dark bg-accent text-navy" : "border-border bg-surface text-navy-700 hover:border-teal-dark",
                    )}
                  >
                    {on && <Check className="h-3.5 w-3.5 text-teal-dark" aria-hidden="true" />} {e}
                  </button>
                );
              })}
            </div>
          )}
        />
      </fieldset>
      <Field id="experience" label="Previous data collection experience" className="sm:col-span-2">
        <textarea id="experience" rows={4} className={inputCls} {...register("experience")} />
      </Field>
      <div className="sm:col-span-2">
        <button type="submit" disabled={isSubmitting} className={pill({ size: "lg" })}>
          {isSubmitting ? "Sending..." : "Submit application"} <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </form>
  );
}
