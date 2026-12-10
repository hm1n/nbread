import type { ReactNode } from "react";

export type StepItem = {
  title: ReactNode;
  detail?: ReactNode;
  action?: ReactNode;
};

/** 순서대로 따라 해야 하는 안내예요. 번호는 실제 순서라서 붙여요. */
export function StepList({ steps }: { steps: StepItem[] }) {
  return (
    <ol className="flex flex-col gap-[18px]">
      {steps.map((step, index) => (
        <li key={index} className="flex items-start gap-3.5">
          <span className="grid size-[26px] flex-none place-items-center rounded-full bg-bg-neutral-weak text-row-detail font-semibold tabular-nums">
            {index + 1}
          </span>
          <span className="flex flex-1 flex-col gap-0.5 pt-0.5 text-body-small">
            {step.title}
            {step.detail && <span className="text-row-detail text-fg-subtle">{step.detail}</span>}
          </span>
          {step.action}
        </li>
      ))}
    </ol>
  );
}

/** 설명 그림이 들어갈 자리예요. 실제 캡처가 준비되면 이미지로 바꿔요. */
export function IllustrationPlaceholder({ label }: { label: string }) {
  return (
    <div className="mb-title-bottom grid h-[120px] place-items-center rounded-lg bg-bg-neutral-weak text-row-detail text-fg-subtle">
      {label}
    </div>
  );
}
