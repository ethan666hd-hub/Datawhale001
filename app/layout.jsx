import "./globals.css";

export const metadata = {
  title: "Datawhale 每日一试｜用 WorkBuddy 创建 AI 热点日报",
  description:
    "跟着每日一试，用 WorkBuddy 创建一份每天自动更新的中文 AI 热点日报。",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "每日一试",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#ffe17c",
};

export default function RootLayout({ children }) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
