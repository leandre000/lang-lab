import * as React from "react";
import { cn } from "@/lib/utils";

export type InputProps = React.InputHTMLAttributes<HTMLInputElement>;

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          "flex min-h-11 w-full rounded-[14px] border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-2.5 text-[15px] text-[var(--color-navy)] placeholder:text-[var(--color-muted)]/75 transition-shadow duration-200 focus:border-[#117A73] focus:outline-none focus:ring-3 focus:ring-[#117A73]/20 disabled:cursor-not-allowed disabled:opacity-50",
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
Input.displayName = "Input";

export { Input };
