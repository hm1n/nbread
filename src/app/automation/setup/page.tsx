import { redirect } from "next/navigation";
import { BottomCTA } from "@/components/ui/BottomCTA";
import { ButtonLink } from "@/components/ui/Button";
import { Result } from "@/components/ui/Feedback";
import { Icon } from "@/components/ui/Icon";
import { Screen, ScreenBody } from "@/components/ui/Screen";
import { IllustrationPlaceholder, StepList } from "@/components/ui/StepList";
import { Top } from "@/components/ui/Top";
import { TopNavigation } from "@/components/ui/TopNavigation";
import { AppSelectionForm, ConsentForm } from "@/features/automation/components/SetupForms";
import { getAutomationStatus, listSupportedApps } from "@/features/automation/queries";
import {
  SETUP_STEPS,
  parseSetupStep,
  previousStep,
  stepNumber,
  type SetupStep,
} from "@/features/automation/setup";
import { routes } from "@/lib/routes";

/**
 * 자동화 설정 흐름이에요. 권한은 "자동화 켜기"를 누른 뒤에만 요청해요. P6
 * 중간에 그만두거나 거절해도 수동 정산은 그대로 쓸 수 있어요.
 */
export default async function AutomationSetupPage({
  searchParams,
}: {
  searchParams: Promise<{ step?: string | string[] }>;
}) {
  const step = parseSetupStep((await searchParams).step);
  const status = await getAutomationStatus();

  if (step === "permission" && status.platform === "ios") redirect(routes.automationSetupIos);

  const previous = previousStep(step);

  return (
    <Screen>
      <TopNavigation
        leading={
          previous
            ? { type: "back", href: routes.automationSetup(previous) }
            : { type: "close", href: routes.home }
        }
        trailing={
          step !== "done" ? (
            <span className="pr-3.5 text-[0.875rem] text-fg-subtle tabular-nums">
              {stepNumber(step)} / {SETUP_STEPS.length}
            </span>
          ) : undefined
        }
      />
      <StepContent step={step} selectedAppIds={status.apps.map((app) => app.id)} />
    </Screen>
  );
}

async function StepContent({
  step,
  selectedAppIds,
}: {
  step: SetupStep;
  selectedAppIds: string[];
}) {
  switch (step) {
    case "intro":
      return (
        <>
          <ScreenBody>
            <Top
              title="입금 알림으로 납부를 확인해요"
              description="그룹원은 엔빵에 가입하지 않아도 돼요"
            />
            <div className="flex flex-col gap-3">
              <IntroCase
                icon="check"
                title="자동으로 확인해요"
                detail="전에 확인한 입금자가 정확한 금액을 보냈을 때"
              />
              <IntroCase
                icon="question"
                title="한 번 물어봐요"
                detail="처음 보는 입금자이거나, 금액이 다르거나, 맞는 정산이 여러 개일 때"
              />
            </div>
          </ScreenBody>
          <BottomCTA
            secondary={
              <ButtonLink size="cta" variant="weak" href={routes.home}>
                다음에
              </ButtonLink>
            }
            primary={
              <ButtonLink size="cta" href={routes.automationSetup("apps")}>
                자동화 켜기
              </ButtonLink>
            }
          />
        </>
      );

    case "apps":
      return (
        <AppSelectionForm apps={await listSupportedApps()} initialSelectedIds={selectedAppIds}>
          <Top
            title="어떤 금융 앱 알림을 읽을까요?"
            description="입금 알림을 받는 앱을 골라 주세요"
          />
        </AppSelectionForm>
      );

    case "consent":
      return (
        <ConsentForm>
          <Top
            title="입금 알림만 읽어요"
            description="고른 금융 앱의 새 알림만 읽고, 입금 확인에만 써요"
          />
          <ScopeList
            title="읽는 것"
            items={["입금 금액과 입금자명", "입금 시각과 금융 앱 이름"]}
            allowed
          />
          <ScopeList
            title="읽지 않는 것"
            items={["다른 앱 알림, 계좌 잔액", "인증번호와 비밀번호"]}
          />
        </ConsentForm>
      );

    case "permission":
      return (
        <>
          <ScreenBody>
            <Top
              title="알림 읽기를 허용해 주세요"
              description="설정 화면에서 엔빵을 찾아 허용하면 돼요"
            />
            <IllustrationPlaceholder label="알림 접근 설정 화면 그림" />
            <StepList
              steps={[
                { title: "아래 설정 열기 누르기" },
                { title: "목록에서 엔빵 찾기" },
                { title: "알림 읽기 허용 켜기", detail: "돌아오면 켜졌는지 바로 확인해요" },
              ]}
            />
          </ScreenBody>
          <BottomCTA
            primary={
              <ButtonLink size="cta" href={routes.automationSetup("test")}>
                설정 열기
              </ButtonLink>
            }
          />
        </>
      );

    case "test":
      return (
        <>
          <ScreenBody>
            <Top
              title="테스트 입금을 보내 보세요"
              description="내 계좌로 1원을 보내면 알림을 받았는지 바로 보여드려요"
            />
            <div className="flex items-center gap-3 rounded-xl bg-bg-neutral-weak px-5 py-[18px]">
              <span
                className="size-2.5 animate-pulse rounded-full bg-fg-informative"
                aria-hidden="true"
              />
              <p className="text-body-small">입금 알림을 기다리고 있어요</p>
            </div>
          </ScreenBody>
          <BottomCTA
            hint="시간이 걸리면 나중에 확인해도 돼요"
            secondary={
              <ButtonLink size="cta" variant="weak" href={routes.automationSetup("done")}>
                나중에
              </ButtonLink>
            }
            primary={
              <ButtonLink size="cta" href={routes.automationSetup("done")}>
                받았는지 확인하기
              </ButtonLink>
            }
          />
        </>
      );

    case "done":
      return (
        <>
          <Result
            icon="check"
            title="자동 확인을 시작했어요"
            description="새 입금이 오면 납부를 확인하고 알려드릴게요"
          />
          <BottomCTA
            primary={
              <ButtonLink size="cta" href={routes.home}>
                정산 화면으로 가기
              </ButtonLink>
            }
          />
        </>
      );
  }
}

function IntroCase({
  icon,
  title,
  detail,
}: {
  icon: "check" | "question";
  title: string;
  detail: string;
}) {
  return (
    <div className="flex items-start gap-3.5 rounded-xl bg-bg-neutral-weak px-5 py-[18px]">
      <Icon
        name={icon}
        size={22}
        strokeWidth={icon === "check" ? 2.4 : 2}
        className={icon === "check" ? "text-fg-positive" : "text-fg-informative"}
      />
      <span className="flex flex-1 flex-col gap-between-text">
        <span className="text-row-title">{title}</span>
        <span className="text-row-detail text-fg-muted">{detail}</span>
      </span>
    </div>
  );
}

function ScopeList({
  title,
  items,
  allowed = false,
}: {
  title: string;
  items: string[];
  allowed?: boolean;
}) {
  return (
    <section className="flex flex-col gap-2.5 [&+&]:mt-6">
      <h3 className="text-body font-bold">{title}</h3>
      <ul className="flex flex-col gap-2.5 text-body-small">
        {items.map((item) => (
          <li key={item} className="flex items-center gap-2.5">
            <Icon
              name={allowed ? "check" : "x"}
              size={18}
              strokeWidth={2.4}
              className={allowed ? "text-fg-positive" : "text-fg-subtle"}
            />
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}
