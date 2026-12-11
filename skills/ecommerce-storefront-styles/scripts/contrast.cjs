// WCAG AA colour-contrast audit with axe-core, per template, at both widths.
// Needs: npm i -D axe-core playwright
// Usage: BASE=http://localhost:4321 node contrast.cjs "<path,path,...>" <template> [template ...]
const { chromium } = require("playwright");
const axe = require("fs").readFileSync(require.resolve("axe-core/axe.min.js"), "utf8");
const BASE = (process.env.BASE || "http://localhost:4321").replace(/\/$/, "");
const COOKIE = process.env.TEMPLATE_COOKIE || "dc_template";
const [pathList, ...tpls] = process.argv.slice(2);
const paths = (pathList || "/").split(",");
(async () => {
  const b = await chromium.launch();
  let total = 0;
  for (const t of tpls) for (const w of [1440, 390]) {
    const ctx = await b.newContext({ viewport: { width: w, height: 900 }, reducedMotion: "reduce" });
    if (t !== "original") await ctx.addCookies([{ name: COOKIE, value: t, url: BASE }]);
    for (const p of paths) {
      const pg = await ctx.newPage();
      await pg.goto(BASE + p, { waitUntil: "networkidle" });
      await pg.addScriptTag({ content: axe });
      const v = await pg.evaluate(async () => (await axe.run(document, { runOnly: ["color-contrast"] })).violations);
      const nodes = v.flatMap((x) => x.nodes);
      total += nodes.length;
      console.log(`${nodes.length ? "✗" : "✓"} ${t} ${w} ${p}: ${nodes.length}`);
      nodes.slice(0, 4).forEach((n) => console.log("   ", n.target.join(" "), "::", (n.any[0]?.message || "").replace(/\s+/g, " ").slice(0, 120)));
      await pg.close();
    }
    await ctx.close();
  }
  await b.close();
  process.exit(total ? 1 : 0);
})();
