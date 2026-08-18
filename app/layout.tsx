import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "净界 · 附近车主自助洗车意愿调查",
  description: "用一分钟告诉我们，你期待怎样的附近自助洗车体验。",
  icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
