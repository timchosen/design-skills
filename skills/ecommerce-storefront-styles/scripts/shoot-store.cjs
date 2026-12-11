// Screenshot storefront pages at 1440px and 390px for one template and
// report sideways overflow and console errors.
// Usage: BASE=http://localhost:4321 node shoot-store.cjs <template|original> <outDir> [path ...]
// Default paths: / /shop /category/<first> /shop/<product> /cart — pass your own.
// The template is chosen with the `dc_template` cookie (see templates/astro/lib/templates.ts).
const { chromium } = require("playwright");
const fs = require("fs");
const BASE = (process.env.BASE || "http://localhost:4321").replace(/\/$/, "");
const COOKIE = process.env.TEMPLATE_COOKIE || "dc_template";
const [tpl, out, ...rest] = process.argv.slice(2);
if (!tpl || !out) { console.error("usage: node shoot-store.cjs <template|original> <outDir> [path...]"); process.exit(1); }
const paths = rest.length ? rest : ["/", "/shop", "/cart"];
fs.mkdirSync(out, { recursive: true });
(async () => {
  const browser = await chromium.launch();
  let problems = 0;
  for (const [tag, w, h] of [["1440", 1440, 900], ["390", 390, 844]]) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h } });
    if (tpl !== "original") await ctx.addCookies([{ name: COOKIE, value: tpl, url: BASE }]);
    for (const p of paths) {
      const page = await ctx.newPage();
      const errs = [];
      page.on("pageerror", (e) => errs.push(e.message));
      page.on("console", (m) => m.type() === "error" && errs.push(m.text()));
      await page.goto(BASE + p, { waitUntil: "networkidle", timeout: 90000 });
      await page.waitForTimeout(600);
      const name = p === "/" ? "home" : p.replace(/^\//, "").replace(/[\/?=&]/g, "_");
      await page.screenshot({ path: `${out}/${name}-${tag}.png`, fullPage: true });
      const ov = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      const bad = ov > 0 || errs.length;
      problems += bad ? 1 : 0;
      console.log(`${bad ? "✗" : "✓"} ${tpl} ${p} ${tag}: overflow ${ov}px, ${errs.length} errors ${errs.slice(0, 2).join(" | ").slice(0, 200)}`);
      await page.close();
    }
    await ctx.close();
  }
  await browser.close();
  process.exit(problems ? 1 : 0);
})();
