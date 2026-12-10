"use client";

import { useState } from "react";
import { AlertDialog } from "@/components/ui/AlertDialog";
import { BottomCTA } from "@/components/ui/BottomCTA";
import { BottomSheet } from "@/components/ui/BottomSheet";
import { Button } from "@/components/ui/Button";
import { TextField } from "@/components/ui/TextField";
import type { Member } from "../types";

export type MemberEditResult = { memberId: string; name: string; shareAmount: number };

/**
 * 그룹원 이름, 금액, 확인한 입금자명을 고쳐요. FR-01, FR-05
 * 입금자명 지우기는 되돌릴 수 없어서 다이얼로그로 한 번 더 물어요. P5
 */
export function MemberEditSheet({
  open,
  member,
  title,
  onClose,
  onSave,
  onRemoveAlias,
}: {
  open: boolean;
  /** 시트가 닫히는 동안에도 내용이 남도록 닫을 때 비우지 않고 그대로 넘겨요. */
  member: Member | null;
  title: string;
  onClose: () => void;
  onSave: (result: MemberEditResult) => void;
  onRemoveAlias: (alias: string) => void;
}) {
  const [name, setName] = useState(member?.name ?? "");
  const [amount, setAmount] = useState(String(member?.shareAmount ?? ""));
  // 다이얼로그가 닫히는 동안 제목이 비지 않게 지울 입금자명은 닫아도 남겨 둬요.
  const [aliasDialog, setAliasDialog] = useState({ open: false, alias: "" });
  const closeAliasDialog = () => setAliasDialog((state) => ({ ...state, open: false }));

  const shareAmount = Number(amount.replace(/[^0-9]/g, ""));
  const valid = name.trim().length > 0 && shareAmount > 0;

  return (
    <>
      <BottomSheet
        open={open && member !== null}
        onClose={onClose}
        title={title}
        footer={
          <BottomCTA
            surface="floating"
            primary={
              <Button
                size="cta"
                disabled={!valid}
                onClick={() =>
                  member && onSave({ memberId: member.id, name: name.trim(), shareAmount })
                }
              >
                저장하기
              </Button>
            }
          />
        }
      >
        <div className="flex flex-col gap-component pb-2">
          <TextField
            id="member-name"
            label="이름"
            value={name}
            onChange={setName}
            autoComplete="off"
          />
          <TextField
            id="member-amount"
            label="매달 낼 금액"
            value={amount ? Number(amount.replace(/[^0-9]/g, "")).toLocaleString("ko-KR") : ""}
            onChange={setAmount}
            inputMode="numeric"
            unit="원"
            error={amount && shareAmount === 0 ? "1원 이상 입력해 주세요" : undefined}
          />
          <section className="mt-2">
            <h3 className="text-body-small font-semibold">확인한 입금자명</h3>
            {member && member.depositorAliases.length > 0 ? (
              <ul className="mt-1">
                {member.depositorAliases.map((alias) => (
                  <li key={alias} className="flex min-h-12 items-center justify-between">
                    <span className="text-body">{alias}</span>
                    <Button
                      variant="ghost"
                      size="small"
                      onClick={() => setAliasDialog({ open: true, alias })}
                    >
                      지우기
                    </Button>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-1.5 text-row-detail text-fg-subtle">
                첫 입금을 확인하면 그때 입금자명이 등록돼요
              </p>
            )}
          </section>
        </div>
      </BottomSheet>

      <AlertDialog
        open={aliasDialog.open}
        onClose={closeAliasDialog}
        onConfirm={() => {
          onRemoveAlias(aliasDialog.alias);
          closeAliasDialog();
        }}
        title={`'${aliasDialog.alias}' 입금자명을 지울까요?`}
        description="다음 입금부터 자동으로 확인하지 않고 다시 물어봐요."
        confirmLabel="지우기"
        destructive
      />
    </>
  );
}
