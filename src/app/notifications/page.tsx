import { Avatar, type AvatarTone } from "@/components/ui/Avatar";
import type { IconName } from "@/components/ui/Icon";
import { ListRow } from "@/components/ui/ListRow";
import { ListSection } from "@/components/ui/ListSection";
import { Result } from "@/components/ui/Feedback";
import { Screen, ScreenBody } from "@/components/ui/Screen";
import { TopNavigation } from "@/components/ui/TopNavigation";
import { groupNotificationsByDay, notificationHref } from "@/features/notifications/model";
import { listNotifications } from "@/features/notifications/queries";
import type { AppNotificationKind } from "@/features/notifications/types";
import { formatRelative, formatTime } from "@/lib/format";
import { routes } from "@/lib/routes";

const kindView: Record<AppNotificationKind, { icon: IconName; tone: AvatarTone }> = {
  auto_settled: { icon: "check", tone: "positive" },
  all_paid: { icon: "check", tone: "positive" },
  needs_review: { icon: "question", tone: "informative" },
  permission_off: { icon: "warning", tone: "warning" },
};

/** 푸시로 받은 알림을 다시 찾아보는 곳이에요. 금융 알림 원문이나 계좌번호는 보여주지 않아요. FR-10 */
export default async function NotificationsPage() {
  const days = groupNotificationsByDay(await listNotifications());

  return (
    <Screen>
      <TopNavigation leading={{ type: "back", href: routes.home }} title="알림" />
      {days.length === 0 ? (
        <Result
          icon="bell"
          title="아직 알림이 없어요"
          description="입금을 확인하면 여기에 모아 둘게요"
        />
      ) : (
        <ScreenBody className="pb-screen-bottom pt-nav-to-title">
          {days.map((day) => (
            <ListSection key={day.label} title={day.label}>
              {day.items.map((item) => {
                const view = kindView[item.kind];
                return (
                  <ListRow
                    key={item.id}
                    href={notificationHref(item.target)}
                    showArrow={false}
                    leading={<Avatar icon={view.icon} tone={view.tone} />}
                    title={item.title}
                    detail={`${item.detail}. ${day.label === "오늘" ? formatRelative(item.createdAt) : formatTime(item.createdAt)}`}
                  />
                );
              })}
            </ListSection>
          ))}
        </ScreenBody>
      )}
    </Screen>
  );
}
