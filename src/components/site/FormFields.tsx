import type { ReactNode } from "react";
import { CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

export const inputCls =
  "w-full rounded-xl border border-input bg-surface px-4 py-3 text-[15px] text-navy placeholder:text-muted-foreground/70 transition-colors focus:border-teal-dark focus:outline-none focus:ring-2 focus:ring-teal-dark/20 aria-[invalid=true]:border-destructive";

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

export function SuccessState({ title = "Thanks, we will be in touch.", text }: { title?: string; text?: string }) {
  return (
    <div className="flex flex-col items-center py-12 text-center" role="status">
      <CheckCircle2 className="h-12 w-12 text-teal-dark" aria-hidden="true" />
      <p className="mt-4 font-display text-2xl font-semibold text-navy">{title}</p>
      {text && <p className="mt-2 max-w-sm text-muted-foreground">{text}</p>}
    </div>
  );
}
