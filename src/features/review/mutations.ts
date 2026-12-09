// 확인 대기에서 일어나는 변경이에요. 지금은 화면만 바뀌고 저장하지 않아요.
// API를 붙일 때 함수 본문을 서버 액션이나 fetch 호출로 바꾸면 돼요. 화면 코드는 그대로예요.

type Mutation<Input> = (input: Input) => Promise<void>;
const notConnected = async () => {};

/** 추천 후보나 고른 정산으로 확정해요. 처음 보는 입금자면 입금자명도 함께 등록해요. */
export const confirmReview: Mutation<{ reviewId: string; settlementId: string }> = notConnected;

/** 관련 없는 입금으로 옮겨요. */
export const excludeReview: Mutation<{ reviewId: string }> = notConnected;

/** 실행 취소 토스트에서 방금 한 확정이나 제외를 되돌려요. */
export const undoReview: Mutation<{ reviewId: string }> = notConnected;
