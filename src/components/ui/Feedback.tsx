import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Icon, type IconName } from "./Icon";

// 화면 안에서 상태를 알리는 컴포넌트예요. PageBanner, Callout, Result

type BannerTone = "warning" | "critical" | "informative";

const bannerTone: Record<BannerTone, { box: string; icon: string; name: IconName }> = {
  warning: { box: "bg-bg-warning-weak", icon: "text-fg-warning", name: "warning" },
  critical: { box: "bg-bg-critical-weak", icon: "text-fg-critical", name: "warning" },
  informative: { box: "bg-bg-informative-weak", icon: "text-fg-informative", name: "info" },
};

/**
 * 화면 위에 붙어 계속 보이는 상태 알림이에요. 한 화면에 하나예요.
 * 경고와 오류는 닫을 수 없고, 해결 행동을 오른쪽에 둬요.
 */
export function PageBanner({
  tone,
  message,
  action,
}: {
  tone: BannerTone;
  message: ReactNode;
  action?: ReactNode;
}) {
  const style = bannerTone[tone];
  return (
    <div
      role="status"
      className={cn("mx-inset mb-2 flex items-center gap-2.5 rounded-md px-4 py-3.5", style.box)}
    >
      <Icon name={style.name} size={20} className={cn("flex-none", style.icon)} />
      <p className="flex-1 text-[0.875rem] leading-5">{message}</p>
      {action && <div className="flex-none text-[0.875rem] font-semibold">{action}</div>}
    </div>
  );
}

/** 본문 안의 국소적인 안내예요. 링크를 주요 행동처럼 쓰지 않아요. */
export function Callout({ children, action }: { children: ReactNode; action?: ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5 rounded-md bg-bg-informative-weak p-4 text-[0.875rem] leading-5">
      <p>{children}</p>
      {action && <div className="font-semibold text-fg-informative">{action}</div>}
    </div>
  );
}

/** 빈 상태, 완료, 실패를 같은 틀로 보여줘요. 실패에는 다시 시도할 방법을 함께 줘요. */
export function Result({
  icon,
  title,
  description,
  action,
  className,
}: {
  icon: IconName;
  title: string;
  description?: ReactNode;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-1 flex-col items-center justify-center gap-2.5 px-gutter pb-20 text-center",
        className,
      )}
    >
      <span className="mb-3 grid size-16 place-items-center rounded-full bg-bg-neutral-weak text-fg-muted">
        <Icon name={icon} size={30} strokeWidth={1.8} />
      </span>
      <h2 className="text-sheet-title">{title}</h2>
      {description && <p className="text-body-small text-fg-muted">{description}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}
