import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-medium transition-all duration-200 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#117A73] min-h-11 cursor-pointer",
  {
    variants: {
      variant: {
        primary:
          "bg-[#117A73] text-white shadow-[0_6px_18px_rgba(17,122,115,0.22)] hover:bg-[#0E655F]",
        amber:
          "bg-[#F0A63C] text-[#17202A] font-semibold shadow-[0_6px_18px_rgba(240,166,60,0.28)] hover:bg-[#DE9328]",
        navy:
          "bg-[#17202A] text-[#FAF9F5] hover:bg-[#23303E] shadow-[0_6px_18px_rgba(23,32,42,0.16)]",
        white:
          "bg-white text-[#17202A] border border-[#E4E2DB] hover:bg-[#FAF9F5] shadow-xs",
        outlineDark:
          "border border-white/25 bg-white/5 text-[#FAF9F5] hover:border-[#F0A63C] hover:bg-white/10",
        ghost:
          "border border-[#E4E2DB] bg-white/75 text-[#17202A] hover:border-[#117A73] hover:bg-white",
        destructive:
          "bg-[#9B1E35] text-white hover:bg-[#7F172B]",
        link: "text-[#117A73] underline-offset-4 hover:underline min-h-0 px-0",
      },
      size: {
        default: "px-6 py-2.5 text-[15px]",
        sm: "px-4 py-2 text-sm min-h-10",
        lg: "px-7 py-3 text-base",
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
