"use client";

import type { InputHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

/**
 * 상자형 입력칸이에요. 높이 56px, 라벨은 늘 보여요.
 * 오류 문구는 칸 바로 아래에 두고 해결 방법을 함께 써요. W8
 */
export function TextField({
  id,
  label,
  value,
  onChange,
  unit,
  error,
  ...props
}: Omit<InputHTMLAttributes<HTMLInputElement>, "value" | "onChange" | "id"> & {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  /** 금액처럼 오른쪽에 고정할 단위예요. */
  unit?: string;
  error?: string;
}) {
  const errorId = `${id}-error`;
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-row-detail font-medium text-fg-muted">
        {label}
      </label>
      {/* 테두리는 늘 그려 두고 색만 바꿔요. 포커스와 오류 표시가 뚝 생기지 않고 서서히 나타나요. */}
      <div
        className={cn(
          "flex h-14 items-center gap-2 rounded-md bg-bg-neutral-weak px-[18px] outline outline-2 transition-[outline-color] duration-fast ease-standard focus-within:outline-stroke-focus-ring",
          error ? "outline-fg-critical" : "outline-transparent",
        )}
      >
        <input
          id={id}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          className="min-w-0 flex-1 bg-transparent text-[1.0625rem] font-semibold tabular-nums outline-none placeholder:font-normal placeholder:text-fg-placeholder"
          {...props}
        />
        {unit && <span className="flex-none text-body text-fg-muted">{unit}</span>}
      </div>
      {error && (
        <p id={errorId} className="motion-fade-in text-row-detail text-fg-critical">
          {error}
        </p>
      )}
    </div>
  );
}
