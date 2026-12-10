import { describe, expect, it } from "vitest";
import { buildPaymentRequestMessage } from "./model";

describe("buildPaymentRequestMessage", () => {
  it("금액, 기간, 계좌가 채워진 초안을 만들어요", () => {
    expect(
      buildPaymentRequestMessage({
        memberName: "박준호",
        groupName: "넷플릭스",
        period: "2026-12",
        amount: 4250,
        account: { bankName: "국민은행", accountNumber: "123456-01-234567", holderName: "신혜민" },
      }),
    ).toBe(
      "박준호님, 넷플릭스 12월 구독료 4,250원 보내주세요.\n\n국민은행 123456-01-234567\n예금주 신혜민",
    );
  });
});
