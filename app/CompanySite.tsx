"use client";

/* Architecture diagrams intentionally use native img elements so their full-width source can remain horizontally scrollable on small screens. */
/* eslint-disable @next/next/no-img-element */

import { useState } from "react";

type Language = "zh" | "en";

const copy = {
  zh: {
    switchLabel: "EN",
    nav: ["关于我们", "技术能力", "研发方向", "联系我们"],
    eyebrow: "NEOLYRX · 艺速光年",
    heroTitle: "把复杂能力，\n做成自然连接",
    heroBody:
      "面向智能终端、人机交互与软件平台的技术研发，持续验证真实场景中的连接、感知与协同。",
    heroLink: "查看研发方向",
    statusTitle: "研发与内部测试中",
    statusBody:
      "相关项目正在进行技术验证与内部测试，当前不面向公众提供产品或服务。",
    aboutKicker: "ABOUT US",
    aboutTitle: "让技术靠近真实使用场景",
    aboutBody:
      "成都艺速光年信息科技有限公司是一家面向智能化场景开展技术研发的科技企业。团队围绕设备连接、实时通信、智能交互与软件平台持续探索，并重视稳定性、隐私与长期可维护性。",
    capabilityKicker: "CAPABILITIES",
    capabilityTitle: "从端侧连接，到智能协同",
    capabilities: [
      ["01", "端侧连接", "让设备、应用与云端在可靠的链路上协同工作。"],
      ["02", "实时通信", "关注低时延的音视频、消息与控制通道。"],
      ["03", "智能交互", "把感知、理解与反馈组织成自然的交互体验。"],
      ["04", "软件平台", "沉淀可复用、可维护、可持续演进的工程能力。"],
    ],
    architectureKicker: "SYSTEM VIEW",
    architectureTitle: "连接各层能力",
    architectureBody:
      "以下架构图用于说明现阶段的技术组织方式。具体产品形态仍在内部研发与验证中。",
    architectureCaptions: [
      ["SDK / API 接入与端侧能力", "从设备接入、鉴权到通信协议的统一链路。"],
      ["智能控制与智能体能力", "围绕模型、交互和控制能力进行组合验证。"],
    ],
    directionKicker: "R&D DIRECTIONS",
    directionTitle: "正在探索的方向",
    directions: [
      ["智能终端", "面向真实使用场景，探索终端设备的连接与协同体验。"],
      ["实时通信", "研究稳定、低时延的音视频与消息通信能力。"],
      ["智能交互", "让人与设备之间的交互更自然、更易理解。"],
      ["工程基础", "持续关注安全、隐私、可观测性与长期维护。"],
    ],
    contactKicker: "CONTACT",
    contactTitle: "保持联系",
    company: "成都艺速光年信息科技有限公司",
    companyEn: "Chengdu Yisu Guangnian Information Technology Co., Ltd.",
    addressLabel: "办公地址",
    address: "中国（四川）自由贸易试验区成都高新区锦蜀街37号4栋2层203号",
    phoneLabel: "联系电话",
    emailLabel: "企业邮箱",
    footerTagline: "智能终端 · 实时交互 · 软件研发",
    footerStatus: "研发与内部测试中",
    footerNavLabel: "页脚导航",
    footerContactLabel: "企业邮箱",
    privacy: "隐私政策",
    footer: "© 2026 成都艺速光年信息科技有限公司",
  },
  en: {
    switchLabel: "中文",
    nav: ["About", "Capabilities", "R&D", "Contact"],
    eyebrow: "NEOLYRX · YISU GUANGNIAN",
    heroTitle: "Turning complex capability\ninto natural connection",
    heroBody:
      "We research technology for intelligent terminals, human–machine interaction and software platforms, validating connection, perception and collaboration in real-world scenarios.",
    heroLink: "Explore our work",
    statusTitle: "R&D and internal testing",
    statusBody:
      "Relevant projects are in technical validation and internal testing. No products or services are publicly offered at this stage.",
    aboutKicker: "ABOUT US",
    aboutTitle: "Technology, grounded in real use",
    aboutBody:
      "Chengdu Yisu Guangnian Information Technology Co., Ltd. is a technology company conducting research for intelligent scenarios. Our work spans connected devices, real-time communication, intelligent interaction and software platforms, with a focus on stability, privacy and maintainability.",
    capabilityKicker: "CAPABILITIES",
    capabilityTitle: "From edge connection to intelligent collaboration",
    capabilities: [
      ["01", "Edge connection", "Reliable links connecting devices, applications and cloud services."],
      ["02", "Real-time communication", "Low-latency audio, video, messaging and control channels."],
      ["03", "Intelligent interaction", "Natural experiences built from perception, understanding and feedback."],
      ["04", "Software platforms", "Reusable, maintainable engineering foundations for continuous evolution."],
    ],
    architectureKicker: "SYSTEM VIEW",
    architectureTitle: "Connecting the layers",
    architectureBody:
      "These diagrams describe the current way our capabilities are organized. Product forms remain under internal research and validation.",
    architectureCaptions: [
      ["SDK / API access and edge capabilities", "A unified path from device access and authorization to transport protocols."],
      ["Intelligent control and agent capabilities", "A composition of models, interaction and control capabilities under evaluation."],
    ],
    directionKicker: "R&D DIRECTIONS",
    directionTitle: "Areas of exploration",
    directions: [
      ["Intelligent terminals", "Exploring connected and collaborative experiences built for real-world use."],
      ["Real-time communication", "Researching stable, low-latency audio, video and messaging capabilities."],
      ["Intelligent interaction", "Making interactions between people and devices more natural and easier to understand."],
      ["Engineering foundations", "Continuously improving security, privacy, observability and maintainability."],
    ],
    contactKicker: "CONTACT",
    contactTitle: "Stay in touch",
    company: "Chengdu Yisu Guangnian Information Technology Co., Ltd.",
    companyEn: "成都艺速光年信息科技有限公司",
    addressLabel: "Address",
    address: "Room 203, 2F, Building 4, No. 37 Jinshu Street, Chengdu High-tech Zone, China (Sichuan) Pilot Free Trade Zone",
    phoneLabel: "Phone",
    emailLabel: "Email",
    footerTagline: "Intelligent terminals · real-time interaction · software research",
    footerStatus: "R&D and internal testing",
    footerNavLabel: "Footer navigation",
    footerContactLabel: "Company email",
    privacy: "Privacy policy",
    footer: "© 2026 Chengdu Yisu Guangnian Information Technology Co., Ltd.",
  },
} as const;

