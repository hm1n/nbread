import type { BadgeTone } from "@/components/ui/Badge";
import { formatDate } from "@/lib/format";
import type { Member, Settlement } from "./types";

export type SettlementSummary = {
  memberCount: number;
  paidCount: number;
  needsReviewCount: number;
  unpaidCount: number;
  receivedAmount: number;
  remainingAmount: number;
  /** 0에서 1 사이. 진행 막대에 써요. */
  progress: number;
};

export function summarizeSettlements(settlements: Settlement[]): SettlementSummary {
  const paid = settlements.filter((item) => item.status === "paid");
  const total = settlements.reduce((sum, item) => sum + item.amount, 0);
  const receivedAmount = paid.reduce((sum, item) => sum + item.amount, 0);
  return {
    memberCount: settlements.length,
    paidCount: paid.length,
    needsReviewCount: settlements.filter((item) => item.status === "needs_review").length,
    unpaidCount: settlements.filter((item) => item.status === "unpaid").length,
    receivedAmount,
    remainingAmount: total - receivedAmount,
    progress: total === 0 ? 0 : receivedAmount / total,
  };
}

export type StatusView = { label: string; tone: BadgeTone };

/** 홈의 그룹 행에 붙는 상태예요. 할 일이 큰 쪽을 먼저 보여줘요. P7 */
export function groupStatusView(summary: SettlementSummary): StatusView {
  if (summary.needsReviewCount > 0) return { label: "확인필요", tone: "informative" };
  if (summary.unpaidCount > 0) return { label: `미납 ${summary.unpaidCount}`, tone: "neutral" };
  return { label: "납부완료", tone: "positive" };
}

export function paidCountText(summary: SettlementSummary): string {
  if (summary.memberCount > 0 && summary.paidCount === summary.memberCount) {
    return `${summary.memberCount}명 모두 냈어요`;
  }
  return `${summary.memberCount}명 중 ${summary.paidCount}명 냈어요`;
}

/** 상태 어휘표를 따라요. design/design-system/patterns.md 2장 */
export function settlementStatusView(settlement: Settlement): StatusView {
  switch (settlement.status) {
    case "paid":
      return { label: "납부완료", tone: "positive" };
    case "needs_review":
      return { label: "확인필요", tone: "informative" };
    case "unpaid":
      return { label: "미납", tone: "neutral" };
  }
}

/** 행 둘째 줄. 납부완료는 처리 방식과 날짜를 함께 보여줘요. */
export function settlementDetailText(settlement: Settlement, now: Date = new Date()): string {
  if (settlement.status === "paid" && settlement.paidAt) {
    const how = settlement.method === "auto" ? "자동 확인" : "직접 확인";
    return `${formatDate(settlement.paidAt, now)} ${how}`;
  }
  if (settlement.status === "needs_review") return "확인할 입금이 있어요";
  return "아직 입금이 없어요";
}

export type SettlementRow = { settlement: Settlement; member: Member };

/** 확인 필요, 미납, 납부 완료 순서로 나눠요. P7 */
export function partitionSettlements(settlements: Settlement[], members: Member[]) {
  const rows: SettlementRow[] = settlements.flatMap((settlement) => {
    const member = members.find((item) => item.id === settlement.memberId);
    return member ? [{ settlement, member }] : [];
  });
  return {
    needsReview: rows.filter((row) => row.settlement.status === "needs_review"),
    unpaid: rows.filter((row) => row.settlement.status === "unpaid"),
    paid: rows.filter((row) => row.settlement.status === "paid"),
  };
}
