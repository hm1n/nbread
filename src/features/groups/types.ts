export type ReceivingAccount = {
  bankName: string;
  accountNumber: string;
  holderName: string;
};

export type Group = {
  id: string;
  name: string;
  /** 지금 보여 줄 정산 기간. "2026-12" */
  currentPeriod: string;
  account: ReceivingAccount;
};

export type MemberRole = "leader" | "member";

export type Member = {
  id: string;
  groupId: string;
  name: string;
  role: MemberRole;
  shareAmount: number;
  /** 그룹장이 확인한 입금자 표시명. 화면에서는 "입금자명"이라고 불러요. */
  depositorAliases: string[];
};

export type SettlementStatus = "paid" | "unpaid" | "needs_review";

export type SettlementMethod = "auto" | "manual";

export type Settlement = {
  id: string;
  groupId: string;
  memberId: string;
  period: string;
  amount: number;
  status: SettlementStatus;
  method: SettlementMethod | null;
  paidAt: string | null;
  transactionId: string | null;
};

/** 한 그룹의 현재 기간 정산 묶음이에요. 그룹 상세와 홈이 같이 써요. */
export type GroupSettlement = {
  group: Group;
  members: Member[];
  settlements: Settlement[];
};