function BrandMark({ compact = false }: { compact?: boolean }) {
  return (
    <span className={compact ? "brand-mark brand-mark-compact" : "brand-mark"}>
      <img src="/neolyrx-mark.png" alt="" aria-hidden="true" />
    </span>
  );
}

export function CompanySite() {
  const [language, setLanguage] = useState<Language>("zh");
  const t = copy[language];
  const navTargets = ["about", "capabilities", "directions", "contact"];

  return (
    <main className="site-shell" id="top">
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="NEOLYRX home">
          <BrandMark compact />
          <span><strong>NEOLYRX</strong><small>艺速光年</small></span>
        </a>
        <nav aria-label={language === "zh" ? "主导航" : "Primary navigation"}>
          {t.nav.map((item, index) => <a href={`#${navTargets[index]}`} key={item}>{item}</a>)}
        </nav>
        <button
          type="button"
          className="language-switch"
          onClick={() => setLanguage(language === "zh" ? "en" : "zh")}
          aria-label={language === "zh" ? "Switch to English" : "切换为中文"}
          aria-pressed={language === "en"}
        >
          {t.switchLabel}
        </button>
      </header>

      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow">{t.eyebrow}</p>
          <h1 id="hero-title">{t.heroTitle.split("\n").map((line) => <span key={line}>{line}</span>)}</h1>
          <p className="hero-body">{t.heroBody}</p>
          <a className="text-link" href="#directions">{t.heroLink}<span aria-hidden="true">↘</span></a>
        </div>
        <div className="hero-art" aria-label="NEOLYRX logo">
          <div className="hero-word-text" aria-hidden="true">NEOLYRX</div>
          <div className="orb orb-one" /><div className="orb orb-two" />
          <div className="mark-stage"><BrandMark /></div>
          <span className="signal signal-one" /><span className="signal signal-two" /><span className="signal signal-three" />
        </div>
      </section>

      <div className="marquee-band" aria-hidden="true"><span>NEOLYRX&nbsp; / &nbsp;NEOLYRX&nbsp; / &nbsp;NEOLYRX&nbsp; / &nbsp;NEOLYRX&nbsp; / &nbsp;NEOLYRX</span></div>

      <section className="status-banner" aria-label={t.statusTitle}>
        <span className="status-dot" />
        <div><strong>{t.statusTitle}</strong><p>{t.statusBody}</p></div>
        <span className="status-code">INTERNAL / 01</span>
      </section>

      <section className="content-section about-section" id="about">
        <div className="section-heading"><p className="eyebrow">{t.aboutKicker}</p><h2>{t.aboutTitle}</h2></div>
        <p className="lead-copy">{t.aboutBody}</p>
      </section>

      <section className="content-section capability-section" id="capabilities">
        <div className="section-heading wide-heading"><div><p className="eyebrow">{t.capabilityKicker}</p><h2>{t.capabilityTitle}</h2></div><span className="section-count">04 / 04</span></div>
        <div className="capability-grid">
          {t.capabilities.map(([index, title, body]) => <article className="capability-card" key={index}><span className="capability-index">{index}</span><h3>{title}</h3><p>{body}</p><span className="capability-arrow" aria-hidden="true">↗</span></article>)}
        </div>
      </section>

      <section className="architecture-section" aria-labelledby="architecture-title">
        <div className="architecture-heading"><div><p className="eyebrow">{t.architectureKicker}</p><h2 id="architecture-title">{t.architectureTitle}</h2></div><p>{t.architectureBody}</p></div>
        <div className="architecture-gallery">
          <figure><div className="architecture-frame"><img src="/architecture-sdk.png" alt={t.architectureCaptions[0][0]} loading="lazy" /></div><figcaption><strong>{t.architectureCaptions[0][0]}</strong><span>{t.architectureCaptions[0][1]}</span></figcaption></figure>
          <figure><div className="architecture-frame"><img src="/architecture-control.png" alt={t.architectureCaptions[1][0]} loading="lazy" /></div><figcaption><strong>{t.architectureCaptions[1][0]}</strong><span>{t.architectureCaptions[1][1]}</span></figcaption></figure>
        </div>
      </section>

      <section className="content-section" id="directions">
        <div className="section-heading wide-heading"><div><p className="eyebrow">{t.directionKicker}</p><h2>{t.directionTitle}</h2></div><span className="section-count">2026 →</span></div>
        <div className="direction-grid">
          {t.directions.map(([title, body], index) => <article className="direction-card" key={title}><span className="direction-index">0{index + 1}</span><h3>{title}</h3><p>{body}</p></article>)}
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="contact-copy"><p className="eyebrow">{t.contactKicker}</p><h2>{t.contactTitle}</h2><p className="company-name">{t.company}</p><p className="company-name-en">{t.companyEn}</p></div>
        <dl className="contact-list">
          <div><dt>{t.addressLabel}</dt><dd>{t.address}</dd></div>
          <div><dt>{t.phoneLabel}</dt><dd><a href="tel:+8613121191308">131 2119 1308</a></dd></div>
          <div><dt>{t.emailLabel}</dt><dd><a href="mailto:contact@abubot.cn">contact@abubot.cn</a></dd></div>
        </dl>
      </section>

      <footer className="site-footer">
        <div className="footer-upper">
          <div className="footer-brand-block">
            <a className="wordmark footer-mark" href="#top" aria-label="NEOLYRX home">
              <BrandMark compact />
              <span className="footer-brand-copy"><strong>NEOLYRX</strong><small>{t.footerTagline}</small></span>
            </a>
            <p className="footer-status"><span className="status-dot" />{t.footerStatus}</p>
          </div>
          <nav className="footer-nav" aria-label={t.footerNavLabel}>
            {t.nav.map((item, index) => <a href={`#${navTargets[index]}`} key={item}>{item}</a>)}
          </nav>
          <div className="footer-contact">
            <span>{t.footerContactLabel}</span>
            <a href="mailto:contact@abubot.cn">contact@abubot.cn</a>
          </div>
        </div>
        <div className="footer-lower"><span>{t.footer}</span><a href="/privacy">{t.privacy}</a></div>
      </footer>
    </main>
  );
}
