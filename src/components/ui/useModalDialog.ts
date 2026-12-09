"use client";

import { useEffect, useRef } from "react";

/**
 * open 값에 맞춰 <dialog>를 모달로 열고 닫아요.
 * 브라우저 기본 모달이라 포커스가 안에 머물고, Esc나 Android 뒤로 가기로 닫으면 onClose가 불려요.
 */
export function useModalDialog(open: boolean, onClose: () => void) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    const handleCancel = (event: Event) => {
      event.preventDefault();
      onClose();
    };
    dialog.addEventListener("cancel", handleCancel);
    return () => dialog.removeEventListener("cancel", handleCancel);
  }, [onClose]);

  return ref;
}
