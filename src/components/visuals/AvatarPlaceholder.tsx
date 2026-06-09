import { cn } from "@/lib/utils";

type AvatarPlaceholderProps = {
  initials: string;
  className?: string;
  size?: "sm" | "md" | "lg";
};

const sizes = {
  sm: "h-10 w-10 text-sm",
  md: "h-16 w-16 text-lg",
  lg: "h-48 w-48 text-4xl",
};

export function AvatarPlaceholder({
  initials,
  className,
  size = "md",
}: AvatarPlaceholderProps) {
  return (
    <div
      className={cn(
        "flex shrink-0 items-center justify-center rounded-[20px] bg-gradient-to-br from-primary/20 via-surface-blue to-accent/20 font-heading font-bold text-primary",
        sizes[size],
        className,
      )}
      aria-hidden
    >
      {initials}
    </div>
  );
}
