import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "포착팜 | 찍은 동물이 픽셀 친구가 되는 농장",
  description:
    "동물 사진을 픽셀 스프라이트로 바꾸고 내 농장에 입주시켜 꾸미는 포착팜 출시 알림을 받아보세요.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
