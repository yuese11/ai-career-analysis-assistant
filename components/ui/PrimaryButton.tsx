import type { ButtonHTMLAttributes, ReactNode } from "react";

interface PrimaryButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: "solid" | "outline" | "ghost";
}

export function PrimaryButton({
  children,
  className = "",
  variant = "solid",
  ...props
}: PrimaryButtonProps) {
  const variantClassName =
    variant === "solid"
      ? "bg-brand-600 text-white hover:bg-brand-700"
      : variant === "outline"
        ? "border border-brand-600 text-brand-700 hover:bg-brand-50"
        : "text-ink hover:bg-white/70";

  return (
    <button
      className={`inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-semibold transition ${variantClassName} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
