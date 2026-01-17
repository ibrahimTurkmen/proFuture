import React from "react";

interface ToggleOption {
  value: string;
  label: string;
  disabled?: boolean;
}

interface ToggleButtonGroupProps {
  options: ToggleOption[];
  value: string;
  onChange: (value: string) => void;
  className?: string;
}

export function ToggleButtonGroup({
  options,
  value,
  onChange,
  className = "",
}: ToggleButtonGroupProps) {
  const baseStyles =
    "px-4 py-2 text-sm font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary/50 first:rounded-l-lg last:rounded-r-lg";
  const activeStyles = "bg-primary text-white";
  const inactiveStyles = "bg-white text-dark border border-stroke hover:bg-primary/10";
  const disabledStyles = "bg-gray/20 text-gray cursor-not-allowed";

  return (
    <div className={`inline-flex ${className}`} role="group">
      {options.map((option) => (
        <button
          key={option.value}
          onClick={() => !option.disabled && onChange(option.value)}
          disabled={option.disabled}
          className={`${baseStyles} ${
            option.disabled
              ? disabledStyles
              : value === option.value
                ? activeStyles
                : inactiveStyles
          } ${option.value !== options[0].value ? "-ml-px" : ""}`}
          aria-pressed={value === option.value}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

export default ToggleButtonGroup;
