import assert from "node:assert/strict";
const root = "http://127.0.0.1:3001";
const xml = await (await fetch(root + "/sitemap.xml")).text();
const urls = Array.from(
  xml.matchAll(/<loc>([^<]+)<\/loc>/g),
  (m) => new URL(m[1]).pathname,
);
assert.equal(urls.length, new Set(urls).size);
assert.equal(urls.filter((p) => p.split("/").length === 4).length, 180);
for (const path of urls) {
  const response = await fetch(root + path);
  assert.equal(response.status, 200, path);
  assert((await response.text()).includes("<h1"), path);
}
assert.equal((await fetch(root + "/not-a-real-page")).status, 404);
console.log("Passed", urls.length, "unique routes and custom 404");
