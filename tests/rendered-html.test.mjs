import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

async function render(path = "/") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request(`http://localhost${path}`, { headers: { accept: "text/html" } }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );
}

test("server-renders the company homepage", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /NEOLYRX/);
  assert.match(html, /技术研发与内部验证阶段/);
  assert.match(html, /class="skip-link"[^>]*href="#main-content"/);
  assert.match(html, /id="main-content"/);
  assert.match(html, /class="mobile-nav-toggle"[^>]*aria-controls="primary-navigation"/);
  assert.match(html, /class="marquee-track"[^>]*aria-hidden="true"/);
  assert.doesNotMatch(html, /class="marquee-control"/);
  assert.match(html, /translate="no"/);
assert.match(html, /src="\.\/neolyrx-mark\.png"[^>]*width="/);
  assert.match(html, /architecture-sdk\.png/);
  assert.match(html, /architecture-control\.png/);
assert.match(html, /src="\.\/architecture-sdk\.png"[^>]*width="/);
assert.match(html, /src="\.\/architecture-control\.png"[^>]*width="/);
  assert.match(html, /中国四川省成都市双流区华阳街道博雅城市广场C1座511/);
  assert.match(html, /138 1876 1607/);
  assert.match(html, /class="contact-link"/);
  assert.doesNotMatch(html, /class="footer-upper"/);
  assert.doesNotMatch(html, /class="footer-status"/);
  assert.doesNotMatch(html, /class="footer-nav"/);
  assert.doesNotMatch(html, /class="footer-contact"/);
assert.match(html, /href="privacy\/"/);
  assert.doesNotMatch(html, /可购买|正式上线|已发布/);
});

test("server-renders the privacy page with the company contact", async () => {
  const response = await render("/privacy");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /隐私政策/);
  assert.match(html, /contact@abubot\.cn/);
});

test("marquee begins filled and scrolls left without an offscreen-only start", async () => {
  const css = await readFile(new URL("../app/globals.css", import.meta.url), "utf8");
  assert.match(css, /\.marquee-track\s*\{[^}]*animation:\s*marquee/i);
  assert.doesNotMatch(css, /\.marquee-track\s*\{[^}]*margin-left:\s*100%/i);
});
