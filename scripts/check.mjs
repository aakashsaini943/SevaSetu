import { readFileSync, writeFileSync } from "node:fs";
import { setTimeout as pause } from "node:timers/promises";
const read = (name) =>
  JSON.parse(readFileSync("data/" + name + ".json", "utf8"));
const sources = read("sources"),
  rows = read("entries");
const urls = [
  ...new Set(
    sources.flatMap((s) => [s.url, s.source, ...s.resources.map((r) => r[2])]),
  ),
];
const initial = new Set(urls.map((u) => new URL(u).hostname));
const approved = new Set([
  ...initial,
  ...sources.filter((s) => s.redirect).map((s) => new URL(s.final).hostname),
]);
const times = new Map();
async function inspect(url) {
  let current = new URL(url),
    status = 0;
  const result = (note) => ({
    url,
    status,
    final: current.origin + current.pathname,
    redirect: current.href !== url,
    note,
  });
  try {
    for (let n = 0; n < 6; n++) {
      if (
        current.protocol !== "https:" ||
        !approved.has(current.hostname) ||
        current.username ||
        current.password
      )
        return result("Review redirect without following");
      await pause(
        Math.max(0, (times.get(current.hostname) || 0) + 2200 - Date.now()),
      );
      times.set(current.hostname, Date.now());
      const r = await fetch(current, {
        redirect: "manual",
        signal: AbortSignal.timeout(15000),
        headers: { "user-agent": "SevaSetuDirectory/1.0 (public link check)" },
      });
      status = r.status;
      const next = r.headers.get("location");
      if (status >= 300 && status < 400 && next) {
        await r.body?.cancel();
        current = new URL(next, current);
        continue;
      }
      if (status === 429) times.set(current.hostname, Date.now() + 60000);
      const reader = r.body?.getReader();
      const prefix = new TextDecoder().decode((await reader?.read())?.value);
      await reader?.cancel();
      if ([404, 410].includes(status)) return result("Broken response");
      if (
        !r.ok ||
        /captcha|access denied|under maintenance|forbidden/i.test(prefix)
      )
        return result("Manual review");
      if (/\.pdf$/i.test(url) && !prefix.startsWith("%PDF"))
        return result("Review file type");
      return result("Responded • content review still required");
    }
    return result("Redirect limit");
  } catch (e) {
    return result(e.name);
  }
}
if (
  new Set(rows.map((r) => r[0])).size !== rows.length ||
  sources.length !== rows.length ||
  rows.some((r) => sources.filter((s) => s.id === r[0]).length !== 1)
)
  throw Error("Invalid service IDs");
const checks = [];
for (const u of urls) {
  const check = await inspect(u);
  checks.push(check);
  console.log(check.status, new URL(u).host, check.note);
  writeFileSync(
    "link-check.json",
    JSON.stringify(
      {
        checkedAt: new Date(),
        services: rows.length,
        urls: urls.length,
        checks,
      },
      null,
      2,
    ),
  );
}
