"use client";

import { useState } from "react";
import Link from "next/link";
import { BottomCTA } from "@/components/ui/BottomCTA";
import { Button } from "@/components/ui/Button";
import { Callout } from "@/components/ui/Feedback";
import { useToast } from "@/components/ui/Toast";
import { formatRelative } from "@/lib/format";
import { routes } from "@/lib/routes";

/**
 * 납부 요청 메시지를 보내기 전에 확인하는 화면이에요. P10
 * 채워진 초안으로 열고, 확인하지 않은 입금이 있으면 먼저 알려서 이미 낸 사람에게 요청하는 실수를 막아요.
 * 카카오톡 공유는 아직 연결하지 않았어요.
 */
export function PaymentRequestComposer({
  memberName,
  initialMessage,
  pendingReviewCount,
  lastCollectedAt,
}: {
  memberName: string;
  initialMessage: string;
  pendingReviewCount: number;
  lastCollectedAt: string | null;
}) {
  const [message, setMessage] = useState(initialMessage);
  const [editing, setEditing] = useState(false);
  const showToast = useToast();

  return (
    <>
      <main className="flex flex-1 flex-col px-gutter">
        <h2 className="pb-title-bottom pt-nav-to-title text-screen-title">
          {memberName}님에게 보낼 메시지예요
        </h2>

        {pendingReviewCount > 0 && (
          <Callout action={<Link href={routes.review}>먼저 확인하기</Link>}>
            확인하지 않은 입금이 {pendingReviewCount}건 있어요. {memberName}님 입금일 수 있어요.
          </Callout>
        )}

        <div className="mt-6">
          {editing ? (
            <label className="block">
              <span className="sr-only">보낼 메시지</span>
              <textarea
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                rows={6}
                autoFocus
                className="w-full resize-none rounded-[4px_18px_18px_18px] bg-bg-neutral-weak px-[18px] py-4 text-body-small outline-none focus-visible:outline-2 focus-visible:outline-stroke-focus-ring"
              />
            </label>
          ) : (
            <p className="whitespace-pre-line rounded-[4px_18px_18px_18px] bg-bg-neutral-weak px-[18px] py-4 text-body-small tabular-nums">
              {message}
            </p>
          )}
          <div className="mt-1.5 flex justify-end">
            <Button variant="ghost" size="medium" onClick={() => setEditing((value) => !value)}>
              {editing ? "고치기 끝내기" : "문구 고치기"}
            </Button>
          </div>
        </div>

        {lastCollectedAt && (
          <p
            className="mt-3 flex items-center gap-2 text-row-detail text-fg-subtle"
            suppressHydrationWarning
          >
            <span aria-hidden="true" className="size-[7px] rounded-full bg-fg-positive" />
            {formatRelative(lastCollectedAt)}에 마지막으로 확인했어요
          </p>
        )}
      </main>

      <BottomCTA
        secondary={
          <Button
            size="cta"
            variant="weak"
            onClick={() =>
              navigator.clipboard
                .writeText(message)
                .then(() => showToast({ message: "메시지를 복사했어요" }))
                .catch(() =>
                  showToast({ message: "복사하지 못했어요. 문구 고치기에서 직접 복사해 주세요" }),
                )
            }
          >
            복사
          </Button>
        }
        primary={
          <Button
            size="cta"
            onClick={() => showToast({ message: "카카오톡 공유는 아직 연결 전이에요" })}
          >
            카카오톡으로 보내기
          </Button>
        }
      />
    </>
  );
}
