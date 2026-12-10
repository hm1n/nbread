import { BottomCTA } from "@/components/ui/BottomCTA";
import { ButtonLink } from "@/components/ui/Button";
import { Result } from "@/components/ui/Feedback";
import { Screen } from "@/components/ui/Screen";
import { routes } from "@/lib/routes";

export default function NotFound() {
  return (
    <Screen>
      <div className="h-14" />
      <Result
        icon="question"
        title="찾는 화면이 없어요"
        description="지워졌거나 주소가 바뀌었을 수 있어요"
      />
      <BottomCTA
        primary={
          <ButtonLink size="cta" href={routes.home}>
            홈으로 가기
          </ButtonLink>
        }
      />
    </Screen>
  );
}
