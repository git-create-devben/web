"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { ButtonHTMLAttributes, forwardRef } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: "primary" | "secondary" | "ghost";
    size?: "sm" | "md" | "lg";
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = "primary", size = "md", children, ...props }, ref) => {
        const baseStyles = "font-medium rounded-full transition-all duration-300";

        const variants = {
            primary: "bg-primary text-primary-foreground hover:bg-primary/90 hover:scale-105",
            secondary: "bg-secondary text-secondary-foreground border border-foreground/20 hover:bg-secondary/80",
            ghost: "text-foreground hover:bg-foreground/10",
        };

        const sizes = {
            sm: "px-4 py-2 text-sm",
            md: "px-8 py-3 text-base",
            lg: "px-10 py-4 text-lg",
        };

        return (
            <motion.button
                ref={ref}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={cn(baseStyles, variants[variant], sizes[size], className)}
                {...(props as any)}
            >
                {children}
            </motion.button>
        );
    }
);

Button.displayName = "Button";

export default Button;
