"use client";

import { useState } from "react";
import { Result } from "@/components/ui/Feedback";
import { Top } from "@/components/ui/Top";
import { useToast } from "@/components/ui/Toast";
import { formatWon } from "@/lib/format";
import { confirmReview, excludeReview, undoReview } from "../mutations";
import type { ReviewCandidate, ReviewItem } from "../types";
import { ReviewCard } from "./ReviewCard";
import { SettlementPickerSheet } from "./SettlementPickerSheet";

/**
 * 확인 대기 목록이에요. 최초 입금 확인도 여기서 함께 처리해요.
 * 처리한 카드는 목록에서 빠지고, 실행 취소 토스트로 되돌릴 수 있어요. P5
 * 0건이면 "모두 확인했어요"를 보여줘요. P7
 */
export function ReviewQueue({
  initialItems,
  openSettlements,
}: {
  initialItems: ReviewItem[];
  openSettlements: ReviewCandidate[];
}) {
  const [items, setItems] = useState(initialItems);
  const [pickingId, setPickingId] = useState<string | null>(null);
  const showToast = useToast();
  const picking = items.find((item) => item.id === pickingId) ?? null;

  const removeWithUndo = (item: ReviewItem, message: string) => {
    const index = items.findIndex((entry) => entry.id === item.id);
    setItems((entries) => entries.filter((entry) => entry.id !== item.id));
    showToast({
      message,
      actionLabel: "실행 취소",
      onAction: () => {
        setItems((entries) => [...entries.slice(0, index), item, ...entries.slice(index)]);
        void undoReview({ reviewId: item.id });
      },
    });
  };

  const confirm = (item: ReviewItem, candidate: ReviewCandidate) => {
    removeWithUndo(
      item,
      `${candidate.memberName}님 ${formatWon(item.transaction.amount)}을 받았어요`,
    );
    void confirmReview({ reviewId: item.id, settlementId: candidate.settlementId });
  };

  const exclude = (item: ReviewItem) => {
    removeWithUndo(item, "관련 없는 입금으로 옮겼어요");
    void excludeReview({ reviewId: item.id });
  };

  if (items.length === 0) {
    return (
      <Result icon="check" title="모두 확인했어요" description="새 입금이 오면 알려드릴게요" />
    );
  }

  return (
    <>
      <Top title={`확인할 입금 ${items.length}건`} className="px-gutter" />
      <div className="flex flex-col gap-3 px-inset pb-screen-bottom">
        {items.map((item, index) => (
          <ReviewCard
            key={item.id}
            item={item}
            emphasized={index === 0}
            onConfirm={() => item.candidates[0] && confirm(item, item.candidates[0])}
            onChooseOther={() => setPickingId(item.id)}
            onExclude={() => exclude(item)}
          />
        ))}
      </div>

      <SettlementPickerSheet
        key={pickingId ?? "none"}
        open={picking !== null}
        transactionLabel={
          picking
            ? `${picking.transaction.depositorName} ${formatWon(picking.transaction.amount)} 입금`
            : ""
        }
        candidates={picking?.candidates ?? []}
        openSettlements={openSettlements}
        onClose={() => setPickingId(null)}
        onPick={(candidate) => {
          if (picking) confirm(picking, candidate);
          setPickingId(null);
        }}
      />
    </>
  );
}
