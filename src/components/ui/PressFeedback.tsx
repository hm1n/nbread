"use client";

import { useEffect } from "react";
import { pressScale } from "./motion";

/**
 * .motion-press 요소를 누르는 순간 크기를 재서 --press-scale을 정해요.
 * 배율이 요소 크기마다 달라서 CSS만으로는 계산할 수 없어요. foundations.md 7장
 * 버튼마다 스크립트를 붙이지 않으려고 문서 하나에서 위임해서 받아요.
 */
export function PressFeedback() {
  useEffect(() => {
    const handlePointerDown = (event: PointerEvent) => {
      if (!(event.target instanceof Element)) return;
      const target = event.target.closest<HTMLElement>(".motion-press");
      if (!target) return;
      // offset 크기는 transform 영향을 받지 않아서 누르고 있는 중에 다시 재도 같아요.
      target.style.setProperty(
        "--press-scale",
        String(pressScale(target.offsetWidth, target.offsetHeight)),
      );
    };
    // iOS Safari는 touchstart 리스너가 있어야 터치에 :active를 적용해요.
    const handleTouchStart = () => {};

    document.addEventListener("pointerdown", handlePointerDown, { capture: true });
    document.addEventListener("touchstart", handleTouchStart, { passive: true });
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown, { capture: true });
      document.removeEventListener("touchstart", handleTouchStart);
    };
  }, []);

  return null;
}
