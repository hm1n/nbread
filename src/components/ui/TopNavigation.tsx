import Link from "next/link";
import type { Route } from "next";
import type { ReactNode } from "react";
import { Icon, type IconName } from "./Icon";

type Leading =
  | { type: "back"; href: Route }
  /** 단계 흐름의 첫 화면이나 흐름 전체를 끝낼 때 써요. */
  | { type: "close"; href: Route }
  | { type: "custom"; node: ReactNode };

/** 높이 56px 이동줄이에요. 제목은 iOS와 Android 모두 가운데에 둬요. */
export function TopNavigation({
  leading,
  title,
  trailing,
}: {
  leading?: Leading;
  title?: string;
  trailing?: ReactNode;
}) {
  return (
    <header className="relative flex h-14 flex-none items-center justify-between px-2.5">
      <div className="flex min-w-11 items-center">
        {leading?.type === "back" && <NavIconLink href={leading.href} icon="back" label="뒤로" />}
        {leading?.type === "close" && <NavIconLink href={leading.href} icon="close" label="닫기" />}
        {leading?.type === "custom" && leading.node}
      </div>
      {title && (
        <h1 className="pointer-events-none absolute inset-x-16 truncate text-center text-[1.0625rem] font-semibold">
          {title}
        </h1>
      )}
      <div className="flex min-w-11 items-center justify-end">{trailing}</div>
    </header>
  );
}

const iconButtonClass =
  "relative grid size-11 place-items-center rounded-[12px] text-fg-neutral transition-colors duration-fast ease-standard active:bg-bg-transparent-pressed";

/** 아이콘만 있는 버튼은 터치 영역 44px 이상이고 이름표가 있어야 해요. */
export function NavIconLink({
  href,
  icon,
  label,
  badge = false,
}: {
  href: Route;
  icon: IconName;
  label: string;
  badge?: boolean;
}) {
  return (
    <Link href={href} aria-label={label} className={iconButtonClass}>
      <Icon name={icon} strokeWidth={icon === "back" || icon === "close" ? 2 : 1.8} />
      {badge && (
        <span className="absolute right-2.5 top-2.5 size-[7px] rounded-full bg-fg-critical" />
      )}
    </Link>
  );
}
