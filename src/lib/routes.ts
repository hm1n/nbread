import type { Route } from "next";

// 화면 주소를 한곳에서 만들어요. 주소가 바뀌어도 여기만 고치면 돼요.
export const routes = {
  home: "/" as Route,
  notifications: "/notifications" as Route,
  review: "/review" as Route,
  group: (groupId: string) => `/groups/${groupId}` as Route,
  groupMembers: (groupId: string) => `/groups/${groupId}/members` as Route,
  paymentRequest: (groupId: string, memberId: string) =>
    `/groups/${groupId}/members/${memberId}/request` as Route,
  transaction: (transactionId: string) => `/transactions/${transactionId}` as Route,
  automation: "/automation" as Route,
  automationSetup: (step?: string) =>
    (step ? `/automation/setup?step=${step}` : "/automation/setup") as Route,
  automationSetupIos: "/automation/setup/ios" as Route,
};
