"use client";

import { useState } from "react";
import { BottomCTA } from "@/components/ui/BottomCTA";
import { BottomSheet } from "@/components/ui/BottomSheet";
import { Button } from "@/components/ui/Button";
import { RadioRow } from "@/components/ui/Controls";
import { ListRow } from "@/components/ui/ListRow";
import { Avatar } from "@/components/ui/Avatar";
import { formatPeriod, formatWon } from "@/lib/format";
import { settlementStatusView, type SettlementRow } from "../model";

export type ManualStatus = "paid" | "unpaid";

export type SettlementEditResult = {
  settlementId: string;
  status: ManualStatus;
  paidOn: string | null;
};

/** 한국 날짜 기준 오늘. "2026-12-09" */
function today(): string {
  return new Date(Date.now() + 9 * 60 * 60 * 1000).toISOString().slice(0, 10);
}

/**
 * 알림 없이 받은 돈을 직접 표시하는 수동 정산 시트예요. FR-08
 * 대상을 아직 고르지 않았으면 같은 시트 안에서 먼저 그룹원을 골라요. 시트 위에 시트를 열지 않아요.
 */
export function SettlementEditSheet({
  open,
  rows,
  initialRow,
  groupName,
  onClose,
  onSave,
}: {
  open: boolean;
  rows: SettlementRow[];
  initialRow: SettlementRow | null;
  groupName: string;
  onClose: () => void;
  onSave: (result: SettlementEditResult) => void;
}) {
  const [picked, setPicked] = useState<SettlementRow | null>(null);
  const [status, setStatus] = useState<ManualStatus>("paid");
  const [paidOn, setPaidOn] = useState(today);

  const target = initialRow ?? picked;

  // 닫히는 모션 동안 내용이 바뀌지 않게 입력값은 그대로 둬요. 다시 열 때는 부모가 key를 바꿔 처음부터 시작해요.
  const close = onClose;

  if (!target) {
    return (
      <BottomSheet open={open} onClose={close} title="누구 정산을 고칠까요?">
        <div className="pb-6">
          {rows.map((row) => {
            const view = settlementStatusView(row.settlement);
            return (
              <ListRow
                key={row.settlement.id}
                leading={<Avatar name={row.member.name} />}
                title={row.member.name}
                detail={view.label}
                showArrow
                onClick={() => setPicked(row)}
              />
            );
          })}
        </div>
      </BottomSheet>
    );
  }

  return (
    <BottomSheet
      open={open}
      onClose={close}
      title={`${target.member.name} ${formatPeriod(target.settlement.period)}분`}
      description={`${groupName} ${formatWon(target.settlement.amount)}`}
      footer={
        <BottomCTA
          surface="floating"
          primary={
            <Button
              size="cta"
              onClick={() => {
                onSave({
                  settlementId: target.settlement.id,
                  status,
                  paidOn: status === "paid" ? paidOn : null,
                });
                close();
              }}
            >
              저장하기
            </Button>
          }
        />
      }
    >
      {/* 목록에서 그룹원을 골라 내용이 바뀌면 새 내용이 서서히 나타나요. */}
      <fieldset className={picked ? "motion-fade-in" : undefined}>
        <legend className="sr-only">납부 상태</legend>
        <RadioRow
          name="manual-status"
          value="paid"
          label="냈어요"
          trailing={<span className="text-row-detail text-fg-subtle">직접 확인으로 표시돼요</span>}
          checked={status === "paid"}
          onChange={() => setStatus("paid")}
        />
        <RadioRow
          name="manual-status"
          value="unpaid"
          label="아직 안 냈어요"
          checked={status === "unpaid"}
          onChange={() => setStatus("unpaid")}
        />
      </fieldset>
      {status === "paid" && (
        <label className="motion-fade-in mt-2 flex items-center justify-between gap-4 py-2.5 text-body-small">
          <span className="text-fg-muted">받은 날</span>
          <input
            type="date"
            value={paidOn}
            max={today()}
            onChange={(event) => setPaidOn(event.target.value)}
            className="rounded-sm bg-bg-neutral-weak px-3 py-1.5 font-medium tabular-nums"
          />
        </label>
      )}
    </BottomSheet>
  );
}
