import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ガラケー探索ゲーム",
  description: "ノスタルジックなガラケーサイト風の探索ゲーム",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body className="font-serif bg-galakei-bg text-galakei-text">
        {children}
      </body>
    </html>
  );
}
