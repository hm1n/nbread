"use client";

import { useState, type ReactNode } from "react";
import { BottomCTA } from "@/components/ui/BottomCTA";
import { Button, ButtonLink } from "@/components/ui/Button";
import { CollapsibleSection, ListSection } from "@/components/ui/ListSection";
import { motionDuration } from "@/components/ui/motion";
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
  const [editing, setEditing] = useState<{
    open: boolean;
    /** 시트가 닫히는 동안에도 내용이 남도록 닫을 때 지우지 않아요. */
    row: SettlementRow | null;
    /** 열 때마다 바뀌어서 시트 안 입력값을 처음부터 시작해요. */
    session: number;
  }>({ open: false, row: null, session: 0 });
  // 방금 상태가 바뀐 행이에요. 옮겨 간 자리를 1초 동안 밝혀 보여줘요. nonce가 바뀌면 다시 한 번 밝혀요.
  const [highlight, setHighlight] = useState<{ id: string; nonce: number } | null>(null);
  const openEditor = (row: SettlementRow | null) =>
    setEditing((state) => ({ open: true, row, session: state.session + 1 }));
  const highlightRow = (id: string) => setHighlight({ id, nonce: Date.now() });
  const isHighlighted = (row: SettlementRow) => highlight?.id === row.settlement.id;
  // 같은 묶음 안에 머문 행도 key가 바뀌어야 강조가 다시 한 번 움직여요.
  const rowKey = (row: SettlementRow) =>
    isHighlighted(row) ? `${row.settlement.id}-${highlight?.nonce}` : row.settlement.id;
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
    // 시트가 내려간 뒤에 밝혀야 강조가 가려지지 않아요.
    window.setTimeout(() => highlightRow(result.settlementId), motionDuration("slow"));
    await updateSettlementManually(result);
    showToast({
      message:
        result.status === "paid"
          ? `${member.name}님 ${formatWon(target.amount)}을 받았어요`
          : `${member.name}님을 아직 안 낸 사람으로 옮겼어요`,
      actionLabel: "실행 취소",
      onAction: () => {
        setSettlements(before);
        highlightRow(result.settlementId);
      },
    });
  };

  return (
    <>
      <main className="flex flex-1 flex-col px-gutter">
        <AmountHeader groupName={group.name} period={group.currentPeriod} summary={summary} />

        {sections.needsReview.length > 0 && (
          <ListSection title="확인이 필요해요" count={sections.needsReview.length}>
            {sections.needsReview.map((row) => (
              <MemberPaymentRow key={rowKey(row)} {...row} highlighted={isHighlighted(row)} />
            ))}
          </ListSection>
        )}

        {sections.unpaid.length > 0 && (
          <ListSection title="아직 안 냈어요" count={sections.unpaid.length}>
            {sections.unpaid.map((row) => (
              <MemberPaymentRow key={rowKey(row)} {...row} highlighted={isHighlighted(row)} />
            ))}
          </ListSection>
        )}

        {sections.paid.length > 0 && (
          <CollapsibleSection title="냈어요" count={sections.paid.length}>
            {sections.paid.map((row) => (
              <MemberPaymentRow
                key={rowKey(row)}
                {...row}
                highlighted={isHighlighted(row)}
                onEdit={() => openEditor(row)}
              />
            ))}
          </CollapsibleSection>
        )}

        <div className="flex items-center justify-between pb-1 pt-6">
          {statusLine}
          <Button variant="ghost" size="medium" onClick={() => openEditor(null)}>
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
        // 열 때마다 시트 안 입력값을 처음부터 시작해요.
        key={editing.session}
        open={editing.open}
        rows={[...sections.needsReview, ...sections.unpaid, ...sections.paid]}
        initialRow={editing.row}
        groupName={group.name}
        onClose={() => setEditing((state) => ({ ...state, open: false }))}
        onSave={applyEdit}
      />
    </>
  );
}
