import { cva, type VariantProps } from "class-variance-authority";

export const pill = cva(
  "inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-dark disabled:opacity-60 disabled:pointer-events-none whitespace-nowrap",
  {
    variants: {
      variant: {
        primary:
          "bg-primary text-primary-foreground shadow-soft hover:bg-navy-700 hover:shadow-lift",
        secondary:
          "bg-surface text-navy border border-navy hover:bg-accent",
        onDark:
          "bg-teal text-navy hover:brightness-105 shadow-soft",
        light: "bg-primary-foreground text-navy shadow-soft hover:bg-accent",
        outlineLight: "border border-primary-foreground/70 text-primary-foreground hover:bg-primary-foreground/10",
        ghost: "text-navy hover:text-teal-dark",
      },
      size: {
        sm: "h-9 px-4 text-sm",
        md: "h-11 px-6 text-[15px]",
        lg: "h-12 px-7 text-base",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

export type PillProps = VariantProps<typeof pill>;
