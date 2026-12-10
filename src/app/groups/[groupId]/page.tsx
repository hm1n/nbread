import { notFound } from "next/navigation";
import { Screen } from "@/components/ui/Screen";
import { NavIconLink, TopNavigation } from "@/components/ui/TopNavigation";
import { AutomationBanner } from "@/features/automation/components/AutomationBanner";
import { AutomationStatusLine } from "@/features/automation/components/AutomationStatusLine";
import { getAutomationStatus } from "@/features/automation/queries";
import { GroupSettlementView } from "@/features/groups/components/GroupSettlementView";
import { getGroupSettlement } from "@/features/groups/queries";
import { routes } from "@/lib/routes";

export default async function GroupPage({ params }: { params: Promise<{ groupId: string }> }) {
  const { groupId } = await params;
  const [data, automation] = await Promise.all([
    getGroupSettlement(groupId),
    getAutomationStatus(),
  ]);
  if (!data) notFound();

  return (
    <Screen>
      <TopNavigation
        leading={{ type: "back", href: routes.home }}
        trailing={<NavIconLink href={routes.groupMembers(groupId)} icon="people" label="그룹원" />}
      />
      <AutomationBanner status={automation} />
      <GroupSettlementView data={data} statusLine={<AutomationStatusLine status={automation} />} />
    </Screen>
  );
}
