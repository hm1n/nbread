// 자동화 설정과 상태에서 일어나는 변경이에요. 지금은 화면만 바뀌고 저장하지 않아요.
// Android 권한 확인과 재전송은 Capacitor 브리지를 거치게 될 거예요.

type Mutation<Input> = (input: Input) => Promise<void>;
const notConnected = async () => {};

export const setAutomationEnabled: Mutation<{ enabled: boolean }> = notConnected;

export const retryPendingUploads: () => Promise<void> = notConnected;
