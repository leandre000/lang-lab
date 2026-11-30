import * as React from "react";
import { cn } from "@/lib/utils";

export type TextareaProps = React.TextareaHTMLAttributes<HTMLTextAreaElement>;

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, ...props }, ref) => {
    return (
      <textarea
        className={cn(
          "flex min-h-[112px] w-full rounded-[14px] border border-[#E6E1D6] bg-white px-4 py-3 text-[15px] text-[#0B2239] placeholder:text-[#5B6B7B]/75 transition-shadow duration-200 focus:border-[#00A88F] focus:outline-none focus:ring-3 focus:ring-[#00A88F]/20 disabled:cursor-not-allowed disabled:opacity-50",
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
Textarea.displayName = "Textarea";

export { Textarea };
