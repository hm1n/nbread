import { describe, expect, it } from "vitest";
import { evidenceLabel } from "@/features/transactions/evidence";
import type { Transaction } from "@/features/transactions/types";
import { candidateReason, candidateTitle, reviewEvidence, reviewQuestion } from "./model";
import type { ReviewCandidate, ReviewItem } from "./types";

const transaction: Transaction = {
  id: "t1",
  sourceApp: "국민은행",
  depositorName: "김민지",
  amount: 4250,
  receivedAt: "2026-12-05T06:12:00Z",
  status: "pending_review",
  settlementId: null,
  evidence: [
    { condition: "allowed_app", result: "match" },
    { condition: "amount_match", result: "mismatch" },
  ],
};

const candidate: ReviewCandidate = {
  settlementId: "s1",
  groupId: "g1",
  groupName: "넷플릭스",
  memberId: "m1",
  memberName: "김민지",
  period: "2026-12",
  amount: 4250,
  evidence: [
    { condition: "name_match", result: "match" },
    { condition: "amount_match", result: "match" },
    { condition: "known_depositor", result: "unknown" },
  ],
};

const withCandidate: ReviewItem = {
  id: "r1",
  transaction,
  candidates: [candidate],
  isFirstDeposit: true,
};
const withoutCandidate: ReviewItem = {
  id: "r2",
  transaction,
  candidates: [],
  isFirstDeposit: true,
};

describe("reviewQuestion", () => {
  it("후보가 있으면 예 또는 아니오로 답할 질문이에요", () => {
    expect(reviewQuestion(withCandidate)).toBe("김민지님 12월분 입금인가요?");
  });

  it("후보가 없으면 직접 고르라고 해요", () => {
    expect(reviewQuestion(withoutCandidate)).toBe("누구 입금인지 골라 주세요");
  });
});

describe("reviewEvidence", () => {
  it("후보가 있으면 1순위 후보 근거를 써요", () => {
    expect(reviewEvidence(withCandidate)).toBe(candidate.evidence);
  });

  it("후보가 없으면 맞지 않는 조건만 보여줘요", () => {
    expect(reviewEvidence(withoutCandidate)).toEqual([
      { condition: "amount_match", result: "mismatch" },
    ]);
  });
});

describe("candidateReason", () => {
  it("이름과 금액 일치를 한 줄로 줄여요", () => {
    expect(candidateReason(candidate)).toBe("이름과 금액이 같아요");
    expect(
      candidateReason({ ...candidate, evidence: [{ condition: "amount_match", result: "match" }] }),
    ).toBe("금액이 같아요");
  });
});

describe("candidateTitle", () => {
  it("그룹, 기간, 이름 순서예요", () => {
    expect(candidateTitle(candidate)).toBe("넷플릭스 12월 김민지");
  });
});

describe("evidenceLabel", () => {
  it("조건을 사용자 말로 바꿔요", () => {
    expect(
      evidenceLabel({ condition: "amount_match", result: "match" }, { period: "2026-12" }),
    ).toBe("12월 납부 금액과 같아요");
    expect(evidenceLabel({ condition: "known_depositor", result: "unknown" })).toBe(
      "처음 보는 입금자명이에요",
    );
  });
});
