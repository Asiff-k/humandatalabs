import { cn } from "@/lib/utils";

/** Renders a small "Placeholder" pill when `show` is true. Flip the content flag to remove. */
export function PlaceholderPill({ show = true, className, onDark = false }: { show?: boolean; className?: string; onDark?: boolean }) {
  if (!show) return null;
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2 py-1 font-sans text-[13px] font-medium",
        onDark ? "bg-navy text-teal" : "bg-secondary text-navy",
        className,
      )}
    >
      Placeholder
    </span>
  );
}
