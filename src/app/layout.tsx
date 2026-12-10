import type { Metadata, Viewport } from "next";
import { PressFeedback } from "@/components/ui/PressFeedback";
import { ToastProvider } from "@/components/ui/Toast";
import "./globals.css";

export const metadata: Metadata = {
  title: "엔빵",
  description: "금융 알림으로 구독료 정산을 돕는 엔빵",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#191c20" },
  ],
};

// 정산 상태와 "3분 전" 같은 시각은 요청할 때마다 새로 읽어야 해서 미리 만들어 두지 않아요.
export const dynamic = "force-dynamic";

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko">
      <body>
        <ToastProvider>{children}</ToastProvider>
        <PressFeedback />
      </body>
    </html>
  );
}
