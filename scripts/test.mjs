import { tmpdir } from "node:os";
import { join } from "node:path";
import { chromium } from "playwright-core";
import assert from "node:assert/strict";
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || "/usr/bin/chromium",
  args: ["--no-sandbox"],
});
try {
  for (const width of [1440, 390, 320, 768]) {
    const p = await browser.newPage({ viewport: { width, height: 950 } });
    p.setDefaultTimeout(5500);
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    await p.goto("http://127.0.0.1:3001/", { waitUntil: "networkidle" });
    const fits = async () =>
      assert(
        await p.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        "overflow " + width,
      );
    await fits();
    await p.screenshot({ path: join(tmpdir(), "home" + width + ".png") });
    await p.locator("#categories").scrollIntoViewIfNeeded();
    await p.locator("#categories .row").first().waitFor();
    assert.equal(await p.locator("#categories details").count(), 20);
    await fits();
    await p.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
    if (width === 1440 || width === 390) {
      await p.locator(".search input").fill("jati");
      await p.locator(".suggest a").first().waitFor();
      assert.match(await p.locator(".suggest a").first().innerText(), /Caste/);
      await p.keyboard.press("ArrowDown");
      await p.keyboard.press("Enter");
      await p.waitForURL("**/services/certificate/*");
      await p.waitForLoadState("networkidle");
      await fits();
      await p.locator(".tools button").first().click();
      await p.locator(".lang").click();
      await p.locator('[aria-label="Dark mode"]').click();
      await p.goto("http://127.0.0.1:3001/saved", { waitUntil: "networkidle" });
      assert.equal(await p.locator("article").count(), 1);
      assert.match(
        await p.locator("article strong").first().innerText(),
        /जाति/,
      );
      await p.locator(".lang").click();
      await p.goto("http://127.0.0.1:3001/all", { waitUntil: "networkidle" });
      await fits();
      assert.equal(await p.locator("article").count(), 180);
      await p.locator("select").first().selectOption("Uttar Pradesh");
      assert.ok((await p.locator("article").count()) < 180);
      await p.locator(".filters button").click();
      assert.equal(await p.locator("article").count(), 180);
      await p.locator(".buttons button").first().click();
      await p.locator("dialog input").fill("आधार");
      assert.ok((await p.locator("dialog .suggest a").count()) > 0);
    }
    assert.deepEqual(errors, []);
    console.log("Passed", width);
    await p.close();
  }
} finally {
  await browser.close();
}
