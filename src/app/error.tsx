"use client";

import { BottomCTA } from "@/components/ui/BottomCTA";
import { Button } from "@/components/ui/Button";
import { Result } from "@/components/ui/Feedback";
import { Screen } from "@/components/ui/Screen";

/**
 * 화면을 불러오지 못했을 때 보여줘요. 무슨 일인지 한 줄과 해결 행동 하나를 함께 둬요. W8
 * 앱이 웹 화면에 아예 연결하지 못할 때는 capacitor-shell/index.html이 같은 문구로 떠요.
 */
export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <Screen>
      <div className="h-14" />
      <Result
        icon="cloud-off"
        title="엔빵에 연결할 수 없어요"
        description={
          <>
            인터넷 연결을 확인해 주세요.
            <br />
            받은 입금 알림은 기기에 보관했다가 연결되면 보내요.
          </>
        }
      />
      <BottomCTA
        primary={
          <Button size="cta" onClick={reset}>
            다시 연결하기
          </Button>
        }
      />
    </Screen>
  );
}
