"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

// SEED Snackbar 기준이에요.
// 화면 아래, 하단 버튼 위에 떠요. 한 번에 하나만 보여주고 나머지는 차례를 기다려요.
// 4초 동안 보이고, 행동이 있으면 6초예요. 누르고 있는 동안은 사라지지 않아요.

const DURATION_MS = 4000;
const DURATION_WITH_ACTION_MS = 6000;

export type ToastOptions = {
  /** 한 문장이면 마침표를 찍지 않아요. */
  message: string;
  /** 행동은 하나예요. 보통 "실행 취소"예요. */
  actionLabel?: string;
  onAction?: () => void;
};

type QueuedToast = ToastOptions & { id: number };

const ToastContext = createContext<((options: ToastOptions) => void) | null>(null);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [queue, setQueue] = useState<QueuedToast[]>([]);
  const [held, setHeld] = useState(false);
  const current = queue[0];

  const show = useCallback((options: ToastOptions) => {
    setQueue((items) => [...items, { ...options, id: Date.now() + Math.random() }]);
  }, []);

  const dismiss = useCallback(() => setQueue((items) => items.slice(1)), []);

  useEffect(() => {
    if (!current || held) return;
    const timer = window.setTimeout(
      dismiss,
      current.actionLabel ? DURATION_WITH_ACTION_MS : DURATION_MS,
    );
    return () => window.clearTimeout(timer);
  }, [current, held, dismiss]);

  const value = useMemo(() => show, [show]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div
        aria-live="polite"
        className="pointer-events-none fixed inset-x-0 bottom-[calc(96px+env(safe-area-inset-bottom))] z-50 mx-auto max-w-screen px-inset"
      >
        {current && (
          <div
            key={current.id}
            onPointerDown={() => setHeld(true)}
            onPointerUp={() => setHeld(false)}
            onPointerLeave={() => setHeld(false)}
            className="pointer-events-auto flex animate-toast-in items-center justify-between gap-3 rounded-md bg-bg-inverse px-4 py-3.5 text-body-small text-bg-layer-default shadow-s3"
          >
            <span>{current.message}</span>
            {current.actionLabel && (
              <button
                type="button"
                className="-my-2 flex-none px-1 py-2 font-bold"
                onClick={() => {
                  current.onAction?.();
                  dismiss();
                }}
              >
                {current.actionLabel}
              </button>
            )}
          </div>
        )}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const show = useContext(ToastContext);
  if (!show) throw new Error("useToast는 ToastProvider 안에서만 쓸 수 있어요");
  return show;
}
