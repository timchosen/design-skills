// Screenshot design-lab pages at laptop and phone widths and report problems.
// Usage: node shoot.cjs <baseUrl> <outDir> <slug> [slug...]
// Example: node shoot.cjs http://localhost:4411 ./shots calm dark gradient
// Needs Playwright with Chromium: npm i -D playwright && npx playwright install chromium
const { chromium } = require("playwright");
const fs = require("fs");
const [base, out, ...slugs] = process.argv.slice(2);
if (!base || !out || !slugs.length) { console.error("usage: node shoot.cjs <baseUrl> <outDir> <slug>..."); process.exit(1); }
fs.mkdirSync(out, { recursive: true });
(async () => {
  const browser = await chromium.launch();
  let problems = 0;
  for (const slug of slugs) for (const [tag, width, height] of [["desktop", 1440, 900], ["phone", 390, 844]]) {
    const page = await (await browser.newContext({ viewport: { width, height } })).newPage();
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
    await page.goto(`${base.replace(/\/$/, "")}/lab/${slug}/`, { waitUntil: "networkidle" });
    const h = await page.evaluate(() => document.body.scrollHeight);
    for (let y = 0; y < h; y += 600) { await page.evaluate((v) => scrollTo(0, v), y); await page.waitForTimeout(50); }
    await page.evaluate(() => scrollTo(0, 0));
    await page.waitForTimeout(800);
    await page.screenshot({ path: `${out}/${slug}-${tag}-top.png` });
    await page.evaluate(() => document.querySelectorAll("[data-rv]").forEach((e) => e.classList.add("in")));
    await page.screenshot({ path: `${out}/${slug}-${tag}-full.png`, fullPage: true });
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    const bad = overflow > 0 || errors.length;
    problems += bad ? 1 : 0;
    console.log(`${bad ? "✗" : "✓"} ${slug} ${tag}: overflow ${overflow}px, ${errors.length} errors${errors.length ? " " + JSON.stringify(errors.slice(0, 3)) : ""}`);
  }
  await browser.close();
  process.exit(problems ? 1 : 0);
})();
