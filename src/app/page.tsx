import Link from "next/link";
import { Avatar } from "@/components/ui/Avatar";
import { Badge } from "@/components/ui/Badge";
import { Icon } from "@/components/ui/Icon";
import { ListRow } from "@/components/ui/ListRow";
import { ListSection } from "@/components/ui/ListSection";
import { Screen, ScreenBody } from "@/components/ui/Screen";
import { Top } from "@/components/ui/Top";
import { NavIconLink, TopNavigation } from "@/components/ui/TopNavigation";
import { AutomationBanner } from "@/features/automation/components/AutomationBanner";
import { AutomationStatusLine } from "@/features/automation/components/AutomationStatusLine";
import { getAutomationStatus } from "@/features/automation/queries";
import { groupStatusView, paidCountText, summarizeSettlements } from "@/features/groups/model";
import { listGroupSettlements } from "@/features/groups/queries";
import { listReviewItems } from "@/features/review/queries";
import type { ReviewItem } from "@/features/review/types";
import { formatWon } from "@/lib/format";
import { routes } from "@/lib/routes";
import type { Route } from "next";

/** 홈이에요. 할 일이 먼저 보이도록 확인할 입금 건수를 제목으로 써요. P7 */
export default async function HomePage() {
  const [groups, reviewItems, automation] = await Promise.all([
    listGroupSettlements(),
    listReviewItems(),
    getAutomationStatus(),
  ]);

  return (
    <Screen>
      <TopNavigation
        leading={{
          type: "custom",
          node: <span className="pl-3.5 text-[1.3125rem] font-bold tracking-[-0.03em]">엔빵</span>,
        }}
        trailing={
          <>
            <NavIconLink
              href={routes.notifications}
              icon="bell"
              label="알림"
              badge={reviewItems.length > 0}
            />
            <NavIconLink href={routes.automation} icon="settings" label="자동화 상태" />
          </>
        }
      />
      <AutomationBanner status={automation} />
      <ScreenBody>
        <Top
          title={
            reviewItems.length > 0
              ? `확인할 입금이 ${reviewItems.length}건 있어요`
              : "모두 확인했어요"
          }
        />

        {!automation.enabled ? (
          <HomeCard
            href={routes.automationSetup()}
            icon="bell"
            title="입금을 자동으로 확인해 보세요"
            detail="금융 앱 입금 알림으로 납부를 확인해요"
          />
        ) : (
          reviewItems.length > 0 && (
            <HomeCard
              href={routes.review}
              icon="question"
              title={reviewSummary(reviewItems)}
              detail="눌러서 누구 입금인지 확인해요"
            />
          )
        )}

        <ListSection title="내 구독" count={groups.length} className="mt-section">
          {groups.map(({ group, settlements }) => {
            const summary = summarizeSettlements(settlements);
            const status = groupStatusView(summary);
            return (
              <ListRow
                key={group.id}
                href={routes.group(group.id)}
                showArrow={false}
                leading={<Avatar name={group.name} shape="square" />}
                title={group.name}
                detail={paidCountText(summary)}
                trailing={<Badge tone={status.tone}>{status.label}</Badge>}
              />
            );
          })}
        </ListSection>

        <AutomationStatusLine status={automation} className="mt-auto pb-7 pt-6" />
      </ScreenBody>
    </Screen>
  );
}

function reviewSummary(items: ReviewItem[]): string {
  const first = items[0];
  const name = first.candidates[0]?.memberName ?? first.transaction.depositorName;
  const head = `${name}님 ${formatWon(first.transaction.amount)}`;
  return items.length > 1 ? `${head} 외 ${items.length - 1}건` : head;
}

function HomeCard({
  href,
  icon,
  title,
  detail,
}: {
  href: Route;
  icon: "bell" | "question";
  title: string;
  detail: string;
}) {
  return (
    <Link
      href={href}
      className="flex items-center gap-3.5 rounded-xl bg-bg-neutral-weak px-5 py-[18px] transition-colors duration-fast active:bg-bg-neutral-weak-pressed"
    >
      <Avatar icon={icon} tone="informative" />
      <span className="flex min-w-0 flex-1 flex-col gap-between-text">
        <span className="text-row-title">{title}</span>
        <span className="text-row-detail text-fg-subtle">{detail}</span>
      </span>
      <Icon name="chevron-right" size={18} className="flex-none text-fg-subtle" />
    </Link>
  );
}
