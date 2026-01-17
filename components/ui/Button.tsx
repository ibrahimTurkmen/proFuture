"use client";

import React from "react";
import { LucideIcon } from "lucide-react";
import { motion } from "framer-motion";

export type ButtonVariant = "primary" | "secondary" | "outline" | "ghost" | "success";
export type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: LucideIcon;
  iconPosition?: "left" | "right";
  isLoading?: boolean;
  fullWidth?: boolean;
  children?: React.ReactNode;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-primary text-white hover:bg-primary-dark disabled:bg-gray disabled:cursor-not-allowed rounded-xl",
  secondary:
    "bg-white text-primary border-2 border-primary hover:bg-primary hover:text-white disabled:border-gray disabled:text-gray disabled:cursor-not-allowed",
  outline:
    "bg-transparent text-primary border border-stroke hover:border-primary hover:bg-primary/5 disabled:border-gray disabled:text-gray disabled:cursor-not-allowed",
  ghost:
    "bg-transparent text-primary hover:bg-primary/10 disabled:text-gray disabled:cursor-not-allowed",
  success: "bg-success text-white hover:bg-success/90 disabled:bg-gray disabled:cursor-not-allowed",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "px-3 py-1.5 text-sm gap-1.5",
  md: "px-4 py-2 text-base gap-2",
  lg: "px-6 py-3 text-lg gap-2.5",
};

const iconOnlySizeStyles: Record<ButtonSize, string> = {
  sm: "p-1.5",
  md: "p-2",
  lg: "p-3",
};

export function Button({
  variant = "primary",
  size = "md",
  icon: Icon,
  iconPosition = "right",
  isLoading = false,
  fullWidth = false,
  children,
  className = "",
  disabled,
  onClick,
  ...props
}: ButtonProps) {
  const isIconOnly = Icon && !children;

  const baseStyles =
    "inline-flex items-center justify-center font-medium !rounded-[50px] transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary/50";

  const sizeClass = isIconOnly ? iconOnlySizeStyles[size] : sizeStyles[size];
  const widthClass = fullWidth ? "w-full" : "";

  return (
    <motion.button
      className={`${baseStyles} ${variantStyles[variant]} ${sizeClass} ${widthClass} ${className}`}
      disabled={disabled || isLoading}
      onClick={onClick}
      whileHover={{ scale: disabled ? 1 : 1.02 }}
      whileTap={{ scale: disabled ? 1 : 0.98 }}
      transition={{ type: "spring", stiffness: 400, damping: 17 }}
      {...(props as any)}
    >
      {isLoading ? (
        <span className="animate-spin h-4 w-4 border-2 border-current border-t-transparent rounded-full" />
      ) : (
        <>
          {Icon && iconPosition === "left" && (
            <motion.div
              whileHover={{ x: -2 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
            >
              <Icon className="w-5 h-5" />
            </motion.div>
          )}
          {children}
          {Icon && iconPosition === "right" && (
            <motion.div
              whileHover={{ x: 2 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
            >
              <Icon className="w-5 h-5" />
            </motion.div>
          )}
        </>
      )}
    </motion.button>
  );
}

export default Button;
