// 숫자와 날짜 표기 규칙은 design/design-system/patterns.md 3장을 따라요.
// 서버와 기기의 시간대가 달라도 같은 글자가 나오도록 한국 시간으로 고정해요. 한국은 서머타임이 없어요.

const KST_OFFSET_MS = 9 * 60 * 60 * 1000;

type KstParts = { year: number; month: number; day: number; hour: number; minute: number };

function toKst(value: string | Date): KstParts {
  const date = new Date(new Date(value).getTime() + KST_OFFSET_MS);
  return {
    year: date.getUTCFullYear(),
    month: date.getUTCMonth() + 1,
    day: date.getUTCDate(),
    hour: date.getUTCHours(),
    minute: date.getUTCMinutes(),
  };
}

const wonFormatter = new Intl.NumberFormat("ko-KR");

/** 5000 → "5,000원". 금액은 줄이지 않고 끝까지 써요. */
export function formatWon(amount: number): string {
  return `${wonFormatter.format(amount)}원`;
}

/** 올해면 "12월 5일", 다른 해면 "2025년 11월 25일" */
export function formatDate(value: string | Date, now: Date = new Date()): string {
  const target = toKst(value);
  const monthDay = `${target.month}월 ${target.day}일`;
  return target.year === toKst(now).year ? monthDay : `${target.year}년 ${monthDay}`;
}

/** "오후 3:12" */
export function formatTime(value: string | Date): string {
  const { hour, minute } = toKst(value);
  const meridiem = hour < 12 ? "오전" : "오후";
  const hour12 = hour % 12 === 0 ? 12 : hour % 12;
  return `${meridiem} ${hour12}:${String(minute).padStart(2, "0")}`;
}

/** "12월 5일 오후 3:12" */
export function formatDateTime(value: string | Date, now: Date = new Date()): string {
  return `${formatDate(value, now)} ${formatTime(value)}`;
}

/** 1시간 안이면 "3분 전", 오늘이면 "오후 3:12", 그 전이면 날짜예요. */
export function formatRelative(value: string | Date, now: Date = new Date()): string {
  const diffMs = now.getTime() - new Date(value).getTime();
  const minutes = Math.floor(diffMs / 60_000);
  if (minutes < 1) return "방금";
  if (minutes < 60) return `${minutes}분 전`;

  const target = toKst(value);
  const today = toKst(now);
  const sameDay =
    target.year === today.year && target.month === today.month && target.day === today.day;
  return sameDay ? formatTime(value) : formatDate(value, now);
}

/** 정산 기간 "2026-12" → "12월" */
export function formatPeriod(period: string): string {
  const month = Number(period.split("-")[1]);
  return `${month}월`;
}

/** 이름 첫 글자. 가입하지 않은 그룹원 아바타에 써요. */
export function initialOf(name: string): string {
  return Array.from(name.trim())[0] ?? "";
}
