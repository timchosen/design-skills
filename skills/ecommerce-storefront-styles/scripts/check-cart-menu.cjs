// Add a product to the cart, open the cart drawer, open the mobile menu
// (with JavaScript on and off) and screenshot each state.
// Usage: BASE=http://localhost:4321 node check-cart-menu.cjs <template|original> <outDir> <productPath>
// Selectors match @dashcommerce/core islands; change ADD / TRIGGER / DRAWER for other stacks.
const { chromium } = require("playwright");
const BASE = (process.env.BASE || "http://localhost:4321").replace(/\/$/, "");
const COOKIE = process.env.TEMPLATE_COOKIE || "dc_template";
const ADD = ".dc-qty-row > button", TRIGGER = ".dc-cart-trigger", DRAWER = ".dc-cart-drawer", MENU = "summary.nav-trigger";
const [tpl, out, product = "/shop"] = process.argv.slice(2);
require("fs").mkdirSync(out, { recursive: true });
(async () => {
  const b = await chromium.launch();
  const ctxFor = async (o) => { const c = await b.newContext(o); if (tpl !== "original") await c.addCookies([{ name: COOKIE, value: tpl, url: BASE }]); return c; };
  for (const [tag, w, h] of [["1440", 1440, 900], ["390", 390, 844]]) {
    const ctx = await ctxFor({ viewport: { width: w, height: h } });
    const p = await ctx.newPage(); const errs = [];
    p.on("pageerror", (e) => errs.push(e.message)); p.on("console", (m) => m.type() === "error" && errs.push(m.text()));
    await p.goto(BASE + product, { waitUntil: "networkidle" });
    await p.click(ADD); await p.waitForTimeout(1500);
    // Adding to cart may already open the drawer.
    if (!(await p.locator(DRAWER).count())) await p.click(TRIGGER, { force: true });
    await p.waitForTimeout(800);
    await p.screenshot({ path: `${out}/drawer-${tag}.png` });
    const lines = await p.locator(`${DRAWER} li`).count();
    if (tag === "390") {
      await p.goto(BASE + "/", { waitUntil: "networkidle" });
      await p.click(MENU); await p.waitForTimeout(400);
      await p.screenshot({ path: `${out}/menu-390.png` });
    }
    console.log(`${tpl} ${tag}: drawer lines ${lines}, ${errs.length} errors ${errs.slice(0, 2).join(" | ").slice(0, 200)}`);
    await ctx.close();
  }
  const ctx = await ctxFor({ viewport: { width: 390, height: 844 }, javaScriptEnabled: false });
  const p = await ctx.newPage();
  await p.goto(BASE + "/", { waitUntil: "load" });
  await p.click(MENU); await p.waitForTimeout(300);
  const open = await p.evaluate(() => document.querySelector("details[data-mobile-nav]")?.open);
  console.log(`${tpl} no-JS menu opens: ${open}`);
  await p.screenshot({ path: `${out}/menu-nojs-390.png` });
  await b.close();
})();
