"use client";

import { useState, type ReactNode } from "react";
import { BottomCTA } from "@/components/ui/BottomCTA";
import { Button, ButtonLink } from "@/components/ui/Button";
import { CollapsibleSection, ListSection } from "@/components/ui/ListSection";
import { useToast } from "@/components/ui/Toast";
import { formatWon } from "@/lib/format";
import { routes } from "@/lib/routes";
import { partitionSettlements, summarizeSettlements, type SettlementRow } from "../model";
import { updateSettlementManually } from "../mutations";
import type { GroupSettlement, Settlement } from "../types";
import { AmountHeader } from "./AmountHeader";
import { MemberPaymentRow } from "./MemberPaymentRow";
import { SettlementEditSheet, type SettlementEditResult } from "./SettlementEditSheet";

/**
 * 그룹 상세 본문이에요. 확인 필요, 미납, 납부 완료 순서로 묶고 다 낸 사람은 접어 둬요. P7
 * 수동 정산은 아래쪽 약한 버튼으로 내려서 자동 정산 결과가 먼저 보이게 해요. P12
 */
export function GroupSettlementView({
  data,
  statusLine,
}: {
  data: GroupSettlement;
  /** 자동화 상태 줄이에요. 서버 컴포넌트를 그대로 받아요. */
  statusLine: ReactNode;
}) {
  const { group, members } = data;
  const [settlements, setSettlements] = useState<Settlement[]>(data.settlements);
  const [editing, setEditing] = useState<{ open: boolean; row: SettlementRow | null }>({
    open: false,
    row: null,
  });
  const showToast = useToast();

  const summary = summarizeSettlements(settlements);
  const sections = partitionSettlements(settlements, members);
  const firstUnpaid = sections.unpaid[0];

  const applyEdit = async (result: SettlementEditResult) => {
    const before = settlements;
    const target = before.find((item) => item.id === result.settlementId);
    const member = members.find((item) => item.id === target?.memberId);
    if (!target || !member) return;

    setSettlements((items) =>
      items.map((item) =>
        item.id === result.settlementId
          ? {
              ...item,
              status: result.status,
              method: result.status === "paid" ? "manual" : null,
              paidAt: result.paidOn
                ? new Date(`${result.paidOn}T12:00:00+09:00`).toISOString()
                : null,
              transactionId: result.status === "paid" ? item.transactionId : null,
            }
          : item,
      ),
    );
    await updateSettlementManually(result);
    showToast({
      message:
        result.status === "paid"
          ? `${member.name}님 ${formatWon(target.amount)}을 받았어요`
          : `${member.name}님을 아직 안 낸 사람으로 옮겼어요`,
      actionLabel: "실행 취소",
      onAction: () => setSettlements(before),
    });
  };

  return (
    <>
      <main className="flex flex-1 flex-col px-gutter">
        <AmountHeader groupName={group.name} period={group.currentPeriod} summary={summary} />

        {sections.needsReview.length > 0 && (
          <ListSection title="확인이 필요해요" count={sections.needsReview.length}>
            {sections.needsReview.map((row) => (
              <MemberPaymentRow key={row.settlement.id} {...row} />
            ))}
          </ListSection>
        )}

        {sections.unpaid.length > 0 && (
          <ListSection title="아직 안 냈어요" count={sections.unpaid.length}>
            {sections.unpaid.map((row) => (
              <MemberPaymentRow key={row.settlement.id} {...row} />
            ))}
          </ListSection>
        )}

        {sections.paid.length > 0 && (
          <CollapsibleSection title="냈어요" count={sections.paid.length}>
            {sections.paid.map((row) => (
              <MemberPaymentRow
                key={row.settlement.id}
                {...row}
                onEdit={() => setEditing({ open: true, row })}
              />
            ))}
          </CollapsibleSection>
        )}

        <div className="flex items-center justify-between pb-1 pt-6">
          {statusLine}
          <Button
            variant="ghost"
            size="medium"
            onClick={() => setEditing({ open: true, row: null })}
          >
            직접 정산 입력
          </Button>
        </div>
      </main>

      {firstUnpaid && (
        <BottomCTA
          primary={
            <ButtonLink size="cta" href={routes.paymentRequest(group.id, firstUnpaid.member.id)}>
              납부 요청 보내기
            </ButtonLink>
          }
        />
      )}

      <SettlementEditSheet
        // 대상이 바뀌면 시트 안 입력값을 처음부터 시작해요.
        key={editing.row?.settlement.id ?? "pick"}
        open={editing.open}
        rows={[...sections.needsReview, ...sections.unpaid, ...sections.paid]}
        initialRow={editing.row}
        groupName={group.name}
        onClose={() => setEditing({ open: false, row: null })}
        onSave={applyEdit}
      />
    </>
  );
}
