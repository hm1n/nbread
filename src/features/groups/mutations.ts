import type { SettlementStatus } from "./types";

// 그룹과 정산에서 일어나는 변경이에요. 지금은 화면만 바뀌고 저장하지 않아요.
// API를 붙일 때 함수 본문을 서버 액션이나 fetch 호출로 바꾸면 돼요. 화면 코드는 그대로예요.

type Mutation<Input> = (input: Input) => Promise<void>;
const notConnected = async () => {};

/** 수동 정산이에요. 냈어요를 고르면 "직접 확인"으로 표시돼요. */
export const updateSettlementManually: Mutation<{
  settlementId: string;
  status: Extract<SettlementStatus, "paid" | "unpaid">;
  paidOn: string | null;
}> = notConnected;

/** 가입하지 않은 그룹원도 이름과 금액만으로 추가해요. FR-01 */
export const addMember: Mutation<{ groupId: string; name: string; shareAmount: number }> =
  notConnected;

export const updateMember: Mutation<{ memberId: string; name: string; shareAmount: number }> =
  notConnected;

/** 되돌릴 수 없어서 다이얼로그로 확인한 뒤에만 불러요. P5 */
export const removeDepositorAlias: Mutation<{ memberId: string; alias: string }> = notConnected;
