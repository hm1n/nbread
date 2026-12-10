import "server-only";
import { getAutomationStatus } from "@/features/automation/queries";
import { getMemberSettlement, type MemberSettlement } from "@/features/groups/queries";
import { listReviewItems } from "@/features/review/queries";

export type PaymentRequestDraft = MemberSettlement & {
  /** 이미 낸 사람에게 요청하지 않도록 보내기 전에 보여줘요. P10 */
  pendingReviewCount: number;
  lastCollectedAt: string | null;
};

export async function getPaymentRequestDraft(
  groupId: string,
  memberId: string,
): Promise<PaymentRequestDraft | null> {
  const [memberSettlement, reviewItems, automation] = await Promise.all([
    getMemberSettlement(groupId, memberId),
    listReviewItems(),
    getAutomationStatus(),
  ]);
  if (!memberSettlement) return null;
  return {
    ...memberSettlement,
    pendingReviewCount: reviewItems.length,
    lastCollectedAt: automation.lastCollectedAt,
  };
}
