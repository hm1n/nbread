"use client";

import { useState } from "react";
import { BottomCTA } from "@/components/ui/BottomCTA";
import { BottomSheet } from "@/components/ui/BottomSheet";
import { Button } from "@/components/ui/Button";
import { RadioRow } from "@/components/ui/Controls";
import { Icon } from "@/components/ui/Icon";
import { ListRow } from "@/components/ui/ListRow";
import { formatWon } from "@/lib/format";
import { candidateReason, candidateTitle } from "../model";
import type { ReviewCandidate } from "../types";

/**
 * 어떤 정산인지 고르는 시트예요.
 * 후보는 적합도 순이고 1순위를 미리 골라 둬요. P2
 * 목록에 없으면 같은 시트 안에서 안 낸 정산 전체로 내용을 바꿔요. 시트 위에 시트를 열지 않아요. P11
 */
export function SettlementPickerSheet({
  open,
  transactionLabel,
  candidates,
  openSettlements,
  onClose,
  onPick,
}: {
  open: boolean;
  /** "김민지 4,250원 입금" */
  transactionLabel: string;
  candidates: ReviewCandidate[];
  openSettlements: ReviewCandidate[];
  onClose: () => void;
  onPick: (candidate: ReviewCandidate) => void;
}) {
  const [showAll, setShowAll] = useState(candidates.length === 0);
  const options = showAll ? openSettlements : candidates;
  const [selectedId, setSelectedId] = useState<string | null>(options[0]?.settlementId ?? null);
  const selected = options.find((option) => option.settlementId === selectedId) ?? null;

  return (
    <BottomSheet
      open={open}
      onClose={onClose}
      title={showAll ? "누구 정산인가요?" : "어떤 정산인가요?"}
      description={transactionLabel}
      footer={
        <BottomCTA
          surface="floating"
          primary={
            <Button size="cta" disabled={!selected} onClick={() => selected && onPick(selected)}>
              이 정산으로 확정
            </Button>
          }
        />
      }
    >
      {/* "직접 고를게요"로 내용이 바뀌면 새 목록이 서서히 나타나요. */}
      <fieldset key={String(showAll)} className={showAll ? "motion-fade-in" : undefined}>
        <legend className="sr-only">정산 후보</legend>
        {options.map((option) => (
          <RadioRow
            key={option.settlementId}
            name="settlement-candidate"
            value={option.settlementId}
            label={candidateTitle(option)}
            detail={showAll ? undefined : candidateReason(option)}
            trailing={
              <span className="flex-none text-row-title tabular-nums">
                {formatWon(option.amount)}
              </span>
            }
            checked={selectedId === option.settlementId}
            onChange={() => setSelectedId(option.settlementId)}
          />
        ))}
      </fieldset>
      {!showAll && (
        <ListRow
          leading={
            <span className="grid size-6 flex-none place-items-center">
              <Icon name="plus" size={22} />
            </span>
          }
          title="목록에 없어요, 직접 고를게요"
          showArrow
          onClick={() => {
            setShowAll(true);
            setSelectedId(null);
          }}
        />
      )}
    </BottomSheet>
  );
}
