import type { Metadata } from "next";
import { CompanySite } from "./CompanySite";

export const metadata: Metadata = {
  title: "艺速光年",
  description:
    "成都艺速光年信息科技有限公司，面向智能终端、实时交互与软件系统开展技术研发与内部验证。",
  alternates: { canonical: "/" },
  openGraph: {
    title: "NEOLYRX | 艺速光年",
    description:
      "Technology research and internal validation for intelligent terminals, real-time interaction and software systems.",
    type: "website",
    images: [{ url: "/og.png", width: 1200, height: 630 }],
  },
};

export default function Home() {
  return <CompanySite />;
}
