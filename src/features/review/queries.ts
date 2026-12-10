import "server-only";
import * as db from "@/mocks/db";
import type { Evidence } from "@/features/transactions/types";
import type { ReviewCandidate, ReviewItem } from "./types";

// 지금은 목 데이터를 읽어요. API를 붙일 때 이 파일의 함수 안쪽만 바꾸면 돼요.

function toCandidate(settlementId: string, evidence: Evidence[]): ReviewCandidate[] {
  const settlement = db.settlements.find((item) => item.id === settlementId);
  const group = settlement && db.groups.find((item) => item.id === settlement.groupId);
  const member = settlement && db.members.find((item) => item.id === settlement.memberId);
  if (!settlement || !group || !member) return [];
  return [
    {
      settlementId: settlement.id,
      groupId: group.id,
      groupName: group.name,
      memberId: member.id,
      memberName: member.name,
      period: settlement.period,
      amount: settlement.amount,
      evidence,
    },
  ];
}

export async function listReviewItems(): Promise<ReviewItem[]> {
  return db.transactions
    .filter((transaction) => transaction.status === "pending_review")
    .sort((a, b) => b.receivedAt.localeCompare(a.receivedAt))
    .map((transaction) => ({
      id: `r-${transaction.id}`,
      transaction,
      candidates: db.reviewCandidates
        .filter((entry) => entry.transactionId === transaction.id)
        .flatMap((entry) => toCandidate(entry.settlementId, entry.evidence)),
      isFirstDeposit: transaction.evidence.some(
        (item) => item.condition === "known_depositor" && item.result !== "match",
      ),
    }));
}

/** 정산 대상을 직접 고를 때 보여줄 안 낸 정산 목록이에요. */
export async function listOpenSettlements(): Promise<ReviewCandidate[]> {
  return db.settlements
    .filter((settlement) => settlement.status !== "paid")
    .flatMap((settlement) => toCandidate(settlement.id, []));
}
