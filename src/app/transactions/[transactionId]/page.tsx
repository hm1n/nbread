import { notFound } from "next/navigation";
import { Screen } from "@/components/ui/Screen";
import { TopNavigation } from "@/components/ui/TopNavigation";
import { TransactionDetailView } from "@/features/transactions/components/TransactionDetailView";
import { getTransactionDetail } from "@/features/transactions/queries";
import { routes } from "@/lib/routes";

export default async function TransactionPage({
  params,
}: {
  params: Promise<{ transactionId: string }>;
}) {
  const { transactionId } = await params;
  const detail = await getTransactionDetail(transactionId);
  if (!detail) notFound();

  const backHref = detail.linkedSettlement
    ? routes.group(detail.linkedSettlement.groupId)
    : routes.review;

  return (
    <Screen>
      <TopNavigation leading={{ type: "back", href: backHref }} />
      <TransactionDetailView detail={detail} />
    </Screen>
  );
}
