import type { Evidence, Transaction } from "@/features/transactions/types";

export type ReviewCandidate = {
  settlementId: string;
  groupId: string;
  groupName: string;
  memberId: string;
  memberName: string;
  period: string;
  amount: number;
  evidence: Evidence[];
};

export type ReviewItem = {
  id: string;
  transaction: Transaction;
  /** 적합도가 높은 순서예요. 비어 있으면 직접 골라야 해요. */
  candidates: ReviewCandidate[];
  /** 처음 보는 입금자면 확정할 때 입금자명을 함께 등록해요. */
  isFirstDeposit: boolean;
};
