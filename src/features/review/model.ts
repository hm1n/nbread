import type { Evidence } from "@/features/transactions/types";
import { formatPeriod } from "@/lib/format";
import type { ReviewCandidate, ReviewItem } from "./types";

function matched(evidence: Evidence[], condition: Evidence["condition"]): boolean {
  return evidence.some((item) => item.condition === condition && item.result === "match");
}

/** 바텀시트 후보 행 둘째 줄에 쓰는 근거 한 줄이에요. P2 */
export function candidateReason(candidate: ReviewCandidate): string {
  const name = matched(candidate.evidence, "name_match");
  const amount = matched(candidate.evidence, "amount_match");
  if (name && amount) return "이름과 금액이 같아요";
  if (amount) return "금액이 같아요";
  if (name) return "이름이 같아요";
  return "안 낸 정산이에요";
}

/** 카드 맨 위 질문이에요. 후보가 있으면 예 또는 아니오로 답할 수 있게 물어요. P2 */
export function reviewQuestion(item: ReviewItem): string {
  const top = item.candidates[0];
  if (!top) return "누구 입금인지 골라 주세요";
  return `${top.memberName}님 ${formatPeriod(top.period)}분 입금인가요?`;
}

/** 카드에 보여줄 근거예요. 후보가 있으면 1순위 후보의 근거를, 없으면 거래 자체의 근거를 써요. */
export function reviewEvidence(item: ReviewItem): Evidence[] {
  const top = item.candidates[0];
  if (top) return top.evidence;
  return item.transaction.evidence.filter((evidence) => evidence.result !== "match");
}

export function candidateTitle(candidate: ReviewCandidate): string {
  return `${candidate.groupName} ${formatPeriod(candidate.period)} ${candidate.memberName}`;
}
