import Link from "next/link";
import type { ReactNode } from "react";
import { PageBanner } from "@/components/ui/Feedback";
import { routes } from "@/lib/routes";
import { getAutomationHealth } from "../model";
import type { AutomationStatus } from "../types";

/**
 * 자동화에 문제가 있을 때만 화면 위에 띄우는 배너예요. P9
 * 입금이 없었다고 단정하지 않고, 무엇을 모르는지와 해결 방법을 함께 말해요.
 */
export function AutomationBanner({
  status,
  retryAction,
}: {
  status: AutomationStatus;
  /** 자동화 상태 화면에서는 이동 대신 바로 다시 보내는 버튼을 넣어요. */
  retryAction?: ReactNode;
}) {
  const health = getAutomationHealth(status);

  switch (health) {
    case "permission_revoked":
      return (
        <PageBanner
          tone="warning"
          message="알림 읽기가 꺼져 있어서 입금을 확인할 수 없어요"
          action={<Link href={routes.automationSetup("permission")}>다시 켜기</Link>}
        />
      );
    case "pending_uploads":
      return (
        <PageBanner
          tone="warning"
          message={`보내지 못한 알림이 ${status.pendingUploadCount}건 있어요`}
          action={retryAction ?? <Link href={routes.automation}>다시 보내기</Link>}
        />
      );
    case "stale":
      return (
        <PageBanner
          tone="informative"
          message="3일 동안 새 알림이 없어요"
          action={<Link href={routes.automation}>상태 확인</Link>}
        />
      );
    case "disabled":
    case "ok":
      return null;
  }
}
