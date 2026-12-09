import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors",
  {
    variants: {
      variant: {
        default: "border-[var(--color-border)] bg-[var(--color-soft)] text-[var(--color-navy)]",
        teal: "border-[#A8D5D1] bg-[#E3F1F0] text-[#0E655F]",
        amber: "border-[#F5D799] bg-[#FEF6E6] text-[#8C5200]",
        blue: "border-[#BDD6EE] bg-[#EDF4FB] text-[#1B4E80]",
        rose: "border-[#F2C2CB] bg-[#FDF0F2] text-[#9B1E35]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}
