"use client";

import { useState, type ReactNode } from "react";
import { Avatar } from "@/components/ui/Avatar";
import { ScreenBody } from "@/components/ui/Screen";
import { BottomCTA } from "@/components/ui/BottomCTA";
import { Button, ButtonLink } from "@/components/ui/Button";
import { CheckboxRow } from "@/components/ui/Controls";
import { routes } from "@/lib/routes";
import type { FinancialApp } from "../types";

// 하단 버튼이 입력 상태를 따라가서 본문과 버튼을 함께 그려요. 제목 같은 고정 내용은 children으로 받아요.

/** 지원 금융 앱 고르기예요. 쓰고 있는 앱을 미리 골라 둬요. */
export function AppSelectionForm({
  apps,
  initialSelectedIds,
  children,
}: {
  apps: FinancialApp[];
  initialSelectedIds: string[];
  children: ReactNode;
}) {
  const [selected, setSelected] = useState(new Set(initialSelectedIds));

  return (
    <>
      <ScreenBody>
        {children}
        <fieldset className="flex flex-col">
          <legend className="sr-only">읽을 금융 앱</legend>
          {apps.map((app) => (
            <CheckboxRow
              key={app.id}
              name="apps"
              value={app.id}
              label={
                <span className="flex items-center gap-3.5">
                  <Avatar name={app.name} shape="square" />
                  <span className="text-row-title">{app.name}</span>
                </span>
              }
              checked={selected.has(app.id)}
              onChange={(checked) =>
                setSelected((value) => {
                  const next = new Set(value);
                  if (checked) next.add(app.id);
                  else next.delete(app.id);
                  return next;
                })
              }
            />
          ))}
        </fieldset>
        <p className="mt-4 text-row-detail text-fg-subtle">
          목록에 없는 앱은 아직 확인 중이에요. 확인되면 추가돼요
        </p>
      </ScreenBody>
      <BottomCTA
        primary={
          selected.size > 0 ? (
            <ButtonLink size="cta" href={routes.automationSetup("consent")}>
              {selected.size}개 앱 알림 읽기
            </ButtonLink>
          ) : (
            <Button size="cta" disabled>
              앱을 골라 주세요
            </Button>
          )
        }
      />
    </>
  );
}

/** 수집 동의예요. 필수와 선택을 항목마다 표시해요. P6 */
export function ConsentForm({ children }: { children: ReactNode }) {
  const [agreed, setAgreed] = useState(false);

  return (
    <>
      <ScreenBody>
        {children}
        <div className="mt-6">
          <CheckboxRow label="[필수] 금융 알림 수집과 이용" checked={agreed} onChange={setAgreed} />
          <p className="pt-1 text-row-detail text-fg-subtle">
            언제든 자동화 상태에서 끄고 지울 수 있어요
          </p>
        </div>
      </ScreenBody>
      <BottomCTA
        secondary={
          <ButtonLink size="cta" variant="weak" href={routes.home}>
            다음에
          </ButtonLink>
        }
        primary={
          agreed ? (
            <ButtonLink size="cta" href={routes.automationSetup("permission")}>
              동의하기
            </ButtonLink>
          ) : (
            <Button size="cta" disabled>
              동의하기
            </Button>
          )
        }
      />
    </>
  );
}
