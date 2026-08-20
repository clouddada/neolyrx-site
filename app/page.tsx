import type { Metadata } from "next";
import { CompanySite } from "./CompanySite";

export const metadata: Metadata = {
  title: "NEOLYRX | 艺速光年",
  description:
    "成都艺速光年信息科技有限公司，面向智能终端、人机交互与软件平台开展技术研发。",
  alternates: { canonical: "/" },
  openGraph: {
    title: "NEOLYRX | 艺速光年",
    description:
      "Technology research and development for intelligent terminals, human–machine interaction and software platforms.",
    type: "website",
    images: [{ url: "/og.png", width: 1200, height: 630 }],
  },
};

export default function Home() {
  return <CompanySite />;
}
