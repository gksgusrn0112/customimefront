import "./globals.css"; // Tailwind CSS가 적용된 글로벌 스타일 파일

export const metadata = {
  title: "CustomiMe",
  description: "AI 기반 가상 피팅 소셜 패션 플랫폼",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
