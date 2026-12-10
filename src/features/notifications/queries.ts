import "server-only";
import * as db from "@/mocks/db";
import type { AppNotification } from "./types";

// 지금은 목 데이터를 읽어요. API를 붙일 때 이 파일의 함수 안쪽만 바꾸면 돼요.

export async function listNotifications(): Promise<AppNotification[]> {
  return [...db.notifications()].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}
