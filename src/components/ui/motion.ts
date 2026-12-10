// 모션 값은 globals.css의 CSS 변수 하나에서만 정해요. 스크립트 모션도 같은 값을 읽어 써요.
// design/design-system/foundations.md 6장 모션, 7장 누름 반응

export type MotionDuration = "fast" | "base" | "slow";
export type MotionEasing = "standard" | "enter" | "exit";

/** SEED 누름 반응 공식이에요. 세로로 2px 줄어드는 만큼 작아져요. */
const PRESS_SHRINK_PX = 2;
const PRESS_MIN_BASIS_PX = 24;

/** 기준 = max(높이, 너비÷4, 24), 배율 = (기준-2)/기준 */
export function pressScale(width: number, height: number): number {
  const basis = Math.max(height, width / 4, PRESS_MIN_BASIS_PX);
  return (basis - PRESS_SHRINK_PX) / basis;
}

function cssVar(name: string): string {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}

/** "150ms"나 "0.15s"를 밀리초 숫자로 바꿔요. */
export function parseDuration(value: string): number {
  const amount = Number.parseFloat(value);
  if (Number.isNaN(amount)) return 0;
  return value.endsWith("ms") ? amount : amount * 1000;
}

export function motionDuration(name: MotionDuration): number {
  return parseDuration(cssVar(`--duration-${name}`));
}

export function motionEasing(name: MotionEasing): string {
  return cssVar(`--ease-${name}`) || "ease";
}

export function prefersReducedMotion(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * 요소와 그 안에서 돌고 있는 유한한 애니메이션이 모두 끝날 때까지 기다려요.
 * 무한 반복 애니메이션은 기다리지 않아요. 취소된 애니메이션도 끝난 것으로 봐요.
 */
export async function animationsSettled(element: Element): Promise<void> {
  const running = element
    .getAnimations({ subtree: true })
    .filter((animation) => animation.effect?.getComputedTiming().endTime !== Infinity);
  await Promise.allSettled(running.map((animation) => animation.finished));
}

function cssNumber(name: string, fallback: number): number {
  const value = Number.parseFloat(cssVar(name));
  return Number.isNaN(value) ? fallback : value;
}

/** 취소되거나 요소가 사라져도 기다림이 끝나게 해요. */
function settled(animation: Animation): Promise<void> {
  return animation.finished.then(
    () => undefined,
    () => undefined,
  );
}

function listGap(item: HTMLElement): number {
  const parent = item.parentElement;
  if (!parent) return 0;
  return Number.parseFloat(getComputedStyle(parent).rowGap) || 0;
}

/**
 * 목록에서 항목 하나를 빼는 모션이에요. 확인 대기 카드를 처리했을 때 써요. foundations.md 6장
 * item은 높이를 접는 바깥 틀이고, 그 첫 자식이 흐려지며 살짝 작아지는 내용이에요.
 * 한 요소에는 모션 하나만 붙이고, 내용이 먼저 사라진 뒤 자리가 접혀요.
 * 동작 줄이기 설정이면 내용만 흐려지고 자리는 바로 빠져요.
 */
export async function leaveListItem(item: HTMLElement): Promise<void> {
  const reduce = prefersReducedMotion();
  const content = item.firstElementChild;
  if (content) {
    const scale = cssNumber("--motion-scale-from", 1);
    await settled(
      content.animate(
        [
          { opacity: 1, transform: "none" },
          { opacity: 0, transform: reduce ? "none" : `scale(${scale})` },
        ],
        { duration: motionDuration("fast"), easing: motionEasing("exit"), fill: "forwards" },
      ),
    );
  }
  if (reduce) return;

  // 목록 gap만큼 아래 여백을 당겨서 자리가 다 접히면 다음 항목이 제자리에 와요.
  item.style.overflow = "hidden";
  await settled(
    item.animate(
      [
        { height: `${item.offsetHeight}px`, marginBottom: "0px" },
        { height: "0px", marginBottom: `${-listGap(item)}px` },
      ],
      { duration: motionDuration("base"), easing: motionEasing("standard"), fill: "forwards" },
    ),
  );
}

/**
 * 뺐던 항목을 목록에 되돌리는 모션이에요. leaveListItem을 거꾸로 해요.
 * 자리가 먼저 벌어지고, 그다음 내용이 나타나요. 실행 취소했을 때 써요.
 */
export async function enterListItem(item: HTMLElement): Promise<void> {
  const reduce = prefersReducedMotion();
  const content = item.firstElementChild;
  const base = motionDuration("base");
  const animations: Promise<void>[] = [];

  if (!reduce) {
    item.style.overflow = "hidden";
    animations.push(
      settled(
        item.animate(
          [
            { height: "0px", marginBottom: `${-listGap(item)}px` },
            { height: `${item.offsetHeight}px`, marginBottom: "0px" },
          ],
          { duration: base, easing: motionEasing("standard") },
        ),
      ),
    );
  }
  if (content) {
    const scale = cssNumber("--motion-scale-from", 1);
    animations.push(
      settled(
        content.animate(
          [
            { opacity: 0, transform: reduce ? "none" : `scale(${scale})` },
            { opacity: 1, transform: "none" },
          ],
          {
            duration: motionDuration("fast"),
            easing: motionEasing("enter"),
            // 자리가 다 벌어진 뒤에 나타나요. 그동안은 첫 장면으로 숨겨 둬요.
            delay: reduce ? 0 : base,
            fill: "backwards",
          },
        ),
      ),
    );
  }
  await Promise.all(animations);
  item.style.removeProperty("overflow");
}
