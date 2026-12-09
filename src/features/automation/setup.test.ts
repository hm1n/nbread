import { describe, expect, it } from "vitest";
import { nextStep, parseSetupStep, previousStep, stepNumber } from "./setup";

describe("parseSetupStep", () => {
  it("모르는 값이면 첫 단계로 보내요", () => {
    expect(parseSetupStep(undefined)).toBe("intro");
    expect(parseSetupStep("unknown")).toBe("intro");
    expect(parseSetupStep(["consent", "apps"])).toBe("consent");
  });
});

describe("단계 이동", () => {
  it("앞뒤 단계와 번호를 알려줘요", () => {
    expect(stepNumber("consent")).toBe(3);
    expect(previousStep("intro")).toBeNull();
    expect(previousStep("apps")).toBe("intro");
    expect(nextStep("test")).toBe("done");
    expect(nextStep("done")).toBeNull();
  });
});
