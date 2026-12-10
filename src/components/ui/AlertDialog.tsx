"use client";

import { useId } from "react";
import { Button } from "./Button";
import { useModalDialog } from "./useModalDialog";

/**
 * 되돌릴 수 없는 동작만 확인해요. P5
 * 설명에는 무엇을 잃는지 한 문장으로 써요. 왼쪽 버튼은 "닫기"예요. W4
 * 바깥을 눌러도 닫히지 않아요.
 * 닫힐 때 작아지며 사라지는 모션이 끝날 때까지 내용을 그대로 그려요. 제목과 설명 값은 비우지 말고 남겨 둬요.
 */
export function AlertDialog({
  open,
  onClose,
  onConfirm,
  title,
  description,
  confirmLabel,
  dismissLabel = "닫기",
  destructive = false,
}: {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  description: string;
  confirmLabel: string;
  dismissLabel?: string;
  destructive?: boolean;
}) {
  const { ref, present, state } = useModalDialog(open, onClose);
  const titleId = useId();
  const descriptionId = useId();

  return (
    <dialog
      ref={ref}
      role="alertdialog"
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
      data-state={state}
      className="w-[300px] max-w-[calc(100%-48px)] rounded-2xl bg-bg-layer-floating px-6 pb-5 pt-7 text-fg-neutral shadow-s3 motion-dialog motion-backdrop data-[state=closed]:pointer-events-none"
    >
      {present && (
        <div className="flex flex-col gap-2">
          <h2 id={titleId} className="text-dialog-title">
            {title}
          </h2>
          <p id={descriptionId} className="text-body-small text-fg-muted">
            {description}
          </p>
          <div className="mt-[18px] flex gap-2">
            <Button variant="weak" className="flex-1" onClick={onClose}>
              {dismissLabel}
            </Button>
            <Button
              variant={destructive ? "critical" : "brand"}
              className="flex-1"
              onClick={onConfirm}
            >
              {confirmLabel}
            </Button>
          </div>
        </div>
      )}
    </dialog>
  );
}
