"use client";

import { Toaster as Sonner } from "sonner";

export function Toaster() {
  return (
    <Sonner
      position="bottom-right"
      toastOptions={{
        style: {
          background: "#FFFFFF",
          color: "#0B2239",
          border: "1px solid #E6E1D6",
          borderRadius: "16px",
          boxShadow: "0 12px 32px rgba(11, 34, 57, 0.12)",
        },
      }}
    />
  );
}
