import { cn } from "@/lib/cn";
import { initialOf } from "@/lib/format";
import { Icon, type IconName } from "./Icon";

export type AvatarTone = "neutral" | "positive" | "informative" | "warning";

const toneClass: Record<AvatarTone, string> = {
  neutral: "bg-bg-neutral-weak text-fg-muted",
  positive: "bg-bg-positive-weak text-fg-positive",
  informative: "bg-bg-informative-weak text-fg-informative",
  warning: "bg-bg-warning-weak text-fg-warning",
};

type AvatarProps = {
  /** 사진이 없는 그룹원은 이름 첫 글자를 보여줘요. */
  name?: string;
  icon?: IconName;
  tone?: AvatarTone;
  shape?: "circle" | "square";
};

/** 목록에서 쓰는 40px 아바타예요. 앱 아이콘처럼 쓸 때는 square를 써요. */
export function Avatar({ name, icon, tone = "neutral", shape = "circle" }: AvatarProps) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "grid size-10 flex-none place-items-center text-body-small font-semibold",
        shape === "circle" ? "rounded-full" : "rounded-[12px]",
        toneClass[tone],
      )}
    >
      {icon ? <Icon name={icon} size={22} /> : name ? initialOf(name) : null}
    </span>
  );
}
