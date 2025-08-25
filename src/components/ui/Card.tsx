// components/ui/Card.tsx
import React from "react";
import clsx from "clsx";
import { theme } from "@/Thems";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export function Card({ className, children, ...props }: CardProps) {
  return (
    <div
      className={clsx(
        `rounded-lg border border-[${theme.colors.accent}] bg-[${theme.colors.fourth}] shadow-md text-[${theme.colors.tertiary}]`,
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export function CardHeader({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={clsx(`p-4 border-b border-[${theme.colors.accent}]`, className)}>
      {children}
    </div>
  );
}

export function CardTitle({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <h3 className={clsx(`text-base font-semibold text-[${theme.colors.tertiary}]`, className)}>
      {children}
    </h3>
  );
}

export function CardContent({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return <div className={clsx("p-4", className)}>{children}</div>;
}
