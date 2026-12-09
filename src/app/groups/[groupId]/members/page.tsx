import { notFound } from "next/navigation";
import { Screen } from "@/components/ui/Screen";
import { Top } from "@/components/ui/Top";
import { TopNavigation } from "@/components/ui/TopNavigation";
import { MemberList } from "@/features/groups/components/MemberList";
import { getGroupSettlement } from "@/features/groups/queries";
import { routes } from "@/lib/routes";

export default async function GroupMembersPage({
  params,
}: {
  params: Promise<{ groupId: string }>;
}) {
  const { groupId } = await params;
  const data = await getGroupSettlement(groupId);
  if (!data) notFound();

  return (
    <Screen>
      <TopNavigation leading={{ type: "back", href: routes.group(groupId) }} />
      <MemberList groupId={groupId} initialMembers={data.members}>
        <Top
          title={`${data.group.name} 그룹원 ${data.members.length}명`}
          description="가입하지 않은 사람도 이름과 금액만으로 추가할 수 있어요"
        />
      </MemberList>
    </Screen>
  );
}
