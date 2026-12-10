"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { Result } from "@/components/ui/Feedback";
import { enterListItem, leaveListItem, motionDuration } from "@/components/ui/motion";
import { Top } from "@/components/ui/Top";
import { useToast } from "@/components/ui/Toast";
import { formatWon } from "@/lib/format";
import { confirmReview, excludeReview, undoReview } from "../mutations";
import type { ReviewCandidate, ReviewItem } from "../types";
import { ReviewCard } from "./ReviewCard";
import { SettlementPickerSheet } from "./SettlementPickerSheet";

type PickerState = {
  open: boolean;
  /** 시트가 닫히는 동안에도 내용이 남도록 고른 항목을 지우지 않아요. */
  item: ReviewItem | null;
  /** 열 때마다 바뀌어서 시트 안 선택 상태를 처음부터 시작해요. */
  session: number;
};

/**
 * 확인 대기 목록이에요. 최초 입금 확인도 여기서 함께 처리해요.
 * 처리한 카드는 흐려지며 빠지고 그 자리가 접힌 뒤 실행 취소 토스트가 떠요. P5
 * 실행 취소하면 같은 자리가 다시 벌어지며 카드가 돌아와요.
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
  const [leavingIds, setLeavingIds] = useState<ReadonlySet<string>>(() => new Set());
  const [enteringId, setEnteringId] = useState<string | null>(null);
  const [picker, setPicker] = useState<PickerState>({ open: false, item: null, session: 0 });
  const itemElements = useRef(new Map<string, HTMLElement>());
  const showToast = useToast();

  useLayoutEffect(() => {
    if (!enteringId) return;
    const element = itemElements.current.get(enteringId);
    // 첫 그림이 그려지기 전에 모션을 걸어서 카드가 한 번 번쩍 보이지 않게 해요.
    if (element) void enterListItem(element).then(() => setEnteringId(null));
  }, [enteringId]);

  const removeWithUndo = async (
    item: ReviewItem,
    message: string,
    { afterSheet = false }: { afterSheet?: boolean } = {},
  ) => {
    if (leavingIds.has(item.id)) return;
    setLeavingIds((ids) => new Set(ids).add(item.id));
    // 시트에서 골랐으면 시트가 내려간 뒤에 카드가 빠지는 걸 보여줘요.
    if (afterSheet) {
      await new Promise((resolve) => window.setTimeout(resolve, motionDuration("slow")));
    }
    const element = itemElements.current.get(item.id);
    if (element) await leaveListItem(element);

    let index = 0;
    setItems((entries) => {
      index = entries.findIndex((entry) => entry.id === item.id);
      return entries.filter((entry) => entry.id !== item.id);
    });
    setLeavingIds((ids) => {
      const next = new Set(ids);
      next.delete(item.id);
      return next;
    });
    showToast({
      message,
      actionLabel: "실행 취소",
      onAction: () => {
        setItems((entries) => [...entries.slice(0, index), item, ...entries.slice(index)]);
        setEnteringId(item.id);
        void undoReview({ reviewId: item.id });
      },
    });
  };

  const confirm = (
    item: ReviewItem,
    candidate: ReviewCandidate,
    options?: { afterSheet?: boolean },
  ) => {
    void removeWithUndo(
      item,
      `${candidate.memberName}님 ${formatWon(item.transaction.amount)}을 받았어요`,
      options,
    );
    void confirmReview({ reviewId: item.id, settlementId: candidate.settlementId });
  };

  const exclude = (item: ReviewItem) => {
    void removeWithUndo(item, "관련 없는 입금으로 옮겼어요");
    void excludeReview({ reviewId: item.id });
  };

  const closePicker = () => setPicker((state) => ({ ...state, open: false }));

  if (items.length === 0) {
    return (
      <Result
        icon="check"
        title="모두 확인했어요"
        description="새 입금이 오면 알려드릴게요"
        className="motion-fade-in"
      />
    );
  }

  const picking = picker.item;
  // 강한 버튼은 화면에 하나예요. 맨 위 카드가 빠지기 시작하면 바로 다음 카드로 넘겨요. P1
  const emphasizedId = items.find((item) => !leavingIds.has(item.id))?.id;

  return (
    <>
      <Top title={`확인할 입금 ${items.length}건`} className="px-gutter" />
      <div className="flex flex-col gap-3 px-inset pb-screen-bottom">
        {items.map((item) => {
          const leaving = leavingIds.has(item.id);
          return (
            // 높이를 접는 틀이에요. 카드 자체의 모션과 겹치지 않게 따로 둬요.
            <div
              key={item.id}
              ref={(element) => {
                if (element) itemElements.current.set(item.id, element);
                else itemElements.current.delete(item.id);
              }}
              inert={leaving}
            >
              <ReviewCard
                item={item}
                emphasized={item.id === emphasizedId}
                onConfirm={() => item.candidates[0] && confirm(item, item.candidates[0])}
                onChooseOther={() =>
                  setPicker((state) => ({
                    open: true,
                    item,
                    session: state.session + 1,
                  }))
                }
                onExclude={() => exclude(item)}
              />
            </div>
          );
        })}
      </div>

      <SettlementPickerSheet
        key={picker.session}
        open={picker.open}
        transactionLabel={
          picking
            ? `${picking.transaction.depositorName} ${formatWon(picking.transaction.amount)} 입금`
            : ""
        }
        candidates={picking?.candidates ?? []}
        openSettlements={openSettlements}
        onClose={closePicker}
        onPick={(candidate) => {
          if (picking) confirm(picking, candidate, { afterSheet: true });
          closePicker();
        }}
      />
    </>
  );
}
