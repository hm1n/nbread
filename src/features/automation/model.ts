import type { AutomationHealth, AutomationStatus } from "./types";

/** 이 시간 동안 새 알림이 없으면 사용자에게 상태를 확인하라고 알려요. */
export const STALE_AFTER_MS = 3 * 24 * 60 * 60 * 1000;

/**
 * 여러 문제가 겹치면 사용자가 먼저 고쳐야 하는 것부터 보여줘요.
 * 권한이 꺼지면 새 알림이 오지 않으니 전송 실패보다 먼저예요.
 */
export function getAutomationHealth(
  status: AutomationStatus,
  now: Date = new Date(),
): AutomationHealth {
  if (!status.enabled) return "disabled";
  if (status.permission === "revoked") return "permission_revoked";
  if (status.pendingUploadCount > 0) return "pending_uploads";
  if (
    !status.lastCollectedAt ||
    now.getTime() - new Date(status.lastCollectedAt).getTime() > STALE_AFTER_MS
  ) {
    return "stale";
  }
  return "ok";
}
