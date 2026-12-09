export type TransactionStatus = "auto_applied" | "manual_applied" | "pending_review" | "excluded";

/** PRD 5장 자동 정산 조건과 추천 근거에 쓰는 조건이에요. */
export type EvidenceCondition =
  | "allowed_app"
  | "known_depositor"
  | "name_match"
  | "amount_match"
  | "period_match"
  | "single_candidate"
  | "not_used_elsewhere";

export type EvidenceResult = "match" | "mismatch" | "unknown";

export type Evidence = {
  condition: EvidenceCondition;
  result: EvidenceResult;
};

export type Transaction = {
  id: string;
  /** 알림을 보낸 금융 앱 이름 */
  sourceApp: string;
  depositorName: string;
  amount: number;
  receivedAt: string;
  status: TransactionStatus;
  settlementId: string | null;
  evidence: Evidence[];
};

/** 거래 상세에서 연결된 정산을 한 줄로 보여줄 때 써요. */
export type LinkedSettlement = {
  settlementId: string;
  groupId: string;
  groupName: string;
  memberName: string;
  period: string;
};

export type TransactionDetail = {
  transaction: Transaction;
  linkedSettlement: LinkedSettlement | null;
};
