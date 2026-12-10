import "server-only";
import * as db from "@/mocks/db";
import type { GroupSettlement, Member, Settlement, Group } from "./types";

// 지금은 목 데이터를 읽어요. API를 붙일 때 이 파일의 함수 안쪽만 바꾸면 돼요.

function toGroupSettlement(group: Group): GroupSettlement {
  return {
    group,
    members: db.members.filter((member) => member.groupId === group.id),
    settlements: db.settlements.filter(
      (settlement) => settlement.groupId === group.id && settlement.period === group.currentPeriod,
    ),
  };
}

export async function listGroupSettlements(): Promise<GroupSettlement[]> {
  return db.groups.map(toGroupSettlement);
}

export async function getGroupSettlement(groupId: string): Promise<GroupSettlement | null> {
  const group = db.groups.find((item) => item.id === groupId);
  return group ? toGroupSettlement(group) : null;
}

export type MemberSettlement = {
  group: Group;
  member: Member;
  settlement: Settlement | null;
};

export async function getMemberSettlement(
  groupId: string,
  memberId: string,
): Promise<MemberSettlement | null> {
  const detail = await getGroupSettlement(groupId);
  const member = detail?.members.find((item) => item.id === memberId);
  if (!detail || !member) return null;
  return {
    group: detail.group,
    member,
    settlement: detail.settlements.find((item) => item.memberId === memberId) ?? null,
  };
}
