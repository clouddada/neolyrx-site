import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://abubot.cn"),
  title: { default: "NEOLYRX | 艺速光年", template: "%s | NEOLYRX" },
  description: "成都艺速光年信息科技有限公司，面向智能终端、人机交互与软件平台开展技术研发。",
  icons: { icon: "/neolyrx-mark.png" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="zh-CN"><body>{children}</body></html>;
}
