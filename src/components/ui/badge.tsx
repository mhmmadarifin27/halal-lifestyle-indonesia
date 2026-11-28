import * as React from "react";
import { cn } from "@/lib/utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "sky" | "azure" | "alert" | "neutral";
}

export function Badge({
  className,
  variant = "sky",
  children,
  ...props
}: BadgeProps) {
  const variants = {
    sky: "bg-[#E5F5FA] text-[#0369A1] border-[#98D4E4]/80",
    azure: "bg-[#0284C7]/10 text-[#0284C7] border-[#0284C7]/25",
    alert: "bg-[#FFFBEB] text-[#B45309] border-[#D97706]/35",
    neutral: "bg-slate-100 text-[#475569] border-slate-200",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-semibold tracking-wide border",
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
