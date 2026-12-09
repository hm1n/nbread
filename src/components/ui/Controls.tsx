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
    <label className="-mx-2 flex min-h-[60px] cursor-pointer items-center gap-3.5 rounded-md px-2 py-row-y active:bg-bg-transparent-pressed">
      <input
        type="radio"
        name={name}
        value={value}
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
        className={cn(
          "size-6 flex-none cursor-pointer appearance-none rounded-full border-2 border-stroke-neutral-weak transition-[border] duration-fast",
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
    <label className="-mx-2 flex min-h-12 cursor-pointer items-center gap-3.5 rounded-md px-2 py-2.5 active:bg-bg-transparent-pressed">
      <span className="relative grid size-6 flex-none place-items-center">
        <input
          type="checkbox"
          name={name}
          value={value}
          checked={checked}
          onChange={(event) => onChange(event.target.checked)}
          className="peer absolute inset-0 cursor-pointer appearance-none rounded-[7px] border-2 border-stroke-neutral-weak checked:border-0 checked:bg-bg-brand-solid"
        />
        <Icon
          name="check"
          size={16}
          strokeWidth={2.4}
          className="pointer-events-none relative text-fg-on-solid opacity-0 peer-checked:opacity-100"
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
      className="flex min-h-[60px] w-full items-center gap-3.5 py-row-y text-left"
    >
      <span className="flex min-w-0 flex-1 flex-col gap-between-text">
        <span className="text-row-title">{label}</span>
        {detail && <span className="text-row-detail text-fg-subtle">{detail}</span>}
      </span>
      <span
        aria-hidden="true"
        className={cn(
          "relative h-[30px] w-[50px] flex-none rounded-full transition-colors duration-base",
          checked ? "bg-bg-brand-solid" : "bg-bg-neutral-weak-pressed",
        )}
      >
        <span
          className={cn(
            "absolute top-[3px] size-6 rounded-full bg-bg-layer-default shadow-s2 transition-[left] duration-base ease-standard",
            checked ? "left-[23px]" : "left-[3px]",
          )}
        />
      </span>
    </button>
  );
}
