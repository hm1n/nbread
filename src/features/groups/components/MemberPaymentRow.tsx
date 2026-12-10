import { Avatar } from "@/components/ui/Avatar";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { ListRow, ListRowTrailing } from "@/components/ui/ListRow";
import { formatPeriod, formatWon } from "@/lib/format";
import { routes } from "@/lib/routes";
import { settlementDetailText, settlementStatusView } from "../model";
import type { Member, Settlement } from "../types";

/**
 * 그룹원 한 명의 이번 달 납부 상태예요. P8
 * 미납 행은 "요청하기" 버튼만 누를 수 있고 행 전체는 누르지 않아요. 행 하나에 누를 곳은 하나예요.
 */
export function MemberPaymentRow({
  settlement,
  member,
  highlighted = false,
  onEdit,
}: {
  settlement: Settlement;
  member: Member;
  /** 방금 상태가 바뀌었거나 새로 들어온 자동 정산 결과라서 잠깐 밝혀 보여줄 행이에요. */
  highlighted?: boolean;
  /** 수동으로 정산한 행을 누르면 수정 시트를 열어요. */
  onEdit?: () => void;
}) {
  const status = settlementStatusView(settlement);

  if (settlement.status === "unpaid") {
    return (
      <ListRow
        leading={<Avatar name={member.name} />}
        title={member.name}
        highlighted={highlighted}
        detail={`${formatPeriod(settlement.period)}분 ${formatWon(settlement.amount)}`}
        trailing={
          <ButtonLink
            href={routes.paymentRequest(settlement.groupId, member.id)}
            variant="weak"
            size="small"
          >
            요청하기
          </ButtonLink>
        }
      />
    );
  }

  const trailing = (
    <ListRowTrailing
      top={formatWon(settlement.amount)}
      bottom={<Badge tone={status.tone}>{status.label}</Badge>}
    />
  );
  const common = {
    leading: <Avatar name={member.name} />,
    title: member.name,
    detail: settlementDetailText(settlement),
    trailing,
    showArrow: false,
    highlighted,
  };

  if (settlement.status === "needs_review") return <ListRow {...common} href={routes.review} />;
  if (settlement.transactionId)
    return <ListRow {...common} href={routes.transaction(settlement.transactionId)} />;
  return <ListRow {...common} onClick={onEdit} />;
}
