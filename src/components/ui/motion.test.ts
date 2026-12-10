import { describe, expect, it } from "vitest";
import { parseDuration, pressScale } from "./motion";

describe("pressScale", () => {
  it("높이가 기준이면 세로로 2px 줄어들어요", () => {
    expect(pressScale(100, 48)).toBeCloseTo(46 / 48);
  });

  it("넓은 버튼은 너비의 4분의 1이 기준이에요", () => {
    expect(pressScale(432, 56)).toBeCloseTo(106 / 108);
  });

  it("작은 요소도 기준은 24px보다 작아지지 않아요", () => {
    expect(pressScale(20, 16)).toBeCloseTo(22 / 24);
  });
});

describe("parseDuration", () => {
  it("ms와 s 단위를 밀리초로 바꿔요", () => {
    expect(parseDuration("150ms")).toBe(150);
    expect(parseDuration("0.3s")).toBe(300);
    expect(parseDuration("")).toBe(0);
  });
});
