// 자동화 설정 흐름의 단계 순서예요. design/design-system/patterns.md 6장을 따라요.
// 권한 단계에서 Android는 알림 접근 설정으로, iPhone은 단축어 설정 화면으로 갈라져요.

export const SETUP_STEPS = ["intro", "apps", "consent", "permission", "test", "done"] as const;

export type SetupStep = (typeof SETUP_STEPS)[number];

export function parseSetupStep(value: string | string[] | undefined): SetupStep {
  const step = Array.isArray(value) ? value[0] : value;
  return SETUP_STEPS.find((item) => item === step) ?? "intro";
}

export function stepNumber(step: SetupStep): number {
  return SETUP_STEPS.indexOf(step) + 1;
}

export function previousStep(step: SetupStep): SetupStep | null {
  const index = SETUP_STEPS.indexOf(step);
  return index > 0 ? SETUP_STEPS[index - 1] : null;
}

export function nextStep(step: SetupStep): SetupStep | null {
  const index = SETUP_STEPS.indexOf(step);
  return SETUP_STEPS[index + 1] ?? null;
}
