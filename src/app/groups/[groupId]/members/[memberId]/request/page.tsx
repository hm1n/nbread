import { notFound } from "next/navigation";
import { Screen } from "@/components/ui/Screen";
import { TopNavigation } from "@/components/ui/TopNavigation";
import { PaymentRequestComposer } from "@/features/payment-request/components/PaymentRequestComposer";
import { buildPaymentRequestMessage } from "@/features/payment-request/model";
import { getPaymentRequestDraft } from "@/features/payment-request/queries";
import { routes } from "@/lib/routes";

export default async function PaymentRequestPage({
  params,
}: {
  params: Promise<{ groupId: string; memberId: string }>;
}) {
  const { groupId, memberId } = await params;
  const draft = await getPaymentRequestDraft(groupId, memberId);
  if (!draft) notFound();

  const { group, member, settlement } = draft;

  return (
    <Screen>
      <TopNavigation leading={{ type: "close", href: routes.group(groupId) }} />
      <PaymentRequestComposer
        memberName={member.name}
        initialMessage={buildPaymentRequestMessage({
          memberName: member.name,
          groupName: group.name,
          period: settlement?.period ?? group.currentPeriod,
          amount: settlement?.amount ?? member.shareAmount,
          account: group.account,
        })}
        pendingReviewCount={draft.pendingReviewCount}
        lastCollectedAt={draft.lastCollectedAt}
      />
    </Screen>
  );
}
