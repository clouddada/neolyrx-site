# 官网 GitHub Pages 发布说明

## 目的与边界

`npm run build:pages` 会生成可直接托管的静态文件到 `dist-pages/`；它与当前 `npm run build`、`npm run start` 的 Vinext/Node 部署相互独立。因此可先在 GitHub Pages 验收官网，再决定是否下线 ECS 上的官网进程。

这套流程只服务官网：

- 官网：`abubot.cn`、`www.abubot.cn`
- 后端 API：`api.abubot.cn`，必须继续解析到 ECS `47.109.68.211`，不要改动。

## 本地验证

```powershell
cd D:\code\abubot-site
npm run build:pages
npm run preview:pages
```

访问终端显示的地址，确认首页、语言切换、导航锚点和 `/privacy/` 均正常。

## GitHub 设置

1. 将本项目推送到 GitHub 仓库，默认分支为 `main`。
2. 打开仓库 **Settings → Pages**，在 **Build and deployment** 中选择 **GitHub Actions**。
3. 推送到 `main` 后，仓库的 **Actions** 会执行 `Deploy GitHub Pages`。
4. Actions 成功后，再在 **Settings → Pages → Custom domain** 中先填写 `www.abubot.cn`。GitHub 会显示该域名应指向的 CNAME 目标，以该页面的实际值为准。

## 阿里云 DNS

GitHub 自定义域名配置完成后再改 DNS：

| 主机记录 | 类型 | 记录值 |
| --- | --- | --- |
| `www` | CNAME | GitHub Pages 页面显示的 `<账号或组织>.github.io` |
| `@` | A | `185.199.108.153` |
| `@` | A | `185.199.109.153` |
| `@` | A | `185.199.110.153` |
| `@` | A | `185.199.111.153` |
| `api` | A | `47.109.68.211`（保留） |

删除或替换目前将 `@`、`www` 指向 ECS 的旧记录；不要修改 `api`。DNS 生效后回到 GitHub Pages 勾选 **Enforce HTTPS**。

## 上线检查

- `https://www.abubot.cn`、`https://abubot.cn` 可访问且证书正常；
- 导航锚点、隐私政策和邮箱链接可用；
- `https://api.abubot.cn/com.abu/device/list` 仍指向 ECS；
- 网站备案通过并取得备案号后，在官网页脚补备案号与备案查询链接。

> GitHub Pages 不替代中国大陆的网站备案要求；是否可以对外访问仍以备案和当地监管要求为准。
