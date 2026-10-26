import { cva, type VariantProps } from "class-variance-authority";

export const pill = cva(
  "inline-flex items-center justify-center gap-2 rounded-full font-medium active:scale-[0.97] transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-dark disabled:opacity-60 disabled:pointer-events-none whitespace-nowrap",
  {
    variants: {
      variant: {
        primary:
          "bg-primary text-primary-foreground  hover:bg-navy-700 ",
        secondary:
          "bg-surface text-navy  hover:bg-accent",
        onDark:
          "bg-teal text-navy hover:brightness-105 ",
        light: "bg-primary-foreground text-navy  hover:bg-accent",
        outlineLight: "border border-primary-foreground/70 text-primary-foreground hover:bg-primary-foreground/10",
        ghost: "text-navy hover:text-teal-dark",
      },
      size: {
        sm: "h-9 px-4 text-[17px]",
        md: "h-11 px-6 text-[17px]",
        lg: "h-12 px-7 text-[17px]",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

export type PillProps = VariantProps<typeof pill>;
