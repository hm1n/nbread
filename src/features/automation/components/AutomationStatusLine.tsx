import Link from "next/link";
import { cn } from "@/lib/cn";
import { formatRelative } from "@/lib/format";
import { routes } from "@/lib/routes";
import type { AutomationStatus } from "../types";

/**
 * 문제가 없을 때 화면 아래쪽에 작게 두는 상태 줄이에요. P9
 * 문제가 있으면 이 줄 대신 PageBanner로 위에 올려요.
 */
export function AutomationStatusLine({
  status,
  className,
}: {
  status: Pick<AutomationStatus, "enabled" | "lastCollectedAt">;
  className?: string;
}) {
  const text = !status.enabled
    ? "입금을 직접 확인하고 있어요"
    : status.lastCollectedAt
      ? `자동 확인 중이에요. ${formatRelative(status.lastCollectedAt)}에 확인했어요`
      : "자동 확인 중이에요";

  return (
    <Link
      href={routes.automation}
      className={cn("inline-flex items-center gap-2 text-row-detail text-fg-subtle", className)}
    >
      <span
        aria-hidden="true"
        className={cn(
          "size-[7px] rounded-full",
          status.enabled ? "bg-fg-positive" : "bg-fg-subtle",
        )}
      />
      {text}
    </Link>
  );
}
