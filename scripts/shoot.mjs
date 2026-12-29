import { chromium } from "playwright-core";
import path from "node:path";
import { pathToFileURL } from "node:url";
const url = pathToFileURL(path.resolve("index.html")).href;
const b = await chromium.launch({ channel: "chrome" });
const errs = [];
async function shoot(name, route, w, h, full = false) {
  const p = await b.newPage({ viewport: { width: w, height: h } });
  p.on("pageerror", (e) => errs.push(route + " " + e.message));
  p.on("console", (m) => m.type() === "error" && errs.push(route + " " + m.text()));
  await p.goto(url + "#" + route);
  await p.waitForTimeout(900);
  if (full) {
    await p.evaluate(async () => { document.querySelectorAll("img").forEach((i) => (i.loading = "eager")); await Promise.all([...document.images].map((i) => i.decode().catch(() => 0))); });
    await p.waitForTimeout(300);
  }
  await p.screenshot({ path: `.tmp/${name}.jpg`, fullPage: full, quality: 70, type: "jpeg" });
  await p.close();
}
const args = process.argv.slice(2);
for (const a of args) { const [n, r, w, h, f] = a.split(","); await shoot(n, r, +w, +h, !!f); }
console.log(errs.join("\n") || "no errors");
await b.close();
