import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "隐私政策 / Privacy Policy", description: "NEOLYRX privacy policy." };

export default function PrivacyPage() {
  return (
    <main className="policy-page">
      <header className="policy-header"><Link href="/" className="policy-brand">NEOLYRX</Link><Link href="/">返回首页 / Home</Link></header>
      <article className="policy-content">
        <p className="eyebrow">PRIVACY</p><h1>隐私政策<br /><span>Privacy Policy</span></h1>
        <p className="policy-date">最后更新：2026 年 8 月 19 日 / Last updated: August 19, 2026</p>
        <section><h2>适用范围 / Scope</h2><p>本政策适用于成都艺速光年信息科技有限公司运营的网站。网站当前用于介绍公司基本信息、研发方向与联系方式，不提供账号注册、在线交易或面向公众的产品服务。</p><p>This policy applies to the website operated by Chengdu Yisu Guangnian Information Technology Co., Ltd. The website currently provides company information, research directions and contact details. It does not offer account registration, online transactions or public product services.</p></section>
        <section><h2>信息收集与使用 / Information collection and use</h2><p>访问网站时，基础网络日志可能由托管服务提供方自动生成，用于保障网站安全和稳定运行。除非主动通过电话或电子邮件联系，否则本站不会主动收集能够直接识别个人身份的信息。</p><p>Basic network logs may be generated automatically by the hosting provider to maintain website security and availability. We do not actively collect personally identifiable information unless it is voluntarily provided when contacting us by phone or email.</p></section>
        <section><h2>联系方式 / Contact</h2><p>如对本政策有任何疑问，可联系：<a href="mailto:postmaster@abubot.cn">postmaster@abubot.cn</a></p><p>For questions about this policy, contact <a href="mailto:postmaster@abubot.cn">postmaster@abubot.cn</a>.</p></section>
      </article>
    </main>
  );
}
