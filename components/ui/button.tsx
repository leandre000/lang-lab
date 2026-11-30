import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-medium transition-all duration-200 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00A88F] min-h-11 cursor-pointer",
  {
    variants: {
      variant: {
        primary:
          "brand-gradient-bg text-white shadow-[0_6px_20px_rgba(0,133,168,0.24)] hover:shadow-[0_10px_28px_rgba(245,163,0,0.32)] hover:brightness-[1.03] relative overflow-hidden",
        accent:
          "bg-[#0B2239] text-[#FAF8F3] hover:bg-[#F5A300] hover:text-[#0B2239] shadow-[0_6px_20px_rgba(11,34,57,0.14)]",
        ghost:
          "border border-[#E6E1D6] bg-white/70 text-[#0B2239] hover:border-[#00A88F] hover:bg-white",
        ghostDark:
          "border border-white/20 bg-white/5 text-[#FAF8F3] hover:border-[#3DBA8A] hover:bg-white/10",
        link: "text-[#0B2239] underline-offset-4 hover:underline min-h-0 px-0",
      },
      size: {
        default: "px-6 py-3 text-[15px]",
        sm: "px-4 py-2 text-sm min-h-10",
        lg: "px-8 py-3.5 text-base",
        icon: "h-11 w-11 p-0",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
