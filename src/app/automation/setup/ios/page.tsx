import { BottomCTA } from "@/components/ui/BottomCTA";
import { ButtonLink } from "@/components/ui/Button";
import { Screen, ScreenBody } from "@/components/ui/Screen";
import { IllustrationPlaceholder, StepList } from "@/components/ui/StepList";
import { Top } from "@/components/ui/Top";
import { TopNavigation } from "@/components/ui/TopNavigation";
import { SETUP_STEPS, stepNumber } from "@/features/automation/setup";
import { routes } from "@/lib/routes";

/**
 * iPhone은 단축어 앱이 입금 알림을 엔빵으로 보내요. 자동화 설정의 권한 단계 대신 열려요.
 * 단계 수와 문구는 V-02 검증 뒤 확정해요.
 */
export default function IosShortcutSetupPage() {
  return (
    <Screen>
      <TopNavigation
        leading={{ type: "back", href: routes.automationSetup("consent") }}
        trailing={
          <span className="pr-3.5 text-[0.875rem] text-fg-subtle tabular-nums">
            {stepNumber("permission")} / {SETUP_STEPS.length}
          </span>
        }
      />
      <ScreenBody>
        <Top
          title="단축어로 입금 알림을 받아요"
          description="iPhone은 단축어 앱이 입금 알림을 엔빵으로 보내요"
        />
        <IllustrationPlaceholder label="단축어 설정 화면 그림" />
        <StepList
          steps={[
            {
              title: "엔빵 단축어 받기",
              action: (
                <ButtonLink size="small" variant="weak" href={routes.automationSetupIos}>
                  받기
                </ButtonLink>
              ),
            },
            { title: "단축어 앱에서 자동화 만들기", detail: '"앱 알림을 받을 때"를 골라요' },
            { title: "입금 알림을 받을 금융 앱 고르기" },
            { title: '"즉시 실행" 켜기' },
          ]}
        />
      </ScreenBody>
      <BottomCTA
        primary={
          <ButtonLink size="cta" href={routes.automationSetup("test")}>
            다 했어요, 테스트하기
          </ButtonLink>
        }
      />
    </Screen>
  );
}
