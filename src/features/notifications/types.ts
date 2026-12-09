export type AppNotificationKind = "auto_settled" | "needs_review" | "permission_off" | "all_paid";

export type AppNotificationTarget =
  | { type: "transaction"; transactionId: string }
  | { type: "review" }
  | { type: "automation" }
  | { type: "group"; groupId: string };

/** 금융 알림 원문이나 계좌번호는 담지 않아요. */
export type AppNotification = {
  id: string;
  kind: AppNotificationKind;
  title: string;
  detail: string;
  createdAt: string;
  target: AppNotificationTarget;
};
