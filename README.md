# NEOLYRX 官网

成都艺速光年信息科技有限公司的企业官网。网站用于展示公司基本信息、技术研发方向与公开联系方式；当前项目处于技术研发与内部验证阶段，不提供产品下载、注册、交易或其他面向公众的产品服务。

## 本地运行

要求：Node.js 22.13 或更高版本。

```bash
npm install
npm run dev
```

浏览器打开终端显示的本地地址（通常为 `http://localhost:3000`）。

## 发布前检查

```bash
npm test
npm run lint
npm run build
```

其中 `npm test` 会重新构建并检查首页与隐私页的关键文案、无障碍入口和图片尺寸信息。

## 自行部署到阿里云服务器

本项目不依赖 ChatGPT Sites 或其他托管服务，可作为 Node 服务部署在自有 ECS 上。建议使用普通非 root 用户运行，并由 Nginx 对外提供 HTTPS：

```bash
# 服务器上
git clone <你的-gitee-仓库地址> abubot-site
cd abubot-site
npm ci
npm run build

# 先以前台方式确认服务正常
npm run start
```

确认可访问后，再用 systemd/PM2 守护 `npm run start`，并让 Nginx 反向代理到该服务端口。部署前应在 Nginx 配置域名与证书；不要把 API 密钥、邮箱密码或服务器账号写入仓库。

## 内容边界

- 对外公司名称：成都艺速光年信息科技有限公司
- 对外联系邮箱：`contact@abubot.cn`
- 产品与研发能力只作方向性介绍，未经确认不写“已上线”“可购买”“正式发布”等表述。
- 修改联系信息、隐私政策或对外状态前，应同步检查中文与英文版本。

## 常用目录

- `app/CompanySite.tsx`：官网首页内容与交互
- `app/globals.css`：视觉样式与响应式规则
- `app/privacy/page.tsx`：隐私政策页
- `public/`：官网 Logo 与架构示意图
- `tests/rendered-html.test.mjs`：构建后的基础页面检查
