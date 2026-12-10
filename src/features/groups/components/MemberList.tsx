"use client";

import { useState, type ReactNode } from "react";
import { Avatar } from "@/components/ui/Avatar";
import { ScreenBody } from "@/components/ui/Screen";
import { BottomCTA } from "@/components/ui/BottomCTA";
import { Button } from "@/components/ui/Button";
import { ListRow } from "@/components/ui/ListRow";
import { useToast } from "@/components/ui/Toast";
import { formatWon } from "@/lib/format";
import { addMember, removeDepositorAlias, updateMember } from "../mutations";
import type { Member } from "../types";
import { MemberEditSheet, type MemberEditResult } from "./MemberEditSheet";

function aliasText(member: Member): string {
  if (member.role === "leader") return "그룹장";
  if (member.depositorAliases.length === 0) return "아직 확인한 입금자명이 없어요";
  return `입금자명 ${member.depositorAliases.join(", ")}`;
}

const NEW_MEMBER_ID = "new";

/**
 * 그룹원마다 확인한 입금자명을 보여줘요. 화면에서는 별칭 대신 "입금자명"이라고 써요. W1
 * 가입하지 않은 사람도 이름과 금액만으로 추가해요. FR-01
 */
export function MemberList({
  groupId,
  initialMembers,
  children,
}: {
  groupId: string;
  initialMembers: Member[];
  /** 목록 위 제목 영역이에요. 하단 버튼과 여백을 맞추려고 본문을 여기서 함께 그려요. */
  children: ReactNode;
}) {
  const [members, setMembers] = useState(initialMembers);
  // 시트가 닫히는 동안에도 내용이 남도록 닫을 때 id는 지우지 않아요. session은 열 때마다 바뀌어요.
  const [editor, setEditor] = useState({ open: false, id: null as string | null, session: 0 });
  const editingId = editor.id;
  const openEditor = (id: string) =>
    setEditor((state) => ({ open: true, id, session: state.session + 1 }));
  const closeEditor = () => setEditor((state) => ({ ...state, open: false }));
  const showToast = useToast();

  const draft: Member = {
    id: NEW_MEMBER_ID,
    groupId,
    name: "",
    role: "member",
    shareAmount: members.find((member) => member.role === "member")?.shareAmount ?? 0,
    depositorAliases: [],
  };
  const editing =
    editingId === NEW_MEMBER_ID
      ? draft
      : (members.find((member) => member.id === editingId) ?? null);

  const save = async (result: MemberEditResult) => {
    closeEditor();
    if (result.memberId === NEW_MEMBER_ID) {
      setMembers((items) => [
        ...items,
        { ...draft, id: `local-${Date.now()}`, name: result.name, shareAmount: result.shareAmount },
      ]);
      await addMember({ groupId, name: result.name, shareAmount: result.shareAmount });
      showToast({ message: `${result.name}님을 추가했어요` });
      return;
    }
    setMembers((items) =>
      items.map((item) =>
        item.id === result.memberId
          ? { ...item, name: result.name, shareAmount: result.shareAmount }
          : item,
      ),
    );
    await updateMember(result);
    showToast({ message: `${result.name}님 정보를 바꿨어요` });
  };

  const removeAlias = async (alias: string) => {
    if (!editing) return;
    setMembers((items) =>
      items.map((item) =>
        item.id === editing.id
          ? { ...item, depositorAliases: item.depositorAliases.filter((value) => value !== alias) }
          : item,
      ),
    );
    await removeDepositorAlias({ memberId: editing.id, alias });
    showToast({ message: `'${alias}' 입금자명을 지웠어요` });
  };

  return (
    <>
      <ScreenBody>
        {children}
        {members.map((member) => (
          <ListRow
            key={member.id}
            leading={<Avatar name={member.name} />}
            title={member.name}
            detail={aliasText(member)}
            trailing={
              <span className="text-row-title tabular-nums">{formatWon(member.shareAmount)}</span>
            }
            onClick={() => openEditor(member.id)}
            showArrow
          />
        ))}
      </ScreenBody>
      <BottomCTA
        primary={
          <Button size="cta" onClick={() => openEditor(NEW_MEMBER_ID)}>
            그룹원 추가하기
          </Button>
        }
      />
      <MemberEditSheet
        key={editor.session}
        open={editor.open}
        member={editing}
        title={editingId === NEW_MEMBER_ID ? "그룹원 추가" : "그룹원 정보"}
        onClose={closeEditor}
        onSave={save}
        onRemoveAlias={removeAlias}
      />
    </>
  );
}
