"use client";

import { useEffect, useRef, useState } from "react";
import { animationsSettled } from "./motion";

export type ModalState = "open" | "closed";

/**
 * open 값에 맞춰 <dialog>를 모달로 열고 닫아요.
 * 브라우저 기본 모달이라 포커스가 안에 머물고, Esc나 Android 뒤로 가기로 닫으면 onClose가 불려요.
 *
 * 닫을 때는 data-state를 "closed"로 바꿔 나가는 모션을 먼저 보여주고, 모션이 끝나면 dialog를 닫아요.
 * 그동안 내용이 사라지지 않게 present가 true로 남아 있어요. 내용은 present일 때만 그려요.
 */
export function useModalDialog(open: boolean, onClose: () => void) {
  const ref = useRef<HTMLDialogElement>(null);
  const [present, setPresent] = useState(open);
  // 열리는 순간 같은 렌더에서 내용을 그려야 showModal과 들어오는 모션이 함께 시작돼요.
  if (open && !present) setPresent(true);

  const openRef = useRef(open);
  const onCloseRef = useRef(onClose);
  useEffect(() => {
    openRef.current = open;
    onCloseRef.current = onClose;
  });

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open) {
      if (!dialog.open) dialog.showModal();
      return;
    }
    if (!dialog.open) {
      setPresent(false);
      return;
    }
    // 나가는 모션 중에 다시 열리면 닫지 않고 그대로 둬요.
    let cancelled = false;
    void animationsSettled(dialog).then(() => {
      if (cancelled) return;
      dialog.close();
      setPresent(false);
    });
    return () => {
      cancelled = true;
    };
  }, [open]);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    const handleCancel = (event: Event) => {
      event.preventDefault();
      onCloseRef.current();
    };
    // 브라우저가 cancel을 막지 못하고 바로 닫아 버린 경우에도 화면 상태를 맞춰요.
    const handleClose = () => {
      if (openRef.current) onCloseRef.current();
    };
    dialog.addEventListener("cancel", handleCancel);
    dialog.addEventListener("close", handleClose);
    return () => {
      dialog.removeEventListener("cancel", handleCancel);
      dialog.removeEventListener("close", handleClose);
    };
  }, []);

  const state: ModalState = open ? "open" : "closed";
  return { ref, present, state };
}
