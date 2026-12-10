import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Icon } from "./Icon";

/** 목록 묶음 제목이에요. 건수는 제목 바로 뒤에 같은 크기 subtle 색으로 붙여요. */
export function ListHeader({ title, count }: { title: string; count?: number }) {
  return (
    <h3 className="mb-section-head text-section-title">
      {title}
      {count !== undefined && <span className="ml-1 text-fg-subtle tabular-nums">{count}</span>}
    </h3>
  );
}

/** 묶음 하나예요. 묶음 사이는 40px로 띄워요. */
export function ListSection({
  title,
  count,
  children,
  className,
}: {
  title?: string;
  count?: number;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={cn("flex flex-col [&+&]:mt-section", className)}>
      {title && <ListHeader title={title} count={count} />}
      {children}
    </section>
  );
}

/**
 * 처리가 끝난 묶음을 접어 둘 때 써요. P7
 * 제목은 한 단계 낮춰 보여주고, 브라우저 기본 details로 열고 닫아서 스크립트가 필요 없어요.
 * 높이가 바뀌는 모션은 ::details-content를 아는 브라우저에서만 보여요. 나머지는 열 때 서서히 나타나요.
 */
export function CollapsibleSection({
  title,
  count,
  children,
}: {
  title: string;
  count: number;
  children: ReactNode;
}) {
  return (
    <details className="motion-collapsible group mt-5">
      <summary className="-mx-2 flex cursor-pointer list-none items-center justify-between rounded-md px-2 py-row-y text-body-small transition-colors duration-fast ease-standard active:bg-bg-transparent-pressed font-semibold text-fg-muted [&::-webkit-details-marker]:hidden">
        <span>
          {title} <span className="tabular-nums">{count}</span>
        </span>
        <Icon
          name="chevron-down"
          size={18}
          className="text-fg-subtle transition-transform duration-base ease-standard group-open:rotate-180 motion-reduce:transition-none"
        />
      </summary>
      {children}
    </details>
  );
}
