# NEOLYRX Company Site Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 将现有 NEOLYRX 企业官网改造成适合研发阶段组织认证的中英双语公司主页，并融入透明 Logo、真实架构图和 MiMo 风格的叙事节奏。

**Architecture:** 保留现有 vinext/React 单页结构和隐私政策路由，主要在 `app/CompanySite.tsx` 与 `app/globals.css` 内完成页面结构和视觉系统；静态素材放入 `public/`，不引入后端数据、登录、下载或第三方运行时。架构图采用可访问的图片展示容器，移动端只对图片区域开启横向滚动。

**Tech Stack:** React 19、vinext、Tailwind CSS 4、原生 CSS、Node test runner。

**Spec:** `docs/superpowers/specs/2026-08-20-neolyrx-company-site-design.md`

## Global Constraints

- 不宣称阿布机器人已发布、可购买或正式上线；统一使用“研发与内部测试中”。
- 不复制 Xiaomi MiMo 的 Logo、文案、图片或品牌标识，只借鉴留白、强标题、重复字纹和信息分区节奏。
- Logo 必须使用透明背景资源，浅色和深色背景均不能出现白色矩形底。
- 架构图不重绘、不篡改图中技术内容；桌面端完整展示，窄屏保留横向查看能力。
- 中英文切换不改变路由；所有装饰动效遵守 `prefers-reduced-motion`。
- 保持现有包管理、脚本、锁文件和 Sites hosting 配置。

### Task 1: Prepare brand and architecture assets

**Files:**
- Create: `public/neolyrx-mark.png`
- Create: `public/architecture-sdk.png`
- Create: `public/architecture-control.png`
- Modify: `public/og.png` only if the final social card is regenerated and verified

**Interfaces:**
- Produces `/neolyrx-mark.png` for `BrandMark`.
- Produces `/architecture-sdk.png` and `/architecture-control.png` for the capabilities section.

- [ ] **Step 1: Create transparent logo asset from the supplied mark**

Use the provided logo as the edit target and preserve the blue mark exactly; remove only the white canvas, keep anti-aliased edges, and export a transparent PNG. Inspect the result at 1x and 4x before placing it in `public/`.

- [ ] **Step 2: Copy the two supplied architecture images into `public/` with stable filenames**

Use the images as content assets, preserving their aspect ratios and original pixels; do not add generated labels over them.

- [ ] **Step 3: Verify asset dimensions and alpha**

Run a small image inspection command and confirm the logo has an alpha channel and the architecture images have non-zero dimensions before wiring them into React.

### Task 2: Replace the home page content model and layout

**Files:**
- Modify: `app/CompanySite.tsx`
- Modify: `app/layout.tsx`
- Modify: `app/page.tsx` only when metadata needs to match the new page copy

**Interfaces:**
- `CompanySite` continues to export the existing client component.
- `BrandMark` accepts `compact?: boolean` and renders `/neolyrx-mark.png`.

- [ ] **Step 1: Define bilingual content for the new sections**

Keep the current language state and replace copy with: brand hero, R&D status, company overview, capabilities, architecture captions, R&D directions, contact, and privacy link. Use company legal name and the supplied address/phone/email; use `postmaster@abubot.cn` rather than the old placeholder `contact@abubot.cn`.

- [ ] **Step 2: Add the MiMo-inspired hero rhythm without copying its identity**

Add a large `NEOLYRX` wordmark, a compact eyebrow, a short bilingual-safe hero title, a one-sentence R&D description, and a quiet “研发与内部测试中 / R&D and internal testing” status marker. Add a repeated horizontal word band using text/CSS only.

- [ ] **Step 3: Add the capabilities and architecture sections**

Create a two-column capabilities grid and two `figure` blocks with `img`, `figcaption`, `loading="lazy"`, and meaningful alt text. Use a wrapper class that permits horizontal scrolling only for the image when the viewport is narrower than the source diagram.

- [ ] **Step 4: Keep the contact and privacy routes stable**

Preserve `#contact` and `/privacy` links, update the footer legal copy, and keep all links keyboard reachable with visible focus styles supplied by CSS.

### Task 3: Rebuild the visual system and responsive behavior

**Files:**
- Modify: `app/globals.css`

**Interfaces:**
- Provides classes used by `CompanySite`: `.site-shell`, `.site-header`, `.hero`, `.marquee-band`, `.capability-grid`, `.architecture-gallery`, `.architecture-frame`, `.status-banner`, `.contact-section`, and responsive variants.

- [ ] **Step 1: Replace starter styling with the brand token layer**

Define ink, paper, muted, line, blue, blue-dark, cyan, spacing and radius variables. Keep body readable on light and dark sections and use `color-scheme: light` only when it does not suppress user settings.

- [ ] **Step 2: Implement the visual hierarchy**

Style the hero as a high-contrast editorial block with large responsive type, a blue radial gradient field around the transparent mark, a thin grid/line motif, and restrained borders. Keep the architecture gallery visually secondary to the company message.

- [ ] **Step 3: Implement responsive layout and overflow rules**

Use a desktop two-column hero and capabilities grid, collapse to one column below 760px, and set `overflow-x: auto` only on `.architecture-frame`. Ensure `body` and the main shell never create page-level horizontal overflow.

- [ ] **Step 4: Add motion and reduced-motion fallback**

Use CSS animation for the repeated word band and a slow mark glow; wrap both in `@media (prefers-reduced-motion: reduce)` to disable animation and preserve static readability.

- [ ] **Step 5: Add accessibility states**

Provide `:focus-visible` outlines, sufficient text contrast, semantic heading order, `aria-label` for language switching, and `aria-hidden` only for purely decorative shapes.

### Task 4: Update metadata and social preview

**Files:**
- Modify: `app/layout.tsx`
- Modify: `app/page.tsx`
- Test: `tests/rendered-html.test.mjs`

**Interfaces:**
- Root metadata describes Chengdu Yisu Guangnian and current R&D status.
- The rendered HTML includes the architecture section, contact email, and privacy link.

- [ ] **Step 1: Update title and description**

Use bilingual-neutral metadata that does not claim public product availability; keep `metadataBase` on `https://abubot.cn`.

- [ ] **Step 2: Update the social preview reference**

Keep the existing `public/og.png` only if its text and visual content match the final page. If it is stale, generate one cohesive replacement after the visual direction is stable and inspect it before wiring it.

- [ ] **Step 3: Extend the rendered HTML assertions**

Assert that the build output contains `NEOLYRX`, the R&D status copy, `architecture-sdk.png`, `architecture-control.png`, `postmaster@abubot.cn`, and `/privacy`.

### Task 5: Validate the finished site

**Files:**
- Modify: none unless validation exposes a real defect

- [ ] **Step 1: Run the production build**

Run `npm run build`; fix only actual compile/runtime failures.

- [ ] **Step 2: Run lint and rendered HTML tests**

Run `npm run lint` and `npm test`; keep any unrelated pre-existing warning documented rather than hiding it.

- [ ] **Step 3: Check the local page at desktop and narrow widths**

Start the existing dev server, verify the root route responds, check that the page has no body-level horizontal overflow, and confirm the architecture figures remain readable through their dedicated horizontal viewer.

- [ ] **Step 4: Final review against the spec**

Confirm the content does not imply the robot is publicly released, the Logo has no white box, navigation anchors still work, and reduced-motion CSS is present.
