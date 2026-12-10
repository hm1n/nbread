import type { AutomationStatus, FinancialApp } from "@/features/automation/types";
import type { Group, Member, Settlement } from "@/features/groups/types";
import type { AppNotification } from "@/features/notifications/types";
import type { Transaction } from "@/features/transactions/types";

// API를 붙이기 전까지 쓰는 목 데이터예요.
// DB 테이블처럼 나눠 두었고, 화면은 features/*/queries.ts를 거쳐서만 읽어요.
// 넷플릭스 프리미엄 17,000원을 네 명이 4,250원씩 나누는 상황이에요.

function minutesAgo(minutes: number): string {
  return new Date(Date.now() - minutes * 60_000).toISOString();
}

const PERIOD = "2026-12";

export const groups: Group[] = [
  {
    id: "g-netflix",
    name: "넷플릭스",
    currentPeriod: PERIOD,
    account: { bankName: "국민은행", accountNumber: "123456-01-234567", holderName: "신혜민" },
  },
  {
    id: "g-disney",
    name: "디즈니플러스",
    currentPeriod: PERIOD,
    account: { bankName: "국민은행", accountNumber: "123456-01-234567", holderName: "신혜민" },
  },
  {
    id: "g-youtube",
    name: "유튜브 프리미엄",
    currentPeriod: PERIOD,
    account: { bankName: "토스뱅크", accountNumber: "1000-1234-5678", holderName: "신혜민" },
  },
];

export const members: Member[] = [
  {
    id: "m-nf-1",
    groupId: "g-netflix",
    name: "신혜민",
    role: "leader",
    shareAmount: 4250,
    depositorAliases: [],
  },
  {
    id: "m-nf-2",
    groupId: "g-netflix",
    name: "김민지",
    role: "member",
    shareAmount: 4250,
    depositorAliases: [],
  },
  {
    id: "m-nf-3",
    groupId: "g-netflix",
    name: "박준호",
    role: "member",
    shareAmount: 4250,
    depositorAliases: ["박준호"],
  },
  {
    id: "m-nf-4",
    groupId: "g-netflix",
    name: "이서연",
    role: "member",
    shareAmount: 4250,
    depositorAliases: ["이서연", "서연이"],
  },

  {
    id: "m-dp-1",
    groupId: "g-disney",
    name: "신혜민",
    role: "leader",
    shareAmount: 4250,
    depositorAliases: [],
  },
  {
    id: "m-dp-2",
    groupId: "g-disney",
    name: "김민준",
    role: "member",
    shareAmount: 4250,
    depositorAliases: ["김민준"],
  },
  {
    id: "m-dp-3",
    groupId: "g-disney",
    name: "최유나",
    role: "member",
    shareAmount: 4250,
    depositorAliases: ["최유나"],
  },

  {
    id: "m-yt-1",
    groupId: "g-youtube",
    name: "신혜민",
    role: "leader",
    shareAmount: 5000,
    depositorAliases: [],
  },
  {
    id: "m-yt-2",
    groupId: "g-youtube",
    name: "정다은",
    role: "member",
    shareAmount: 5000,
    depositorAliases: ["정다은"],
  },
  {
    id: "m-yt-3",
    groupId: "g-youtube",
    name: "한지우",
    role: "member",
    shareAmount: 5000,
    depositorAliases: ["한지우"],
  },
];

export const settlements: Settlement[] = [
  {
    id: "s-nf-1",
    groupId: "g-netflix",
    memberId: "m-nf-1",
    period: PERIOD,
    amount: 4250,
    status: "paid",
    method: "manual",
    paidAt: "2026-12-01T00:30:00Z",
    transactionId: null,
  },
  {
    id: "s-nf-2",
    groupId: "g-netflix",
    memberId: "m-nf-2",
    period: PERIOD,
    amount: 4250,
    status: "needs_review",
    method: null,
    paidAt: null,
    transactionId: null,
  },
  {
    id: "s-nf-3",
    groupId: "g-netflix",
    memberId: "m-nf-3",
    period: PERIOD,
    amount: 4250,
    status: "unpaid",
    method: null,
    paidAt: null,
    transactionId: null,
  },
  {
    id: "s-nf-4",
    groupId: "g-netflix",
    memberId: "m-nf-4",
    period: PERIOD,
    amount: 4250,
    status: "paid",
    method: "auto",
    paidAt: "2026-12-03T06:12:00Z",
    transactionId: "t-seoyeon",
  },

  {
    id: "s-dp-1",
    groupId: "g-disney",
    memberId: "m-dp-1",
    period: PERIOD,
    amount: 4250,
    status: "paid",
    method: "manual",
    paidAt: "2026-12-01T00:30:00Z",
    transactionId: null,
  },
  {
    id: "s-dp-2",
    groupId: "g-disney",
    memberId: "m-dp-2",
    period: PERIOD,
    amount: 4250,
    status: "unpaid",
    method: null,
    paidAt: null,
    transactionId: null,
  },
  {
    id: "s-dp-3",
    groupId: "g-disney",
    memberId: "m-dp-3",
    period: PERIOD,
    amount: 4250,
    status: "paid",
    method: "auto",
    paidAt: "2026-12-02T11:20:00Z",
    transactionId: "t-yuna",
  },

  {
    id: "s-yt-1",
    groupId: "g-youtube",
    memberId: "m-yt-1",
    period: PERIOD,
    amount: 5000,
    status: "paid",
    method: "manual",
    paidAt: "2026-12-01T00:30:00Z",
    transactionId: null,
  },
  {
    id: "s-yt-2",
    groupId: "g-youtube",
    memberId: "m-yt-2",
    period: PERIOD,
    amount: 5000,
    status: "paid",
    method: "auto",
    paidAt: "2026-12-02T03:40:00Z",
    transactionId: "t-daeun",
  },
  {
    id: "s-yt-3",
    groupId: "g-youtube",
    memberId: "m-yt-3",
    period: PERIOD,
    amount: 5000,
    status: "paid",
    method: "auto",
    paidAt: "2026-12-04T09:05:00Z",
    transactionId: "t-jiwoo",
  },
];

