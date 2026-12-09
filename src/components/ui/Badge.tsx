import { cn } from "@/lib/cn";

// 톤은 색 이름이 아니라 의미로 골라요. 상태 어휘는 patterns.md 2장을 따라요.
export type BadgeTone = "positive" | "informative" | "neutral" | "warning" | "critical";

const toneClass: Record<BadgeTone, string> = {
  positive: "bg-bg-positive-weak text-fg-positive",
  informative: "bg-bg-informative-weak text-fg-informative",
  neutral: "bg-bg-neutral-weak text-fg-muted",
  warning: "bg-bg-warning-weak text-fg-warning",
  critical: "bg-bg-critical-weak text-fg-critical",
};

export function Badge({ tone, children }: { tone: BadgeTone; children: string }) {
  return (
    <span
      className={cn(
        "inline-flex h-5 items-center whitespace-nowrap rounded-[6px] px-1.5 text-caption font-semibold",
        toneClass[tone],
      )}
    >
      {children}
    </span>
  );
}
