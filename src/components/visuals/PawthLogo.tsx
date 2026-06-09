import { cn } from "@/lib/utils";

type PawthLogoProps = {
  className?: string;
  inverted?: boolean;
};

export function PawthLogo({ className, inverted }: PawthLogoProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 font-heading text-xl font-bold tracking-tight",
        inverted ? "text-white" : "text-dark",
        className,
      )}
    >
      <span
        className={cn(
          "flex h-8 w-8 items-center justify-center rounded-lg text-sm font-bold",
          inverted
            ? "bg-primary text-white"
            : "bg-gradient-to-br from-primary to-accent text-white",
        )}
        aria-hidden
      >
        P
      </span>
      Pawth
    </span>
  );
}
