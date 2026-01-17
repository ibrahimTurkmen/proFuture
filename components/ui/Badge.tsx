"use client";

import React from "react";

export type BadgeVariant =
  | "primary"
  | "accent"
  | "lightGreen"
  | "lightBlue"
  | "beige"
  | "success"
  | "gold";

interface BadgeProps {
  variant?: BadgeVariant;
  children: React.ReactNode;
  className?: string;
}

const variantStyles: Record<BadgeVariant, string> = {
  primary: "bg-cyan text-white",
  accent: "bg-primary-accent text-dark",
  lightGreen: "bg-light-green text-white",
  lightBlue: "bg-light-blue text-dark",
  beige: "bg-beige text-dark",
  success: "bg-success text-white",
  gold: "bg-gold text-dark",
};

// Predefined category badges
export const categoryBadges = {
  yeni: { variant: "primary" as BadgeVariant, label: "YENİ" },
  ozelSayi: { variant: "primary" as BadgeVariant, label: "ÖZEL SAYI" },
  sehir: { variant: "accent" as BadgeVariant, label: "Şehir" },
  cevre: { variant: "lightGreen" as BadgeVariant, label: "Çevre" },
  iklim: { variant: "lightBlue" as BadgeVariant, label: "İklim" },
  arastirmaMakalesi: { variant: "beige" as BadgeVariant, label: "Araştırma Makalesi" },
  deneme: { variant: "beige" as BadgeVariant, label: "Deneme" },
  incelemeMakalesi: { variant: "beige" as BadgeVariant, label: "İnceleme Makalesi" },
};

export function Badge({ variant = "primary", children, className = "" }: BadgeProps) {
  const baseStyles = "inline-flex items-center px-3 py-1 text-sm font-medium rounded-full";

  return <span className={`${baseStyles} ${variantStyles[variant]} ${className}`}>{children}</span>;
}

// Category Badge component for predefined categories
interface CategoryBadgeProps {
  category: keyof typeof categoryBadges;
  className?: string;
}

export function CategoryBadge({ category, className = "" }: CategoryBadgeProps) {
  const { variant, label } = categoryBadges[category];
  return (
    <Badge variant={variant} className={className}>
      {label}
    </Badge>
  );
}

export default Badge;
