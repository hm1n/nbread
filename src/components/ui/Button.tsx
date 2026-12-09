import Link from "next/link";
import type { Route } from "next";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

// 규칙: brand와 neutral 강한 버튼은 합쳐서 한 화면에 하나예요. 외곽선 버튼은 쓰지 않아요. P1

export type ButtonVariant = "brand" | "neutral" | "weak" | "critical" | "ghost";
export type ButtonSize = "cta" | "large" | "medium" | "small";

const variantClass: Record<ButtonVariant, string> = {
  brand: "bg-bg-brand-solid text-fg-on-solid active:bg-bg-brand-solid-pressed",
  neutral: "bg-bg-neutral-solid text-fg-on-solid active:bg-bg-neutral-solid-pressed",
  weak: "bg-bg-neutral-weak text-fg-neutral active:bg-bg-neutral-weak-pressed",
  critical: "bg-bg-critical-solid text-fg-on-solid active:bg-bg-critical-solid-pressed",
  ghost: "bg-transparent text-fg-muted active:bg-bg-transparent-pressed",
};

const sizeClass: Record<ButtonSize, string> = {
  cta: "h-14 rounded-lg px-6 text-button-cta",
  large: "h-12 rounded-md px-5 text-button",
  medium: "h-10 rounded-[10px] px-4 text-button",
  small: "h-8 rounded-sm px-3 text-[0.8125rem] font-semibold",
};

export function buttonClass({
  variant = "brand",
  size = "large",
  fullWidth = false,
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
}) {
  return cn(
    "inline-flex select-none items-center justify-center whitespace-nowrap transition-[background-color,transform] duration-fast ease-standard active:scale-[0.98] disabled:pointer-events-none disabled:bg-bg-disabled disabled:text-fg-disabled",
    variantClass[variant],
    sizeClass[size],
    fullWidth && "w-full",
  );
}

type CommonProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  className?: string;
  children: ReactNode;
};

export function Button({
  variant,
  size,
  fullWidth,
  className,
  type = "button",
  ...props
}: CommonProps & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type={type}
      className={cn(buttonClass({ variant, size, fullWidth }), className)}
      {...props}
    />
  );
}

export function ButtonLink({
  variant,
  size,
  fullWidth,
  className,
  href,
  children,
}: CommonProps & { href: Route }) {
  return (
    <Link href={href} className={cn(buttonClass({ variant, size, fullWidth }), className)}>
      {children}
    </Link>
  );
}
