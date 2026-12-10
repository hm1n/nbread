import type { ReceivingAccount } from "@/features/groups/types";
import { formatPeriod, formatWon } from "@/lib/format";

type DraftInput = {
  memberName: string;
  groupName: string;
  period: string;
  amount: number;
  account: ReceivingAccount;
};

/**
 * 그룹장이 한 글자도 쓰지 않고 보낼 수 있는 초안이에요. P10
 * 앱이 없는 그룹원도 메시지만 보고 입금할 수 있게 계좌를 끝까지 써요.
 */
export function buildPaymentRequestMessage({
  memberName,
  groupName,
  period,
  amount,
  account,
}: DraftInput): string {
  return [
    `${memberName}님, ${groupName} ${formatPeriod(period)} 구독료 ${formatWon(amount)} 보내주세요.`,
    "",
    `${account.bankName} ${account.accountNumber}`,
    `예금주 ${account.holderName}`,
  ].join("\n");
}
