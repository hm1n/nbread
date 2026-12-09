import { describe, expect, it } from "vitest";
import {
  groupStatusView,
  paidCountText,
  partitionSettlements,
  settlementDetailText,
  summarizeSettlements,
} from "./model";
import type { Member, Settlement } from "./types";

const base = {
  groupId: "g",
  period: "2026-12",
  amount: 4250,
  method: null,
  paidAt: null,
  transactionId: null,
};

const settlements: Settlement[] = [
  {
    ...base,
    id: "s1",
    memberId: "m1",
    status: "paid",
    method: "manual",
    paidAt: "2026-12-01T00:00:00Z",
  },
  { ...base, id: "s2", memberId: "m2", status: "needs_review" },
  { ...base, id: "s3", memberId: "m3", status: "unpaid" },
  {
    ...base,
    id: "s4",
    memberId: "m4",
    status: "paid",
    method: "auto",
    paidAt: "2026-12-03T06:12:00Z",
  },
];

const members: Member[] = ["m1", "m2", "m3", "m4"].map((id) => ({
  id,
  groupId: "g",
  name: id,
  role: "member",
  shareAmount: 4250,
  depositorAliases: [],
}));

describe("summarizeSettlements", () => {
  it("받은 금액과 남은 금액, 상태별 건수를 세요", () => {
    expect(summarizeSettlements(settlements)).toEqual({
      memberCount: 4,
      paidCount: 2,
      needsReviewCount: 1,
      unpaidCount: 1,
      receivedAmount: 8500,
      remainingAmount: 8500,
      progress: 0.5,
    });
  });

  it("정산이 없으면 진행률은 0이에요", () => {
    expect(summarizeSettlements([]).progress).toBe(0);
  });
});

describe("groupStatusView", () => {
  it("확인 필요가 미납보다 먼저예요", () => {
    expect(groupStatusView(summarizeSettlements(settlements))).toEqual({
      label: "확인필요",
      tone: "informative",
    });
  });

  it("미납만 있으면 건수를 붙여요", () => {
    const onlyUnpaid = settlements.filter((item) => item.status !== "needs_review");
    expect(groupStatusView(summarizeSettlements(onlyUnpaid)).label).toBe("미납 1");
  });

  it("모두 냈으면 납부완료예요", () => {
    const allPaid = settlements.filter((item) => item.status === "paid");
    expect(groupStatusView(summarizeSettlements(allPaid)).tone).toBe("positive");
    expect(paidCountText(summarizeSettlements(allPaid))).toBe("2명 모두 냈어요");
  });
});

describe("settlementDetailText", () => {
  const now = new Date("2026-12-09T00:00:00Z");

  it("자동과 직접 확인을 구분해요", () => {
    expect(settlementDetailText(settlements[3], now)).toBe("12월 3일 자동 확인");
    expect(settlementDetailText(settlements[0], now)).toBe("12월 1일 직접 확인");
  });

  it("미납을 잘못처럼 말하지 않아요", () => {
    expect(settlementDetailText(settlements[2], now)).toBe("아직 입금이 없어요");
  });
});

describe("partitionSettlements", () => {
  it("확인 필요, 미납, 납부 완료로 나눠요", () => {
    const result = partitionSettlements(settlements, members);
    expect(result.needsReview.map((row) => row.settlement.id)).toEqual(["s2"]);
    expect(result.unpaid.map((row) => row.settlement.id)).toEqual(["s3"]);
    expect(result.paid.map((row) => row.settlement.id)).toEqual(["s1", "s4"]);
  });
});
