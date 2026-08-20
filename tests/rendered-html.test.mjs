import assert from "node:assert/strict";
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
  assert.match(html, /研发与内部测试中/);
  assert.match(html, /architecture-sdk\.png/);
  assert.match(html, /architecture-control\.png/);
  assert.match(html, /中国四川省成都市双流区华阳街道博雅城市广场C1座511/);
  assert.match(html, /138 1876 1607/);
  assert.match(html, /contact@abubot\.cn/);
  assert.match(html, /class="footer-status"/);
  assert.match(html, /class="footer-nav"/);
  assert.match(html, /class="footer-contact"/);
  assert.match(html, /href="\/privacy"/);
  assert.doesNotMatch(html, /可购买|正式上线|已发布/);
});

test("server-renders the privacy page with the company contact", async () => {
  const response = await render("/privacy");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /隐私政策/);
  assert.match(html, /contact@abubot\.cn/);
});
