import React from "react";

type HeadingLevel = "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
type FontWeight = "light" | "regular" | "medium" | "semibold" | "bold";

interface TypographyProps {
  as?: HeadingLevel | "p" | "span";
  weight?: FontWeight;
  children: React.ReactNode;
  className?: string;
}

const headingStyles: Record<HeadingLevel, string> = {
  h1: "text-[32px] leading-[38px]",
  h2: "text-[28px] leading-[36px]",
  h3: "text-[26px] leading-[32px]",
  h4: "text-[24px] leading-[30px]",
  h5: "text-[22px] leading-[28px]",
  h6: "text-[20px] leading-[26px]",
};

const weightStyles: Record<FontWeight, string> = {
  light: "font-light",
  regular: "font-normal",
  medium: "font-medium",
  semibold: "font-semibold",
  bold: "font-bold",
};

const defaultWeights: Record<HeadingLevel, FontWeight> = {
  h1: "bold",
  h2: "bold",
  h3: "semibold",
  h4: "semibold",
  h5: "medium",
  h6: "medium",
};

export function Typography({ as = "p", weight, children, className = "" }: TypographyProps) {
  const Component = as;
  const isHeading = ["h1", "h2", "h3", "h4", "h5", "h6"].includes(as);

  const headingClass = isHeading ? headingStyles[as as HeadingLevel] : "";
  const weightClass = weight
    ? weightStyles[weight]
    : isHeading
      ? weightStyles[defaultWeights[as as HeadingLevel]]
      : "";

  return (
    <Component className={`${headingClass} ${weightClass} ${className}`}>{children}</Component>
  );
}

// Convenience components for headings
export function H1({ children, weight, className = "" }: Omit<TypographyProps, "as">) {
  return (
    <Typography as="h1" weight={weight} className={className}>
      {children}
    </Typography>
  );
}

export function H2({ children, weight, className = "" }: Omit<TypographyProps, "as">) {
  return (
    <Typography as="h2" weight={weight} className={className}>
      {children}
    </Typography>
  );
}

export function H3({ children, weight, className = "" }: Omit<TypographyProps, "as">) {
  return (
    <Typography as="h3" weight={weight} className={className}>
      {children}
    </Typography>
  );
}

export function H4({ children, weight, className = "" }: Omit<TypographyProps, "as">) {
  return (
    <Typography as="h4" weight={weight} className={className}>
      {children}
    </Typography>
  );
}

export function H5({ children, weight, className = "" }: Omit<TypographyProps, "as">) {
  return (
    <Typography as="h5" weight={weight} className={className}>
      {children}
    </Typography>
  );
}

export function H6({ children, weight, className = "" }: Omit<TypographyProps, "as">) {
  return (
    <Typography as="h6" weight={weight} className={className}>
      {children}
    </Typography>
  );
}

export default Typography;
