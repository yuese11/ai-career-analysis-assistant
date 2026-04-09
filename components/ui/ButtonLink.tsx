import Link, { type LinkProps } from "next/link";
import type { ReactNode } from "react";

interface ButtonLinkProps extends LinkProps {
  children: ReactNode;
  className?: string;
  variant?: "solid" | "outline" | "ghost";
}

export function ButtonLink({
  children,
  className = "",
  variant = "solid",
  ...props
}: ButtonLinkProps) {
  const variantClassName =
    variant === "solid"
      ? "bg-[#111111] text-white shadow-[0_12px_36px_rgba(17,17,17,0.18)] hover:bg-[#1c1c1e]"
      : variant === "outline"
        ? "border border-black/10 bg-white/78 text-[#1d1d1f] hover:bg-white"
        : "text-[#1d1d1f] hover:bg-white/70";

  return (
    <Link
      className={`inline-flex items-center justify-center rounded-full px-7 py-3.5 text-[15px] font-medium tracking-[-0.015em] transition duration-200 ${variantClassName} ${className}`}
      {...props}
    >
      {children}
    </Link>
  );
}