import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * 화면 하나의 틀이에요. TopNavigation, Top, 본문, BottomCTA 순서로 넣어요.
 * 콘텐츠 최대 폭은 480px이고 태블릿에서는 가운데에 둬요.
 */
export function Screen({
  children,
  surface = "default",
}: {
  children: ReactNode;
  /** 카드가 많은 화면은 basement 바닥 위에 카드를 올려요. */
  surface?: "default" | "basement";
}) {
  return (
    <div
      className={cn(
        "relative mx-auto flex min-h-dvh w-full max-w-screen flex-col pt-[env(safe-area-inset-top)]",
        surface === "default" ? "bg-bg-layer-default" : "bg-bg-layer-basement",
      )}
    >
      {children}
    </div>
  );
}

/** 좌우 gutter 24px를 두는 본문 영역이에요. */
export function ScreenBody({ children, className }: { children: ReactNode; className?: string }) {
  return <main className={cn("flex flex-1 flex-col px-gutter", className)}>{children}</main>;
}
