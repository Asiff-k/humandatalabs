import { cn } from "@/lib/utils";

/** Renders a small "PLACEHOLDER" pill when `show` is true. Flip the content flag to remove. */
export function PlaceholderPill({ show = true, className, onDark = false }: { show?: boolean; className?: string; onDark?: boolean }) {
  if (!show) return null;
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-dashed px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.12em]",
        onDark ? "border-teal text-teal" : "border-teal-dark bg-surface text-teal-dark",
        className,
      )}
    >
      Placeholder
    </span>
  );
}
