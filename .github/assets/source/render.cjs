// Renders every image board in art.html to its final location.
//
//   PW=<path to the playwright package> node .github/assets/source/render.cjs
//
// Run it from the repo root. Each board lists the file it produces, so this
// script is the single place to see which image feeds which page.
const path = require("path");
const os = require("os");
const { chromium } = require(process.env.PW || "playwright");

const root = path.resolve(__dirname, "../../..");
const boards = [
  // GitHub social preview, uploaded by hand in the repo settings.
  { id: "social", dpr: 1, out: [path.join(os.homedir(), "Downloads/nextjs-mongodb-prisma-auth-template-social-preview.png")] },
  // Link previews for the landing page (Open Graph and X/Twitter cards).
  { id: "og", dpr: 1, out: ["app/opengraph-image.png", "app/twitter-image.png"] },
  // README hero.
  { id: "hero", dpr: 2, out: [".github/assets/hero.png"] },
  // README "How it works" diagram.
  { id: "flow", dpr: 2, out: [".github/assets/how-it-works.png"] },
];

(async () => {
  const browser = await chromium.launch();
  for (const board of boards) {
    const page = await browser.newPage({
      viewport: { width: 1400, height: 2400 },
      deviceScaleFactor: board.dpr,
    });
    await page.goto("file://" + path.join(__dirname, "art.html"));
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(500);
    for (const out of board.out) {
      const file = path.isAbsolute(out) ? out : path.join(root, out);
      await page.locator("#" + board.id).screenshot({ path: file });
      console.log(board.id, "->", path.relative(root, file));
    }
    await page.close();
  }
  await browser.close();
})().catch((error) => {
  console.error(error);
  process.exit(1);
});
