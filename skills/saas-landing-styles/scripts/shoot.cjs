// Screenshot pages at laptop and phone widths and report horizontal overflow and script errors.
// Works with any stack: pass http(s) URLs or file:// paths.
// Usage: node shoot.cjs <outDir> <url> [url...]
// Example: node shoot.cjs ./shots http://localhost:3000/lab/calm file://$PWD/templates/html/02-dark.html
// Needs Playwright with Chromium: npm i -D playwright && npx playwright install chromium
const { chromium } = require("playwright");
const fs = require("fs");
const [out, ...urls] = process.argv.slice(2);
if (!out || !urls.length) { console.error("usage: node shoot.cjs <outDir> <url>..."); process.exit(1); }
fs.mkdirSync(out, { recursive: true });
const name = (u) => u.replace(/^[a-z]+:\/\/+/, "").replace(/\.html?$/, "").replace(/[^a-z0-9]+/gi, "-").replace(/^-|-$/g, "").slice(-60) || "page";
(async () => {
  const browser = await chromium.launch();
  let problems = 0;
  for (const url of urls) for (const [tag, width, height] of [["desktop", 1440, 900], ["phone", 390, 844]]) {
    const page = await (await browser.newContext({ viewport: { width, height } })).newPage();
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
    await page.goto(url, { waitUntil: "networkidle" });
    const h = await page.evaluate(() => document.body.scrollHeight);
    for (let y = 0; y < h; y += 600) { await page.evaluate((v) => scrollTo(0, v), y); await page.waitForTimeout(50); }
    await page.evaluate(() => scrollTo(0, 0));
    await page.waitForTimeout(800);
    const n = name(url);
    await page.screenshot({ path: `${out}/${n}-${tag}-top.png` });
    await page.evaluate(() => document.querySelectorAll("[data-rv]").forEach((e) => e.classList.add("in")));
    await page.screenshot({ path: `${out}/${n}-${tag}-full.png`, fullPage: true });
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    const bad = overflow > 0 || errors.length;
    problems += bad ? 1 : 0;
    console.log(`${bad ? "✗" : "✓"} ${n} ${tag}: overflow ${overflow}px, ${errors.length} errors${errors.length ? " " + JSON.stringify(errors.slice(0, 3)) : ""}`);
  }
  await browser.close();
  process.exit(problems ? 1 : 0);
})();
