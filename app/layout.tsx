import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["500", "700"],
});

const description =
  "진동·열화상·UV 센서와 EG-Icon 엣지 게이트웨이, 웹 대시보드를 하나로 묶은 WDAQ-X 플랫폼을 만듭니다. 현장에 맞지 않는 부분은 직접 개발하고, AI 개발 교육도 운영합니다.";

export const metadata: Metadata = {
  title: {
    default: "신호테크놀로지 | 산업용 센서·엣지 AI 플랫폼 WDAQ",
    template: "%s | 신호테크놀로지",
  },
  description,
  openGraph: {
    siteName: "신호테크놀로지",
    type: "website",
    locale: "ko_KR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ko"
      className={spaceGrotesk.variable}
      data-scroll-behavior="smooth"
    >
      <body className="flex min-h-dvh flex-col">
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
          precedence="default"
        />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
