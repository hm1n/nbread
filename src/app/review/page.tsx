import { Screen } from "@/components/ui/Screen";
import { TopNavigation } from "@/components/ui/TopNavigation";
import { ReviewQueue } from "@/features/review/components/ReviewQueue";
import { listOpenSettlements, listReviewItems } from "@/features/review/queries";
import { routes } from "@/lib/routes";

/** 확인 대기예요. 최초 입금 확인도 이 화면에서 함께 처리해요. */
export default async function ReviewPage() {
  const [items, openSettlements] = await Promise.all([listReviewItems(), listOpenSettlements()]);

  return (
    <Screen surface="basement">
      <TopNavigation leading={{ type: "back", href: routes.home }} />
      <main className="flex flex-1 flex-col">
        <ReviewQueue initialItems={items} openSettlements={openSettlements} />
      </main>
    </Screen>
  );
}
