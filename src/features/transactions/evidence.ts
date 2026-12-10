import { formatPeriod } from "@/lib/format";
import type { Evidence, EvidenceCondition, EvidenceResult } from "./types";

// 조건 코드를 사용자 말로 바꿔요. 매칭, 별칭 같은 내부 용어는 쓰지 않아요. W1, P3

type LabelContext = { period?: string };

type Labels = Record<EvidenceResult, string>;

const LABELS: Record<EvidenceCondition, (context: LabelContext) => Labels> = {
  allowed_app: () => ({
    match: "읽기로 한 금융 앱의 입금이에요",
    mismatch: "읽기로 하지 않은 금융 앱의 입금이에요",
    unknown: "어느 금융 앱인지 알 수 없어요",
  }),
  known_depositor: () => ({
    match: "전에 확인한 입금자예요",
    mismatch: "전에 확인한 입금자명과 달라요",
    unknown: "처음 보는 입금자명이에요",
  }),
  name_match: () => ({
    match: "그룹원 이름과 같아요",
    mismatch: "이름이 같은 그룹원이 없어요",
    unknown: "이름을 확인할 수 없어요",
  }),
  amount_match: ({ period }) => ({
    match: period ? `${formatPeriod(period)} 납부 금액과 같아요` : "납부 금액과 같아요",
    mismatch: "금액이 같은 정산이 없어요",
    unknown: "금액을 확인할 수 없어요",
  }),
  period_match: ({ period }) => ({
    match: period ? `${formatPeriod(period)} 정산 기간 안이에요` : "정산 기간 안이에요",
    mismatch: "정산 기간이 아니에요",
    unknown: "정산 기간을 확인할 수 없어요",
  }),
  single_candidate: () => ({
    match: "안 낸 정산이 이것 하나뿐이에요",
    mismatch: "조건이 같은 정산이 여러 개예요",
    unknown: "후보를 확인할 수 없어요",
  }),
  not_used_elsewhere: () => ({
    match: "다른 정산에 쓰지 않은 입금이에요",
    mismatch: "이미 다른 정산에 쓴 입금이에요",
    unknown: "다른 정산에 썼는지 알 수 없어요",
  }),
};

export function evidenceLabel(evidence: Evidence, context: LabelContext = {}): string {
  return LABELS[evidence.condition](context)[evidence.result];
}
