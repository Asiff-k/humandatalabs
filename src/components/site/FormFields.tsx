import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { Check, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const inputCls =
  "w-full rounded-xl border border-input bg-surface px-4 py-3 text-[17px] text-navy placeholder:text-muted-foreground/70 transition-colors focus:border-teal-dark focus:outline-none focus:ring-2 focus:ring-teal-dark/20 aria-[invalid=true]:border-destructive";

export function Field({
  id,
  label,
  required,
  error,
  children,
  className,
}: {
  id: string;
  label: string;
  required?: boolean;
  error?: string | undefined;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <label htmlFor={id} className="text-sm font-medium text-navy">
        {label}
        {required && <span className="text-teal-dark"> *</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="text-sm text-destructive" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

export function ChipGroup({
  legend,
  options,
  value,
  onChange,
  required,
  error,
  className,
}: {
  legend: string;
  options: string[];
  value: string[];
  onChange: (v: string[]) => void;
  required?: boolean;
  error?: string | undefined;
  className?: string;
}) {
  return (
    <fieldset className={className}>
      <legend className="mb-2 text-sm font-medium text-navy">
        {legend}
        {required && <span className="text-teal-dark"> *</span>}
      </legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => {
          const on = value.includes(o);
          return (
            <Button
              type="button"
              key={o}
              aria-pressed={on}
              onClick={() => onChange(on ? value.filter((v) => v !== o) : [...value, o])}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-left text-sm font-medium transition-colors",
                on ? "border-teal-dark bg-accent text-navy" : "border-border bg-surface text-navy-700 hover:border-teal-dark",
              )}
            >
              {on && <Check className="h-3.5 w-3.5 shrink-0 text-teal-dark" aria-hidden="true" />} {o}
            </Button>
          );
        })}
      </div>
      {error && <p className="mt-2 text-sm text-destructive" role="alert">{error}</p>}
    </fieldset>
  );
}

export function PrivacyNote() {
  return (
    <p className="mt-3 text-sm text-muted-foreground">
      By submitting, you agree to our{" "}
      <Link to="/privacy" className="font-medium text-teal-dark underline-offset-2 hover:underline">
        Privacy Policy
      </Link>
      .
    </p>
  );
}

export function SuccessState({ title = "Thanks, we will be in touch.", text }: { title?: string; text?: string }) {
  return (
    <div className="flex flex-col items-center py-12 text-center" role="status">
      <CheckCircle2 className="h-12 w-12 text-teal-dark" aria-hidden="true" />
      <p className="mt-4 font-display text-2xl font-semibold text-navy">{title}</p>
      {text && <p className="mt-2 max-w-sm text-muted-foreground">{text}</p>}
    </div>
  );
}
