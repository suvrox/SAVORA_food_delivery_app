// Bundles the whole app, fonts and photographs into one offline index.html
import { build } from "esbuild";
import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

fs.mkdirSync(".tmp", { recursive: true });
execSync("npx @tailwindcss/cli -i src/app/globals.css -o .tmp/app.css --minify", { stdio: "ignore" });
const stamp = fs.readFileSync("src/app/globals.css", "utf8").split("\n").filter((l) => l.startsWith("/* Hallmark")).join("\n");
let css = fs.readFileSync(".tmp/app.css", "utf8").replace(/url\(["']?\.\.\/fonts\/([^)"']+)["']?\)/g, (_, f) => `url(data:font/woff2;base64,${fs.readFileSync(path.join("src/fonts", f)).toString("base64")})`);
if (!css.includes("Hallmark")) css = stamp + "\n" + css;

const js = await build({
  entryPoints: ["src/standalone.tsx"], bundle: true, minify: true, write: false, format: "iife", jsx: "automatic", target: "es2020",
  alias: { "@": "./src" }, define: { "process.env.NODE_ENV": '"production"' }, legalComments: "none",
});
const code = js.outputFiles[0].text.replace(/<\/script/gi, "<\\/script");
const imgs = Object.fromEntries(fs.readdirSync("public/img").map((f) => [f.replace(".webp", ""), `data:image/webp;base64,${fs.readFileSync("public/img/" + f).toString("base64")}`]));
const icon = encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="8" fill="#F26A21"/><text x="16" y="23" font-size="20" text-anchor="middle" font-family="Georgia" fill="#25211F">S</text></svg>`);

const html = `<!doctype html>
<html lang="en-IN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>Savora | Good food. Beautifully delivered.</title><link rel="icon" href="data:image/svg+xml,${icon}">
<style>${css}</style></head><body><div id="root"></div>
<noscript><p style="padding:2rem">Turn on JavaScript to view the Savora demo.</p></noscript>
<script>window.__IMG__=${JSON.stringify(imgs)};</script>
<script>${code}</script></body></html>`;
fs.writeFileSync("index.html", html);
console.log(`index.html ${(html.length / 1e6).toFixed(1)} MB`);
