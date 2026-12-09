import type { Route } from "next";
import { formatDate } from "@/lib/format";
import { routes } from "@/lib/routes";
import type { AppNotification, AppNotificationTarget } from "./types";

export function notificationHref(target: AppNotificationTarget): Route {
  switch (target.type) {
    case "transaction":
      return routes.transaction(target.transactionId);
    case "review":
      return routes.review;
    case "automation":
      return routes.automation;
    case "group":
      return routes.group(target.groupId);
  }
}

export type NotificationDay = { label: string; items: AppNotification[] };

/** 최신순 목록을 날짜별로 묶어요. 오늘은 "오늘", 어제는 "어제"라고 써요. */
export function groupNotificationsByDay(
  items: AppNotification[],
  now: Date = new Date(),
): NotificationDay[] {
  const today = formatDate(now, now);
  const yesterday = formatDate(new Date(now.getTime() - 24 * 60 * 60 * 1000), now);
  const days: NotificationDay[] = [];

  for (const item of items) {
    const date = formatDate(item.createdAt, now);
    const label = date === today ? "오늘" : date === yesterday ? "어제" : date;
    const last = days.at(-1);
    if (last?.label === label) last.items.push(item);
    else days.push({ label, items: [item] });
  }
  return days;
}
