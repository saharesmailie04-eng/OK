import Link from "next/link";
import { cn } from "@/lib/utils";

type ButtonProps = {
  href?: string;
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  className?: string;
  children: React.ReactNode;
  onClick?: () => void;
};

const variants = {
  primary:
    "bg-primary text-white hover:bg-primary-dark shadow-button border border-transparent",
  secondary: "bg-dark text-white hover:bg-dark-soft",
  outline:
    "border border-surface-alt bg-white text-dark hover:bg-surface hover:border-body/20",
  ghost: "text-body hover:text-dark hover:bg-surface",
};

const sizes = {
  sm: "px-[30px] py-[10px] text-caption",
  md: "px-[30px] py-3 text-body-sm",
  lg: "pl-[30px] pr-[54px] py-3 text-body-sm",
};

export function Button({
  href,
  variant = "primary",
  size = "md",
  className,
  children,
  onClick,
}: ButtonProps) {
  const classes = cn(
    "inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-all duration-200",
    variants[variant],
    sizes[size],
    className,
  );

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type="button" onClick={onClick} className={classes}>
      {children}
    </button>
  );
}
