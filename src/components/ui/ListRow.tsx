import Link from "next/link";
import type { Route } from "next";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Icon } from "./Icon";

type ListRowProps = {
  leading?: ReactNode;
  title: ReactNode;
  detail?: ReactNode;
  trailing?: ReactNode;
  /** 누르면 이동하는 행이에요. 오른쪽에 화살표가 붙어요. */
  href?: Route;
  /** 누르면 시트를 여는 것처럼 화면 안에서 동작하는 행이에요. */
  onClick?: () => void;
  showArrow?: boolean;
  /** 새로 들어온 결과라서 1초 동안 한 번 밝혀 보여줄 행이에요. 처음 그려질 때나 false에서 true로 바뀔 때 한 번 움직여요. */
  highlighted?: boolean;
  className?: string;
};

/**
 * 왼쪽, 내용, 오른쪽 세 칸 행이에요. 행 사이에 선을 긋지 않고 여백으로 나눠요.
 * 행 하나에 누를 곳은 하나예요. 행 안에 버튼을 두면 href와 onClick을 쓰지 않아요.
 * 화면 좌우 gutter 안에 넣어 쓰고, 눌림 면은 gutter 바깥으로 8px 덜 나가요.
 */
export function ListRow({
  leading,
  title,
  detail,
  trailing,
  href,
  onClick,
  showArrow = Boolean(href),
  highlighted = false,
  className,
}: ListRowProps) {
  const content = (
    <>
      {leading}
      <span className="flex min-w-0 flex-1 flex-col gap-between-text text-left">
        <span className="text-row-title [overflow-wrap:anywhere]">{title}</span>
        {detail && <span className="text-row-detail text-fg-subtle">{detail}</span>}
      </span>
      {trailing}
      {showArrow && <Icon name="chevron-right" size={18} className="flex-none text-fg-subtle" />}
    </>
  );

  // 강조 면도 눌림 면처럼 좌우 8px 바깥까지 칠해요.
  const surface = "-mx-2 w-[calc(100%+16px)] rounded-md px-2";
  const base = cn(
    "flex w-full items-center gap-3.5 py-row-y",
    detail ? "min-h-[72px]" : "min-h-[60px]",
    highlighted && cn(surface, "motion-highlight"),
    className,
  );
  const pressable = cn(
    surface,
    "transition-colors duration-fast ease-standard active:bg-bg-transparent-pressed",
  );

  if (href) {
    return (
      <Link href={href} className={cn(base, pressable)}>
        {content}
      </Link>
    );
  }
  if (onClick) {
    return (
      <button type="button" onClick={onClick} className={cn(base, pressable)}>
        {content}
      </button>
    );
  }
  return <div className={base}>{content}</div>;
}

/** 오른쪽 칸에 금액과 상태를 두 줄로 놓을 때 써요. */
export function ListRowTrailing({ top, bottom }: { top: ReactNode; bottom?: ReactNode }) {
  return (
    <span className="flex flex-none flex-col items-end gap-between-text text-right">
      <span className="text-row-title tabular-nums">{top}</span>
      {bottom}
    </span>
  );
}
