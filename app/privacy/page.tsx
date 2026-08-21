import type { Metadata } from "next";
import { PrivacyPolicy } from "../PrivacyPolicy";

export const metadata: Metadata = {
  title: "隐私政策",
  description: "成都艺速光年信息科技有限公司网站隐私政策。",
};

export default function PrivacyPage() {
  return <PrivacyPolicy />;
}
