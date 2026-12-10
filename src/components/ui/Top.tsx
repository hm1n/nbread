import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * 화면 제목 영역이에요. 제목은 질문이나 상황 설명으로 써요.
 * 설명이 제목을 반복하면 지워요. W5
 */
export function Top({
  title,
  description,
  eyebrow,
  className,
}: {
  title: ReactNode;
  description?: ReactNode;
  eyebrow?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-title-desc pb-title-bottom pt-nav-to-title", className)}>
      {eyebrow && <p className="text-row-detail text-fg-subtle">{eyebrow}</p>}
      <h2 className="text-screen-title [text-wrap:balance]">{title}</h2>
      {description && <p className="text-body-small text-fg-muted">{description}</p>}
    </div>
  );
}
