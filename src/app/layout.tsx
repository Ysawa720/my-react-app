import type { Metadata } from "next";
import "./globals.css";

import { SiteHeader } from "@/components/site/site-header";

export const metadata: Metadata = {
  title: "LogScript",
  description:
    "日々の出来事を記録し、蓄積データからAIが挨拶文や雑談ネタを生成する日記アプリ。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body>
        <SiteHeader />
        <main className="mx-auto w-full max-w-6xl px-4 py-10">
          {children}
        </main>
      </body>
    </html>
  );
}

