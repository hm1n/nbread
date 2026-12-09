"use client";

import { useState } from "react";
import { Avatar } from "@/components/ui/Avatar";
import { SwitchRow } from "@/components/ui/Controls";
import { KeyValueList } from "@/components/ui/KeyValueList";
import { ListRow } from "@/components/ui/ListRow";
import { ListSection } from "@/components/ui/ListSection";
import { Top } from "@/components/ui/Top";
import { useToast } from "@/components/ui/Toast";
import { formatRelative } from "@/lib/format";
import { routes } from "@/lib/routes";
import { retryPendingUploads, setAutomationEnabled } from "../mutations";
import type { AutomationStatus } from "../types";
import { AutomationBanner } from "./AutomationBanner";

/**
 * 자동화 상태예요. 문제가 있을 때만 위에 배너가 떠요. P9
 * 끄기는 되돌릴 수 있어서 확인 없이 스위치로 바로 해요.
 */
export function AutomationStatusView({ initialStatus }: { initialStatus: AutomationStatus }) {
  const [status, setStatus] = useState(initialStatus);
  const showToast = useToast();
  const isIos = status.platform === "ios";

  const retry = async () => {
    const count = status.pendingUploadCount;
    setStatus((value) => ({ ...value, pendingUploadCount: 0 }));
    await retryPendingUploads();
    showToast({ message: `알림 ${count}건을 다시 보냈어요` });
  };

  const toggle = async (enabled: boolean) => {
    setStatus((value) => ({ ...value, enabled }));
    await setAutomationEnabled({ enabled });
    showToast({
      message: enabled ? "입금 자동 확인을 켰어요" : "입금 자동 확인을 껐어요",
      actionLabel: "실행 취소",
      onAction: () => setStatus((value) => ({ ...value, enabled: !enabled })),
    });
  };

  return (
    <>
      <AutomationBanner
        status={status}
        retryAction={
          <button type="button" onClick={retry}>
            다시 보내기
          </button>
        }
      />
      <main className="flex flex-1 flex-col px-gutter pb-screen-bottom">
        <Top title="자동화 상태" />
        <KeyValueList
          items={[
            {
              label: "마지막 확인",
              value: (
                <span suppressHydrationWarning>
                  {status.lastCollectedAt ? formatRelative(status.lastCollectedAt) : "아직 없어요"}
                </span>
              ),
            },
            isIos
              ? { label: "단축어 연결", value: "연결돼 있어요" }
              : {
                  label: "알림 읽기 권한",
                  value: status.permission === "granted" ? "켜져 있어요" : "꺼져 있어요",
                  tone: status.permission === "granted" ? "default" : "warning",
                },
            {
              label: "보내지 못한 알림",
              value: `${status.pendingUploadCount}건`,
              tone: status.pendingUploadCount > 0 ? "warning" : "default",
            },
          ]}
        />

        <ListSection title="읽는 금융 앱" count={status.apps.length} className="mt-section">
          {status.apps.map((app) => (
            <ListRow
              key={app.id}
              leading={<Avatar name={app.name} shape="square" />}
              title={app.name}
              href={routes.automationSetup("apps")}
            />
          ))}
        </ListSection>

        <div className="mt-6">
          <SwitchRow
            label="입금 자동 확인"
            detail={status.enabled ? undefined : "꺼져 있어도 정산은 직접 할 수 있어요"}
            checked={status.enabled}
            onChange={toggle}
          />
          <ListRow
            title={isIos ? "단축어 다시 설정하기" : "설정 다시 하기"}
            href={isIos ? routes.automationSetupIos : routes.automationSetup()}
          />
        </div>
      </main>
    </>
  );
}
