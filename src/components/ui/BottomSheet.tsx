"use client";

import { useId, type ReactNode } from "react";
import { Icon } from "./Icon";
import { useModalDialog } from "./useModalDialog";

/**
 * 당근 SEED 방식 바텀시트예요.
 * 엔빵 시트는 실수하면 안 되는 선택이 많아서 손잡이 없이 닫기 버튼을 둬요.
 * 시트는 한 번에 하나예요. 시트 안에서 다른 시트를 열지 말고 내용을 바꿔요. P11
 * 최대 높이는 화면의 90%예요. 더 길면 별도 화면으로 만들어요.
 * 닫힐 때 아래로 내려가는 모션이 끝날 때까지 내용을 그대로 그려요.
 * 그러니 open을 false로 바꿀 때 제목이나 내용에 쓰는 값은 비우지 말고 남겨 둬요.
 */
export function BottomSheet({
  open,
  onClose,
  title,
  description,
  children,
  footer,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: ReactNode;
  children?: ReactNode;
  /** 보통 BottomCTA surface="floating"을 넣어요. */
  footer?: ReactNode;
}) {
  const { ref, present, state } = useModalDialog(open, onClose);
  const titleId = useId();

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      data-state={state}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      className="m-0 mx-auto mt-auto max-h-[90dvh] w-full max-w-screen overflow-visible bg-transparent p-0 text-fg-neutral motion-backdrop data-[state=closed]:pointer-events-none"
    >
      {present && (
        <div className="motion-sheet flex max-h-[90dvh] flex-col rounded-t-sheet bg-bg-layer-floating pt-3 shadow-s2">
          <div className="flex items-start justify-between pl-gutter pr-2.5 pt-3">
            <h2 id={titleId} className="pt-1.5 text-sheet-title">
              {title}
            </h2>
            <button
              type="button"
              onClick={onClose}
              aria-label="닫기"
              className="grid size-11 flex-none place-items-center rounded-[12px] transition-colors duration-fast ease-standard active:bg-bg-transparent-pressed"
            >
              <Icon name="close" />
            </button>
          </div>
          {description && (
            <p className="px-gutter pt-1.5 text-body-small text-fg-muted">{description}</p>
          )}
          <div className="overflow-y-auto px-gutter pt-5">{children}</div>
          {footer}
        </div>
      )}
    </dialog>
  );
}
