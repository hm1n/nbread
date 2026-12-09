import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * 화면 맨 아래 고정 버튼 영역이에요. 안에 넣는 버튼은 size="cta"를 써요.
 * 버튼 두 개는 약한 버튼 3 : 강한 버튼 7로 나누고 약한 버튼이 왼쪽이에요.
 * 배경은 위로 갈수록 투명해져서 스크롤 끝까지 내용이 보여요. 결정 D4
 */
export function BottomCTA({
  primary,
  secondary,
  hint,
  surface = "default",
  className,
}: {
  primary: ReactNode;
  secondary?: ReactNode;
  /** 버튼 위 한 줄 안내예요. 화면 설명을 반복하지 않아요. W5 */
  hint?: ReactNode;
  surface?: "default" | "basement" | "floating";
  className?: string;
}) {
  const fade = {
    default: "var(--bg-layer-default)",
    basement: "var(--bg-layer-basement)",
    floating: "var(--bg-layer-floating)",
  }[surface];

  return (
    <div
      className={cn(
        "sticky bottom-0 z-10 mt-auto flex flex-col gap-2.5 px-gutter pb-safe pt-5",
        className,
      )}
      style={{ background: `linear-gradient(to bottom, transparent, ${fade} 28%)` }}
    >
      {hint && <p className="text-center text-row-detail text-fg-subtle">{hint}</p>}
      <div className="flex gap-2">
        {secondary && <div className="flex flex-[3] [&>*]:w-full">{secondary}</div>}
        <div className="flex flex-[7] [&>*]:w-full">{primary}</div>
      </div>
    </div>
  );
}
