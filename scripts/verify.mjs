import { chromium } from "playwright-core";
import path from "node:path";
import assert from "node:assert/strict";
import { pathToFileURL } from "node:url";
const url = pathToFileURL(path.resolve("index.html")).href;
const b = await chromium.launch({ channel: "chrome" });
const errs = [];
const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
const p = await ctx.newPage();
p.setDefaultTimeout(5000);
p.on("pageerror", (e) => errs.push(e.message));
p.on("console", (m) => m.type() === "error" && errs.push(m.text()));
const nav = async (r) => { await p.evaluate((r) => (location.hash = r), r); await p.waitForTimeout(350); };
const snap = (n, full) => p.screenshot({ path: `.tmp/${n}.jpg`, type: "jpeg", quality: 70, fullPage: !!full });

await p.goto(url); await p.waitForSelector("h1");
// home interactions
await p.getByRole("link", { name: "Order Online" }).click();
await p.getByRole("heading", { name: "The Savora menu" }).waitFor();
await p.getByRole("button", { name: "Pizza", exact: true }).click();
assert.equal(await p.locator("main article").count(), 4);
await p.getByRole("radio", { name: "Veg", exact: true }).click();
assert.equal(await p.locator("main article").count(), 2);
await p.getByRole("searchbox", { name: "Search dishes" }).fill("zzz");
await p.getByRole("button", { name: "Clear filters" }).click();
await p.getByRole("button", { name: "Bestsellers" }).click();
assert.equal(await p.locator("main article").count(), 7);
await p.getByRole("button", { name: "Bestsellers" }).click();
await snap("menu");
await p.locator("main article").first().getByRole("button", { name: /to wishlist/ }).click();
await p.locator("main article a").first().click();
await p.getByRole("heading", { level: 1, name: "Truffle Mushroom Burger" }).waitFor();
await snap("dish");
await p.getByText("Large", { exact: true }).click();
await p.getByLabel(/Extra cheese/).check();
await p.getByRole("button", { name: "Mild" }).click();
await p.getByLabel("Cooking instructions").fill("No onions");
await p.getByRole("button", { name: "Increase quantity" }).click();
await p.getByRole("button", { name: /^Add ₹/ }).click();
await p.getByRole("button", { name: /Shopping bag, 2 items/ }).click();
await p.waitForTimeout(400); await snap("bag");
await p.getByRole("link", { name: "View cart" }).click();
await p.getByLabel("Coupon code").fill("SAVORA15");
await p.getByRole("button", { name: "Apply" }).click();
await p.getByText("Coupon discount").waitFor();
await p.getByRole("button", { name: "Increase quantity" }).first().click();
await snap("cart");
await p.getByRole("link", { name: "Proceed to checkout" }).click();
await p.getByRole("button", { name: /Place order/ }).click();
await p.getByText("Enter your name").waitFor();
await p.getByLabel("Full name").fill("Asha Verma");
await p.getByLabel("Contact number").fill("9876543210");
await p.getByLabel("Address").fill("12 Park Lane, Indiranagar 560038");
await p.getByText("Card", { exact: true }).click();
await snap("checkout");
await p.getByRole("button", { name: /Place order/ }).click();
await p.getByRole("heading", { name: /Arriving/ }).waitFor();
for (let i = 0; i < 3; i++) await p.getByRole("button", { name: "Next stage" }).click();
await p.waitForTimeout(700); await snap("track", true);
await p.getByRole("button", { name: "Search", exact: true }).click();
await p.keyboard.type("biryani");
await p.locator("dialog[open]").getByText("Dum Chicken Biryani").click();
await p.getByRole("heading", { level: 1, name: "Dum Chicken Biryani" }).waitFor();

for (const r of ["story", "locations", "catering", "contact", "wishlist", "account"]) { await nav("/" + r); await p.locator("main h1, main h2").first().waitFor(); if (r === "catering" || r === "locations") await snap(r); }
await p.getByLabel("Mobile number").fill("9876543210");
await p.getByRole("button", { name: "Continue", exact: true }).click();
for (const [i, c] of [..."1234"].entries()) await p.getByLabel(`Digit ${i + 1}`).fill(c);
await p.getByRole("button", { name: "Verify" }).click();
await p.getByLabel("Your name").fill("Asha Verma");
await p.getByRole("button", { name: "Create account" }).click();
await p.getByText("Order history").waitFor();

// app
await nav("/app/home"); await snap("app");
await p.getByRole("button", { name: "Change delivery location" }).click();
await p.getByRole("dialog").getByText("Office").click();
await p.getByRole("link", { name: "See all" }).click();
await p.getByRole("button", { name: "Under 25 min" }).click();
await p.getByText(/3 restaurants/).waitFor();
await p.locator("#phone-scroll a[href^='#/app/rest']").first().click();
await p.waitForTimeout(400); await snap("app-rest");
await p.locator("#phone-scroll a[href^='#/app/dish']").first().click();
await p.waitForTimeout(400); await snap("app-dish");
await p.getByRole("button", { name: /^Add ₹/ }).click();
await p.getByRole("heading", { name: "Cart", exact: true }).waitFor();
await snap("app-cart");
await p.getByRole("link", { name: /Checkout for/ }).click();
await p.getByRole("button", { name: /Place order/ }).click();
await p.getByRole("link", { name: "Track order" }).click();
await p.waitForTimeout(400); await snap("app-track");
for (const r of ["onboard", "login", "profile", "offers"]) { await nav("/app/" + r); await snap("app-" + r); }
await nav("/app/profile");
await p.getByRole("button", { name: /Settings/ }).click();
await p.getByRole("switch", { name: "Email offers" }).click();

// admin
await nav("/admin");
await p.getByRole("radio", { name: "30 days" }).click();
await snap("admin", true);
for (const v of ["orders", "menu", "categories", "inventory", "delivery", "customers", "coupons", "analytics", "reviews", "settings"]) { await nav("/admin/" + v); await p.locator("main").first().waitFor(); }
await nav("/admin/menu");
await p.getByRole("button", { name: "Add dish" }).click();
await p.getByLabel("Name").fill("Test Dish"); await p.getByLabel("Description").fill("A test");
await p.getByRole("button", { name: "Save dish" }).click();
assert.equal(await p.getByText("Test Dish").count(), 1);
await snap("admin-menu");

// responsive sweep
const routes = ["/", "/menu", "/dish/stack", "/cart", "/story", "/locations", "/catering", "/contact", "/wishlist", "/account", "/track", "/app/home", "/app/rest/grill", "/app/dish/stack", "/app/profile", "/app/offers", "/app/track", "/admin", "/admin/orders", "/admin/menu", "/admin/analytics"];
for (const w of [1440, 1024, 768, 390, 320]) {
  await p.setViewportSize({ width: w, height: 844 });
  for (const r of routes) {
    await p.evaluate((r) => (location.hash = r), r); await p.waitForTimeout(150);
    const over = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    if (over > 1) errs.push(`overflow ${over} at ${w} ${r}`);
    const clip = await p.evaluate(() => [...document.querySelectorAll("h1,h2,h3,button,a.btn")].filter((e) => { const b = e.getBoundingClientRect(); return b.width && b.right > innerWidth + 1 && !e.closest(".overflow-x-auto, .no-bar, svg, dialog"); }).slice(0, 2).map((e) => e.textContent.trim().slice(0, 30)));
    if (clip.length) errs.push(`clipped at ${w} ${r}: ${clip}`);
  }
}
console.log(errs.length ? errs.join("\n") : "all checks passed");
await b.close();
