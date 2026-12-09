// Renders the static images the front page links to: og.png (social preview) and
// apple-touch-icon.png. Run by hand after changing card.html or favicon.svg:
//   node scripts/og/render.cjs
// Needs Playwright with a Chromium; the outputs are committed, nothing runs at deploy.
const path = require("path");
const { chromium } = require("playwright");

const root = path.resolve(__dirname, "../..");
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, colorScheme: "light" });
  await page.goto("file://" + path.join(__dirname, "card.html"));
  await page.screenshot({ path: path.join(root, "og.png") });

  // iOS ignores transparency and SVG here, so the icon is the light-scheme mark, full bleed.
  await page.setViewportSize({ width: 180, height: 180 });
  await page.setContent(
    `<style>html,body{margin:0;background:#1a1a1a}img{display:block;width:180px;height:180px}</style>` +
      `<img src="file://${path.join(root, "favicon.svg")}">`
  );
  await page.waitForFunction(() => document.images[0].complete);
  await page.screenshot({ path: path.join(root, "apple-touch-icon.png") });
  await browser.close();
})();
