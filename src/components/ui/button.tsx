import * as React from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "ocean" | "sky" | "outline" | "outlineLight" | "ghost";
  size?: "sm" | "md" | "lg";
  pill?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "primary",
      size = "md",
      pill = false,
      children,
      ...props
    },
    ref
  ) => {
    const baseStyles =
      "inline-flex items-center justify-center font-semibold tracking-tight transition-all duration-200 ease-[cubic-bezier(0.4,0,0.2,1)] active:scale-[0.985] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] focus-visible:ring-offset-2 disabled:opacity-55 disabled:pointer-events-none cursor-pointer select-none";

    const variants = {
      primary:
        "bg-[#0284C7] text-white hover:bg-[#0369A1] active:bg-[#075985] shadow-xs hover:shadow-md",
      ocean:
        "bg-[#0369A1] text-white hover:bg-[#0284C7] active:bg-[#075985] shadow-xs hover:shadow-md",
      sky:
        "bg-[#98D4E4] text-[#075985] hover:bg-[#7CCCE4] active:bg-[#66C2DF] shadow-xs hover:shadow-md",
      outline:
        "border border-[#0284C7]/35 bg-white text-[#0369A1] hover:border-[#0284C7] hover:text-[#0284C7] hover:bg-[#F2FAFC]",
      outlineLight:
        "border border-white/75 bg-white/10 text-white hover:bg-white hover:text-[#0369A1]",
      ghost:
        "text-[#475569] hover:text-[#0369A1] hover:bg-[#F2FAFC]",
    };

    const sizes = {
      sm: "text-xs px-4 py-2 gap-1.5",
      md: "text-sm px-5 py-2.5 gap-2",
      lg: "text-[15px] px-6 py-3.5 gap-2.5",
    };

    return (
      <button
        ref={ref}
        className={cn(
          baseStyles,
          variants[variant],
          sizes[size],
          pill ? "rounded-full" : "rounded-xl",
          className
        )}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
