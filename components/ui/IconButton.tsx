"use client";

import React from "react";
import { LucideIcon } from "lucide-react";

export type IconButtonVariant = "primary" | "secondary" | "outline" | "ghost" | "social";
export type IconButtonSize = "sm" | "md" | "lg";
export type IconButtonShape = "square" | "rounded" | "circle";

interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  icon: LucideIcon;
  variant?: IconButtonVariant;
  size?: IconButtonSize;
  shape?: IconButtonShape;
  isLoading?: boolean;
  label?: string; // For accessibility
}

const variantStyles: Record<IconButtonVariant, string> = {
  primary:
    "bg-primary text-white hover:bg-primary-dark disabled:bg-gray disabled:cursor-not-allowed",
  secondary:
    "bg-white text-primary border-2 border-primary hover:bg-primary hover:text-white disabled:border-gray disabled:text-gray disabled:cursor-not-allowed",
  outline:
    "bg-transparent text-dark border border-stroke hover:border-primary hover:text-primary disabled:border-gray disabled:text-gray disabled:cursor-not-allowed",
  ghost:
    "bg-transparent text-dark hover:bg-primary/10 hover:text-primary disabled:text-gray disabled:cursor-not-allowed",
  social:
    "bg-primary text-white hover:bg-primary-dark disabled:bg-gray disabled:cursor-not-allowed",
};

const sizeStyles: Record<IconButtonSize, { button: string; icon: string }> = {
  sm: { button: "p-1.5", icon: "w-4 h-4" },
  md: { button: "p-2", icon: "w-5 h-5" },
  lg: { button: "p-3", icon: "w-6 h-6" },
};

const shapeStyles: Record<IconButtonShape, string> = {
  square: "rounded-none",
  rounded: "rounded-lg",
  circle: "rounded-full",
};

export function IconButton({
  icon: Icon,
  variant = "outline",
  size = "md",
  shape = "rounded",
  isLoading = false,
  label,
  className = "",
  disabled,
  ...props
}: IconButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary/50";

  return (
    <button
      className={`${baseStyles} ${variantStyles[variant]} ${sizeStyles[size].button} ${shapeStyles[shape]} ${className}`}
      disabled={disabled || isLoading}
      aria-label={label}
      {...props}
    >
      {isLoading ? (
        <span
          className={`animate-spin border-2 border-current border-t-transparent rounded-full ${sizeStyles[size].icon}`}
        />
      ) : (
        <Icon className={`max-[1599px]:w-4 max-[1599px]:h-4 ${sizeStyles[size].icon}`} />
      )}
    </button>
  );
}

export default IconButton;
