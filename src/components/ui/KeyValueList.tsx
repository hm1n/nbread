import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export type KeyValueItem = {
  label: string;
  value: ReactNode;
  tone?: "default" | "warning";
};

/** 입금 정보나 상태처럼 이름과 값을 나란히 보여줘요. */
export function KeyValueList({ items, className }: { items: KeyValueItem[]; className?: string }) {
  return (
    <dl className={cn("flex flex-col", className)}>
      {items.map((item) => (
        <div key={item.label} className="flex justify-between gap-4 py-2.5 text-body-small">
          <dt className="flex-none text-fg-muted">{item.label}</dt>
          <dd
            className={cn(
              "text-right font-medium tabular-nums",
              item.tone === "warning" && "text-fg-warning",
            )}
          >
            {item.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
