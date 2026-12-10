"use client";

import { useState } from "react";
import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { BottomCTA } from "@/components/ui/BottomCTA";
import { BottomSheet } from "@/components/ui/BottomSheet";
import { Button, ButtonLink } from "@/components/ui/Button";
import { KeyValueList } from "@/components/ui/KeyValueList";
import { ListSection } from "@/components/ui/ListSection";
import { useToast } from "@/components/ui/Toast";
import { formatDateTime, formatPeriod, formatWon } from "@/lib/format";
import { routes } from "@/lib/routes";
import { cancelApplication, undoCancelApplication } from "../mutations";
import type { TransactionDetail, TransactionStatus } from "../types";
import { EvidenceList } from "./EvidenceList";

const statusView: Record<
  TransactionStatus,
  { label: string; tone: "positive" | "informative" | "neutral"; detail?: string }
> = {
  auto_applied: { label: "납부완료", tone: "positive", detail: "자동 확인" },
  manual_applied: { label: "납부완료", tone: "positive", detail: "직접 확인" },
  pending_review: { label: "확인필요", tone: "informative" },
  excluded: { label: "관련 없음", tone: "neutral" },
};

/**
 * 거래 및 처리 상세예요. PRD 5장 자동 정산 조건을 사용자 말로 바꿔 모두 보여줘요. P3, P4
 * 반영 취소는 되돌릴 수 있는 동작이라 위험 색 대신 일반 버튼을 쓰고, 취소 뒤에는 실행 취소 토스트가 떠요. P5
 */
export function TransactionDetailView({ detail }: { detail: TransactionDetail }) {
  const { transaction, linkedSettlement } = detail;
  const [status, setStatus] = useState(transaction.status);
  const [confirmingCancel, setConfirmingCancel] = useState(false);
  const showToast = useToast();
  const view = statusView[status];
  const applied = status === "auto_applied" || status === "manual_applied";

  const cancel = async () => {
    const before = status;
    setConfirmingCancel(false);
    setStatus("pending_review");
    await cancelApplication({ transactionId: transaction.id });
    showToast({
      message: "확인할 입금으로 옮겼어요",
      actionLabel: "실행 취소",
      onAction: () => {
        setStatus(before);
        void undoCancelApplication({ transactionId: transaction.id });
      },
    });
  };

  return (
    <>
      <main className="flex flex-1 flex-col px-gutter">
        <div className="flex flex-col gap-1.5 pb-6 pt-nav-to-title">
          <p className="text-body-small text-fg-muted">{transaction.sourceApp} 입금</p>
          <h2 className="text-amount-hero tabular-nums">{formatWon(transaction.amount)}</h2>
          <p className="mt-1 flex items-center gap-2">
            <Badge tone={view.tone}>{view.label}</Badge>
            {view.detail && <span className="text-row-detail text-fg-subtle">{view.detail}</span>}
          </p>
        </div>

        <KeyValueList
          items={[
            { label: "입금자명", value: transaction.depositorName },
            { label: "받은 시각", value: formatDateTime(transaction.receivedAt) },
            ...(applied && linkedSettlement
              ? [
                  {
                    label: "연결된 정산",
                    value: (
                      <Link
                        href={routes.group(linkedSettlement.groupId)}
                        className="underline-offset-4 hover:underline"
                      >
                        {linkedSettlement.groupName} {formatPeriod(linkedSettlement.period)}{" "}
                        {linkedSettlement.memberName}
                      </Link>
                    ),
                  },
                ]
              : []),
          ]}
        />

        {transaction.evidence.length > 0 && (
          <ListSection
            title={status === "auto_applied" ? "자동으로 확인한 이유" : "확인한 내용"}
            className="mt-title-bottom"
          >
            <EvidenceList
              evidence={transaction.evidence}
              period={linkedSettlement?.period}
              className="gap-2.5 pt-1.5"
            />
          </ListSection>
        )}
      </main>

      <BottomCTA
        primary={
          applied ? (
            <Button size="cta" variant="weak" onClick={() => setConfirmingCancel(true)}>
              반영 취소
            </Button>
          ) : status === "pending_review" ? (
            <ButtonLink size="cta" href={routes.review}>
              누구 입금인지 확인하기
            </ButtonLink>
          ) : (
            <ButtonLink size="cta" variant="weak" href={routes.review}>
              확인할 입금 보기
            </ButtonLink>
          )
        }
      />

      <BottomSheet
        open={confirmingCancel}
        onClose={() => setConfirmingCancel(false)}
        title="반영을 취소할까요?"
        description={
          linkedSettlement
            ? `${linkedSettlement.groupName} ${formatPeriod(linkedSettlement.period)} ${linkedSettlement.memberName} 정산은 안 낸 상태로 돌아가요. 이 입금은 확인할 입금으로 옮겨서 다른 정산에 연결할 수 있어요.`
            : "이 입금은 확인할 입금으로 옮겨서 다른 정산에 연결할 수 있어요."
        }
        footer={
          <BottomCTA
            surface="floating"
            secondary={
              <Button size="cta" variant="weak" onClick={() => setConfirmingCancel(false)}>
                닫기
              </Button>
            }
            primary={
              <Button size="cta" variant="neutral" onClick={cancel}>
                반영 취소하기
              </Button>
            }
          />
        }
      />
    </>
  );
}
