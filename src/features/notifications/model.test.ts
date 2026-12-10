import { describe, expect, it } from "vitest";
import { groupNotificationsByDay, notificationHref } from "./model";
import type { AppNotification } from "./types";

const now = new Date("2026-12-09T06:00:00Z"); // 한국 시간 12월 9일 오후 3:00

function notification(id: string, createdAt: string): AppNotification {
  return { id, kind: "needs_review", title: id, detail: "", createdAt, target: { type: "review" } };
}

describe("groupNotificationsByDay", () => {
  it("오늘, 어제, 날짜 순으로 묶어요", () => {
    const days = groupNotificationsByDay(
      [
        notification("a", "2026-12-09T05:00:00Z"),
        notification("b", "2026-12-09T01:00:00Z"),
        notification("c", "2026-12-08T03:00:00Z"),
        notification("d", "2026-12-06T03:00:00Z"),
      ],
      now,
    );
    expect(days.map((day) => [day.label, day.items.map((item) => item.id)])).toEqual([
      ["오늘", ["a", "b"]],
      ["어제", ["c"]],
      ["12월 6일", ["d"]],
    ]);
  });
});

describe("notificationHref", () => {
  it("알림 대상에 맞는 화면으로 보내요", () => {
    expect(notificationHref({ type: "transaction", transactionId: "t1" })).toBe("/transactions/t1");
    expect(notificationHref({ type: "review" })).toBe("/review");
    expect(notificationHref({ type: "group", groupId: "g1" })).toBe("/groups/g1");
  });
});
