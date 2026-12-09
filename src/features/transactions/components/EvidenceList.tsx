import { Icon, type IconName } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";
import { evidenceLabel } from "../evidence";
import type { Evidence, EvidenceResult } from "../types";

// 추천과 자동 정산의 근거 목록이에요. 퍼센트 대신 조건마다 아이콘과 글자로 보여줘요. P3
// 색만으로 구분하지 않도록 일치, 불일치, 모름의 아이콘 모양이 모두 달라요.

const resultStyle: Record<
  EvidenceResult,
  { icon: IconName; iconClass: string; textClass: string; srLabel: string }
> = {
  match: { icon: "check", iconClass: "text-fg-positive", textClass: "", srLabel: "맞아요" },
  mismatch: { icon: "x", iconClass: "text-fg-critical", textClass: "", srLabel: "맞지 않아요" },
  unknown: {
    icon: "question",
    iconClass: "text-fg-subtle",
    textClass: "text-fg-muted",
    srLabel: "확인 필요",
  },
};

export function EvidenceList({
  evidence,
  period,
  className,
}: {
  evidence: Evidence[];
  period?: string;
  className?: string;
}) {
  return (
    <ul className={cn("flex flex-col gap-2 text-body-small", className)}>
      {evidence.map((item) => {
        const style = resultStyle[item.result];
        return (
          <li key={item.condition} className={cn("flex items-center gap-2.5", style.textClass)}>
            <Icon
              name={style.icon}
              size={18}
              strokeWidth={item.result === "unknown" ? 2 : 2.4}
              className={cn("flex-none", style.iconClass)}
            />
            <span className="sr-only">{style.srLabel}: </span>
            {evidenceLabel(item, { period })}
          </li>
        );
      })}
    </ul>
  );
}
