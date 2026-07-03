"use client";

import React from "react";
import { motion, HTMLMotionProps } from "framer-motion";
import { cn } from "@/utils/cn";

type ButtonVariant = "maroon" | "gold" | "outline" | "text" | "outline-gold";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps extends Omit<HTMLMotionProps<"button">, "ref"> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "maroon", size = "md", children, ...props }, ref) => {
    const baseStyles =
      "inline-flex items-center justify-center font-sans font-medium tracking-wide transition-all duration-300 rounded-none focus:outline-none focus:ring-1 focus:ring-brand-gold cursor-pointer";

    const variants: Record<ButtonVariant, string> = {
      maroon:
        "bg-brand-maroon text-brand-cream hover:bg-brand-maroon-light shadow-md hover:shadow-brand-maroon/20 border border-transparent",
      gold: "bg-brand-gold text-brand-dark hover:bg-brand-gold-light shadow-md hover:shadow-brand-gold/20 border border-transparent",
      outline:
        "bg-transparent text-brand-maroon border border-brand-maroon hover:bg-brand-maroon hover:text-brand-cream",
      "outline-gold":
        "bg-transparent text-brand-gold border border-brand-gold hover:bg-brand-gold hover:text-brand-dark",
      text: "bg-transparent text-brand-maroon hover:text-brand-maroon-light relative after:absolute after:bottom-0 after:left-0 after:w-full after:h-[1px] after:bg-brand-maroon after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-300 after:origin-left px-0 pb-1",
    };

    const sizes: Record<ButtonSize, string> = {
      sm: "px-4 py-2 text-xs uppercase tracking-widest",
      md: "px-6 py-3 text-sm uppercase tracking-widest",
      lg: "px-8 py-4 text-base uppercase tracking-widest",
    };

    return (
      <motion.button
        ref={ref}
        whileHover={variant !== "text" ? { scale: 1.02, y: -1 } : {}}
        whileTap={{ scale: 0.98 }}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        {...props}
      >
        {children}
      </motion.button>
    );
  }
);

Button.displayName = "Button";
