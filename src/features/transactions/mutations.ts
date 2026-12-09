// 거래 상세에서 일어나는 변경이에요. 지금은 화면만 바뀌고 저장하지 않아요.
// API를 붙일 때 함수 본문을 서버 액션이나 fetch 호출로 바꾸면 돼요. 화면 코드는 그대로예요.

type Mutation<Input> = (input: Input) => Promise<void>;
const notConnected = async () => {};

/** 정산 반영을 취소하고 입금을 확인 대기로 돌려보내요. 행선지는 원칙 P4 결정에 따라 바뀔 수 있어요. */
export const cancelApplication: Mutation<{ transactionId: string }> = notConnected;

export const undoCancelApplication: Mutation<{ transactionId: string }> = notConnected;