const AUTO_EVIDENCE: Transaction["evidence"] = [
  { condition: "allowed_app", result: "match" },
  { condition: "known_depositor", result: "match" },
  { condition: "amount_match", result: "match" },
  { condition: "period_match", result: "match" },
  { condition: "single_candidate", result: "match" },
  { condition: "not_used_elsewhere", result: "match" },
];

export const transactions: Transaction[] = [
  {
    id: "t-seoyeon",
    sourceApp: "국민은행",
    depositorName: "이서연",
    amount: 4250,
    receivedAt: "2026-12-03T06:12:00Z",
    status: "auto_applied",
    settlementId: "s-nf-4",
    evidence: AUTO_EVIDENCE,
  },
  {
    id: "t-yuna",
    sourceApp: "국민은행",
    depositorName: "최유나",
    amount: 4250,
    receivedAt: "2026-12-02T11:20:00Z",
    status: "auto_applied",
    settlementId: "s-dp-3",
    evidence: AUTO_EVIDENCE,
  },
  {
    id: "t-daeun",
    sourceApp: "토스뱅크",
    depositorName: "정다은",
    amount: 5000,
    receivedAt: "2026-12-02T03:40:00Z",
    status: "auto_applied",
    settlementId: "s-yt-2",
    evidence: AUTO_EVIDENCE,
  },
  {
    id: "t-jiwoo",
    sourceApp: "토스뱅크",
    depositorName: "한지우",
    amount: 5000,
    receivedAt: "2026-12-04T09:05:00Z",
    status: "auto_applied",
    settlementId: "s-yt-3",
    evidence: AUTO_EVIDENCE,
  },
  {
    id: "t-minji",
    sourceApp: "국민은행",
    depositorName: "김민지",
    amount: 4250,
    receivedAt: "2026-12-05T06:12:00Z",
    status: "pending_review",
    settlementId: null,
    evidence: [
      { condition: "allowed_app", result: "match" },
      { condition: "known_depositor", result: "unknown" },
    ],
  },
  {
    id: "t-unknown",
    sourceApp: "토스뱅크",
    depositorName: "홍길동",
    amount: 12000,
    receivedAt: "2026-12-05T01:05:00Z",
    status: "pending_review",
    settlementId: null,
    evidence: [
      { condition: "allowed_app", result: "match" },
      { condition: "amount_match", result: "mismatch" },
    ],
  },
];

/** 확인 대기 거래별 추천 후보예요. 서버가 적합도 순으로 정렬해서 준다고 가정해요. */
export const reviewCandidates: Array<{
  transactionId: string;
  settlementId: string;
  evidence: Transaction["evidence"];
}> = [
  {
    transactionId: "t-minji",
    settlementId: "s-nf-2",
    evidence: [
      { condition: "name_match", result: "match" },
      { condition: "amount_match", result: "match" },
      { condition: "known_depositor", result: "unknown" },
    ],
  },
  {
    transactionId: "t-minji",
    settlementId: "s-dp-2",
    evidence: [
      { condition: "name_match", result: "mismatch" },
      { condition: "amount_match", result: "match" },
    ],
  },
];

export const supportedApps: FinancialApp[] = [
  { id: "kb", name: "국민은행" },
  { id: "toss", name: "토스뱅크" },
  { id: "shinhan", name: "신한은행" },
  { id: "kakao", name: "카카오뱅크" },
];

export const automationStatus = (): AutomationStatus => ({
  enabled: true,
  platform: "android",
  permission: "granted",
  lastCollectedAt: minutesAgo(3),
  pendingUploadCount: 2,
  apps: [supportedApps[0], supportedApps[1]],
});

export const notifications = (): AppNotification[] => [
  {
    id: "n-1",
    kind: "auto_settled",
    title: "서연님 4,250원을 받았어요",
    detail: "넷플릭스 12월분, 자동 확인",
    createdAt: minutesAgo(40),
    target: { type: "transaction", transactionId: "t-seoyeon" },
  },
  {
    id: "n-2",
    kind: "needs_review",
    title: "확인할 입금이 있어요",
    detail: "국민은행 입금 1건",
    createdAt: minutesAgo(180),
    target: { type: "review" },
  },
  {
    id: "n-3",
    kind: "permission_off",
    title: "알림 읽기가 꺼졌어요",
    detail: "다시 켜야 입금을 확인할 수 있어요",
    createdAt: minutesAgo(60 * 27),
    target: { type: "automation" },
  },
  {
    id: "n-4",
    kind: "all_paid",
    title: "유튜브 프리미엄 모두 냈어요",
    detail: "12월분 3명 모두 확인했어요",
    createdAt: minutesAgo(60 * 30),
    target: { type: "group", groupId: "g-youtube" },
  },
];
