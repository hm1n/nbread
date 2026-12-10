import { describe, expect, it } from "vitest";
import { getAutomationHealth } from "./model";
import type { AutomationStatus } from "./types";

const now = new Date("2026-12-09T06:00:00Z");

const healthy: AutomationStatus = {
  enabled: true,
  platform: "android",
  permission: "granted",
  lastCollectedAt: "2026-12-09T05:57:00Z",
  pendingUploadCount: 0,
  apps: [],
};

describe("getAutomationHealth", () => {
  it("문제가 없으면 ok예요", () => {
    expect(getAutomationHealth(healthy, now)).toBe("ok");
  });

  it("꺼져 있으면 다른 상태보다 먼저예요", () => {
    expect(getAutomationHealth({ ...healthy, enabled: false, permission: "revoked" }, now)).toBe(
      "disabled",
    );
  });

  it("권한 해제가 전송 실패보다 먼저예요", () => {
    expect(
      getAutomationHealth({ ...healthy, permission: "revoked", pendingUploadCount: 2 }, now),
    ).toBe("permission_revoked");
  });

  it("보내지 못한 알림이 있으면 알려요", () => {
    expect(getAutomationHealth({ ...healthy, pendingUploadCount: 2 }, now)).toBe("pending_uploads");
  });

  it("사흘 넘게 새 알림이 없으면 stale이에요", () => {
    expect(getAutomationHealth({ ...healthy, lastCollectedAt: "2026-12-05T06:00:00Z" }, now)).toBe(
      "stale",
    );
    expect(getAutomationHealth({ ...healthy, lastCollectedAt: null }, now)).toBe("stale");
  });
});
