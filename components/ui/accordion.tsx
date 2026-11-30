"use client";

import * as React from "react";
import * as AccordionPrimitive from "@radix-ui/react-accordion";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";

const Accordion = AccordionPrimitive.Root;

const AccordionItem = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Item>
>(({ className, ...props }, ref) => (
  <AccordionPrimitive.Item
    ref={ref}
    className={cn(
      "rounded-[20px] border border-[#E6E1D6] bg-white px-6 transition-shadow duration-200 hover:shadow-[0_6px_24px_rgba(11,34,57,0.05)]",
      className
    )}
    {...props}
  />
));
AccordionItem.displayName = "AccordionItem";

const AccordionTrigger = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Trigger>
>(({ className, children, ...props }, ref) => (
  <AccordionPrimitive.Header className="flex">
    <AccordionPrimitive.Trigger
      ref={ref}
      className={cn(
        "group flex flex-1 items-center justify-between gap-4 py-5 text-left text-[17px] font-medium text-[#0B2239] transition-colors hover:text-[#0085A8] cursor-pointer min-h-11",
        className
      )}
      {...props}
    >
      <span>{children}</span>
      <span
        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#E6E1D6] bg-[#FAF8F3] text-[#0B2239] transition-transform duration-300 group-data-[state=open]:rotate-45 group-data-[state=open]:border-[#00A88F] group-data-[state=open]:text-[#00A88F]"
        aria-hidden="true"
      >
        <Plus className="h-4 w-4" />
      </span>
    </AccordionPrimitive.Trigger>
  </AccordionPrimitive.Header>
));
AccordionTrigger.displayName = AccordionPrimitive.Trigger.displayName;

const AccordionContent = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Content>
>(({ className, children, ...props }, ref) => (
  <AccordionPrimitive.Content
    ref={ref}
    className="grid overflow-hidden text-[15px] leading-[1.65] text-[#5B6B7B] transition-all duration-300 data-[state=closed]:grid-rows-[0fr] data-[state=closed]:opacity-0 data-[state=open]:grid-rows-[1fr] data-[state=open]:opacity-100"
    {...props}
  >
    <div className={cn("overflow-hidden", className)}>
      <div className="pb-5 pr-10">{children}</div>
    </div>
  </AccordionPrimitive.Content>
));
AccordionContent.displayName = AccordionPrimitive.Content.displayName;

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent };
