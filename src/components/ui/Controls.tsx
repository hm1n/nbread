"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Icon } from "./Icon";

// Checkbox와 Radio는 24px이고 행 전체를 눌러도 선택돼요.
// Switch는 저장 버튼 없이 바로 적용되는 설정에만 써요.

type ChoiceRowProps = {
  label: ReactNode;
  detail?: ReactNode;
  trailing?: ReactNode;
  checked: boolean;
  onChange: (checked: boolean) => void;
  name?: string;
  value?: string;
};

export function RadioRow({
  label,
  detail,
  trailing,
  checked,
  onChange,
  name,
  value,
}: ChoiceRowProps) {
  return (
    <label className="-mx-2 flex min-h-[60px] cursor-pointer items-center gap-3.5 rounded-md px-2 py-row-y transition-colors duration-fast ease-standard active:bg-bg-transparent-pressed">
      <input
        type="radio"
        name={name}
        value={value}
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
        // 고르면 테두리가 안쪽으로 두꺼워지며 가운데 점이 생겨요. 동작 줄이기 설정이면 색만 바뀌어요.
        className={cn(
          "size-6 flex-none cursor-pointer appearance-none rounded-full border-2 border-stroke-neutral-weak transition-[border-color,border-width] duration-fast ease-standard motion-reduce:transition-colors",
          "checked:border-[7px] checked:border-bg-brand-solid",
        )}
      />
      <span className="flex min-w-0 flex-1 flex-col gap-between-text">
        <span className="text-row-title">{label}</span>
        {detail && <span className="text-row-detail text-fg-subtle">{detail}</span>}
      </span>
      {trailing}
    </label>
  );
}

export function CheckboxRow({
  label,
  detail,
  trailing,
  checked,
  onChange,
  name,
  value,
}: ChoiceRowProps) {
  return (
    <label className="-mx-2 flex min-h-12 cursor-pointer items-center gap-3.5 rounded-md px-2 py-2.5 transition-colors duration-fast ease-standard active:bg-bg-transparent-pressed">
      <span className="relative grid size-6 flex-none place-items-center">
        <input
          type="checkbox"
          name={name}
          value={value}
          checked={checked}
          onChange={(event) => onChange(event.target.checked)}
          // 테두리 두께는 그대로 두고 색만 바꿔서 칸 크기가 흔들리지 않게 해요.
          className="peer absolute inset-0 cursor-pointer appearance-none rounded-[7px] border-2 border-stroke-neutral-weak transition-colors duration-fast ease-standard checked:border-bg-brand-solid checked:bg-bg-brand-solid"
        />
        {/* 체크 표시는 작게 시작해서 제자리로 커지며 나타나요. 동작 줄이기 설정이면 투명도만 바뀌어요. */}
        <Icon
          name="check"
          size={16}
          strokeWidth={2.4}
          className="pointer-events-none relative scale-50 text-fg-on-solid opacity-0 transition-[opacity,transform] duration-fast ease-enter peer-checked:scale-100 peer-checked:opacity-100 motion-reduce:transform-none"
        />
      </span>
      <span className="flex min-w-0 flex-1 flex-col gap-between-text">
        <span className="text-body-small">{label}</span>
        {detail && <span className="text-row-detail text-fg-subtle">{detail}</span>}
      </span>
      {trailing}
    </label>
  );
}

/** 행 전체가 스위치예요. 스위치는 색이 상태를 나타내서 누를 때 색을 바꾸지 않아요. */
export function SwitchRow({
  label,
  detail,
  checked,
  onChange,
}: {
  label: ReactNode;
  detail?: ReactNode;
  checked: boolean;
  onChange: (checked: boolean) => void;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className="group flex min-h-[60px] w-full items-center gap-3.5 py-row-y text-left"
    >
      <span className="flex min-w-0 flex-1 flex-col gap-between-text">
        <span className="text-row-title">{label}</span>
        {detail && <span className="text-row-detail text-fg-subtle">{detail}</span>}
      </span>
      <span
        aria-hidden="true"
        className={cn(
          "relative h-[30px] w-[50px] flex-none rounded-full transition-colors duration-base ease-standard",
          checked ? "bg-bg-brand-solid" : "bg-bg-neutral-weak-pressed",
        )}
      >
        {/*
         * 손잡이는 left 대신 transform으로 옮겨서 레이아웃을 다시 계산하지 않아요.
         * 누르고 있으면 손잡이가 4px 늘어나 눌리는 느낌을 줘요. 켜진 쪽에서는 왼쪽으로 늘어나고, 동작 줄이기 설정이면 늘어나지 않아요.
         */}
        <span
          className={cn(
            "absolute left-[3px] top-[3px] h-6 w-6 rounded-full bg-bg-layer-default shadow-s2 transition-[transform,width] duration-base ease-standard motion-safe:group-active:w-7 motion-reduce:transition-none",
            checked ? "translate-x-5 motion-safe:group-active:translate-x-4" : "translate-x-0",
          )}
        />
      </span>
    </button>
  );
}
