import { formatPeriod, formatWon } from "@/lib/format";
import type { SettlementSummary } from "../model";

/**
 * 정산 화면 맨 위 요약이에요. 금액 하나만 크게 보여줘요. P7, P8
 * 확인 필요와 미납 건수는 아래 묶음 제목 옆 숫자로 보여줘서 여기서는 빼요.
 */
export function AmountHeader({
  groupName,
  period,
  summary,
}: {
  groupName: string;
  period: string;
  summary: SettlementSummary;
}) {
  return (
    <div className="flex flex-col gap-1.5 pb-title-bottom pt-nav-to-title">
      <p className="text-body-small text-fg-muted">
        {groupName} {formatPeriod(period)} 정산
      </p>
      <h2 className="text-amount-hero tabular-nums">
        {formatWon(summary.receivedAmount)}{" "}
        <span className="text-sheet-title font-semibold text-fg-muted">받았어요</span>
      </h2>
      <div
        role="progressbar"
        aria-label="모은 금액"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(summary.progress * 100)}
        className="mt-3 h-2 overflow-hidden rounded-full bg-bg-neutral-weak"
      >
        {/* 모은 비율이 바뀌면 막대가 이어서 늘거나 줄어요. 동작 줄이기 설정이면 바로 바뀌어요. */}
        <div
          className="h-full rounded-full bg-fg-neutral transition-[width] duration-slow ease-standard motion-reduce:transition-none"
          style={{ width: `${summary.progress * 100}%` }}
        />
      </div>
      <div className="mt-1.5 flex justify-between text-[0.875rem] text-fg-muted tabular-nums">
        <span>
          {summary.memberCount}명 중 {summary.paidCount}명 냈어요
        </span>
        <span>남은 금액 {formatWon(summary.remainingAmount)}</span>
      </div>
    </div>
  );
}
