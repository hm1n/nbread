import "server-only";
import * as db from "@/mocks/db";
import type { TransactionDetail } from "./types";

// 지금은 목 데이터를 읽어요. API를 붙일 때 이 파일의 함수 안쪽만 바꾸면 돼요.

export async function getTransactionDetail(
  transactionId: string,
): Promise<TransactionDetail | null> {
  const transaction = db.transactions.find((item) => item.id === transactionId);
  if (!transaction) return null;

  const settlement = db.settlements.find((item) => item.id === transaction.settlementId);
  const group = settlement && db.groups.find((item) => item.id === settlement.groupId);
  const member = settlement && db.members.find((item) => item.id === settlement.memberId);

  return {
    transaction,
    linkedSettlement:
      settlement && group && member
        ? {
            settlementId: settlement.id,
            groupId: group.id,
            groupName: group.name,
            memberName: member.name,
            period: settlement.period,
          }
        : null,
  };
}
