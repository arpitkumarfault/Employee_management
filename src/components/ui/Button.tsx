// components/ui/Button.tsx
import clsx from "clsx";
import { theme } from "@/Thems";

type Variant = "primary" | "secondary" | "ghost";

export function Button({
  children,
  className,
  variant = "primary",
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant }) {
  const styles =
    variant === "primary"
      ? `bg-[${theme.colors.secondary}] text-white hover:bg-opacity-90`
      : variant === "secondary"
      ? `bg-[${theme.colors.accent}] text-white hover:bg-opacity-90`
      : `text-[${theme.colors.tertiary}] hover:bg-[${theme.colors.fourth}]`;

  return (
    <button
      className={clsx(
        "inline-flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition-colors",
        styles,
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
