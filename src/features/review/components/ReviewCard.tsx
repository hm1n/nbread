import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { EvidenceList } from "@/features/transactions/components/EvidenceList";
import { formatDateTime, formatWon } from "@/lib/format";
import { routes } from "@/lib/routes";
import { reviewEvidence, reviewQuestion } from "../model";
import type { ReviewItem } from "../types";

/**
 * 확인 대기 한 건이에요. 질문, 입금 정보, 근거, 행동 순서예요. P2, P3
 * 처음 보는 입금자면 확정했을 때 일어날 일을 근거 아래에 한 줄로 알려줘요.
 */
export function ReviewCard({
  item,
  emphasized,
  onConfirm,
  onChooseOther,
  onExclude,
}: {
  item: ReviewItem;
  /** 강한 버튼은 화면에 하나라서 맨 위 카드만 강하게 보여줘요. P1 */
  emphasized: boolean;
  onConfirm: () => void;
  onChooseOther: () => void;
  onExclude: () => void;
}) {
  const { transaction } = item;
  const top = item.candidates[0];
  const primaryVariant = emphasized ? "brand" : "weak";

  return (
    <article className="flex flex-col gap-5 rounded-xl bg-bg-layer-default px-card-padding pb-4 pt-6">
      <div className="flex flex-col gap-1.5">
        <p className="text-row-detail text-fg-subtle">
          {formatDateTime(transaction.receivedAt)} {transaction.sourceApp}
        </p>
        <h3 className="text-card-title">{reviewQuestion(item)}</h3>
      </div>

      <Link
        href={routes.transaction(transaction.id)}
        className="motion-press flex justify-between rounded-md bg-bg-layer-basement px-4 py-3.5 text-row-title tabular-nums active:bg-bg-neutral-weak"
      >
        <span>{transaction.depositorName}</span>
        <span>{formatWon(transaction.amount)}</span>
      </Link>

      <EvidenceList evidence={reviewEvidence(item)} period={top?.period} />

      {top && item.isFirstDeposit && (
        <p className="-mt-2 text-row-detail text-fg-subtle">
          맞으면 다음부터 &apos;{transaction.depositorName}&apos; 입금은 자동으로 확인해요
        </p>
      )}

      <div className="flex flex-col gap-1">
        <div className="flex gap-2">
          {top ? (
            <>
              <Button variant="weak" className="flex-[3]" onClick={onChooseOther}>
                다른 정산
              </Button>
              <Button variant={primaryVariant} className="flex-[7]" onClick={onConfirm}>
                맞아요
              </Button>
            </>
          ) : (
            <>
              <Button variant="weak" className="flex-[3]" onClick={onExclude}>
                관련 없어요
              </Button>
              <Button variant={primaryVariant} className="flex-[7]" onClick={onChooseOther}>
                정산 고르기
              </Button>
            </>
          )}
        </div>
        {top && (
          <Button variant="ghost" size="medium" className="self-center" onClick={onExclude}>
            관련 없는 입금이에요
          </Button>
        )}
      </div>
    </article>
  );
}
