import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://abubot.cn"),
  title: { default: "NEOLYRX | 艺速光年", template: "%s | NEOLYRX" },
  description: "成都艺速光年信息科技有限公司，面向智能终端、实时交互与软件系统开展技术研发与内部验证。",
  // 标签图标使用为小尺寸场景重新取景过的正方形 PNG，避免部分浏览器忽略 SVG 内的外部图片引用。
  icons: {
    icon: [
      {
        url: "/favicon.png?v=20260820-3",
        type: "image/png",
        sizes: "1280x1280",
      },
    ],
    shortcut: "/favicon.png?v=20260820-3",
    apple: "/favicon.png?v=20260820-3",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="zh-CN"><body>{children}</body></html>;
}
