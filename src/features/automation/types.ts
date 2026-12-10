export type Platform = "android" | "ios";

export type FinancialApp = {
  id: string;
  name: string;
};

export type PermissionState = "granted" | "revoked";

export type AutomationStatus = {
  enabled: boolean;
  platform: Platform;
  permission: PermissionState;
  lastCollectedAt: string | null;
  /** 기기에 남아 아직 서버로 보내지 못한 알림 수 */
  pendingUploadCount: number;
  /** 그룹장이 읽기로 고른 금융 앱 */
  apps: FinancialApp[];
};

/** 화면에 보여줄 상태 하나로 줄인 값이에요. 우선순위는 model.ts에 있어요. */
export type AutomationHealth =
  "disabled" | "permission_revoked" | "pending_uploads" | "stale" | "ok";
