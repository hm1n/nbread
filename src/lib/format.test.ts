import { describe, expect, it } from "vitest";
import {
  formatDate,
  formatDateTime,
  formatPeriod,
  formatRelative,
  formatTime,
  formatWon,
  initialOf,
} from "./format";

const now = new Date("2026-12-09T06:00:00Z"); // 한국 시간 12월 9일 오후 3:00

describe("formatWon", () => {
  it("쉼표와 원을 붙여 끝까지 써요", () => {
    expect(formatWon(4250)).toBe("4,250원");
    expect(formatWon(1234567)).toBe("1,234,567원");
    expect(formatWon(0)).toBe("0원");
  });
});

describe("formatDate", () => {
  it("올해면 연도를 빼요", () => {
    expect(formatDate("2026-12-05T06:12:00Z", now)).toBe("12월 5일");
  });

  it("다른 해면 연도를 붙여요", () => {
    expect(formatDate("2025-11-25T06:12:00Z", now)).toBe("2025년 11월 25일");
  });

  it("한국 시간 기준으로 날짜를 정해요", () => {
    expect(formatDate("2026-12-04T15:30:00Z", now)).toBe("12월 5일");
  });
});

describe("formatTime", () => {
  it("오전과 오후를 붙여 12시간제로 써요", () => {
    expect(formatTime("2026-12-05T06:12:00Z")).toBe("오후 3:12");
    expect(formatTime("2026-12-05T01:05:00Z")).toBe("오전 10:05");
    expect(formatTime("2026-12-04T15:05:00Z")).toBe("오전 12:05");
    expect(formatTime("2026-12-05T03:00:00Z")).toBe("오후 12:00");
  });
});

describe("formatDateTime", () => {
  it("날짜와 시각을 이어 써요", () => {
    expect(formatDateTime("2026-12-05T06:12:00Z", now)).toBe("12월 5일 오후 3:12");
  });
});

describe("formatRelative", () => {
  it("1분 안이면 방금이에요", () => {
    expect(formatRelative("2026-12-09T05:59:40Z", now)).toBe("방금");
  });

  it("1시간 안이면 분 단위예요", () => {
    expect(formatRelative("2026-12-09T05:57:00Z", now)).toBe("3분 전");
  });

  it("오늘이면 시각이에요", () => {
    expect(formatRelative("2026-12-09T01:05:00Z", now)).toBe("오전 10:05");
  });

  it("그 전이면 날짜예요", () => {
    expect(formatRelative("2026-12-06T01:05:00Z", now)).toBe("12월 6일");
  });
});

describe("formatPeriod", () => {
  it("정산 기간을 월로 써요", () => {
    expect(formatPeriod("2026-12")).toBe("12월");
    expect(formatPeriod("2027-01")).toBe("1월");
  });
});

describe("initialOf", () => {
  it("이름 첫 글자를 돌려줘요", () => {
    expect(initialOf("김민지")).toBe("김");
    expect(initialOf("  박준호")).toBe("박");
  });
});
