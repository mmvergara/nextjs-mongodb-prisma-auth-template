// Takes the app screenshots that art.html places into the hero and preview images.
//
//   PW=<path to the playwright package> BASE=http://localhost:3000 \
//     node .github/assets/source/shoot.cjs
//
// Run it against a production build (next build && next start) backed by a
// throwaway database: it creates a demo account. Screenshots land in ./shots.
const path = require("path");
const { chromium } = require(process.env.PW || "playwright");

const base = process.env.BASE || "http://localhost:3000";
const out = path.join(__dirname, "shots");
const user = { name: "ada_lovelace", email: "ada@example.com", password: "correct-horse-1" };

// Each shot is the page's card alone, on a transparent background, so the
// boards in art.html can place it without cropping.
async function shootCard(page, selector, file) {
  await page.addStyleTag({
    content: "html, body { background: transparent !important; } .card { box-shadow: none !important; }",
  });
  await page.locator(selector).screenshot({ path: path.join(out, file), omitBackground: true });
}

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({
    viewport: { width: 1280, height: 900 },
    deviceScaleFactor: 2,
  });
  page.on("dialog", (dialog) => dialog.dismiss());

  await page.goto(base + "/sign-up");
  await page.fill("input[name=username]", user.name);
  await page.fill("input[name=email]", user.email);
  await page.fill("input[name=password]", user.password);
  await shootCard(page, ".card", "sign-up.png");

  await Promise.all([page.waitForURL("**/dashboard"), page.click("button[type=submit]")]);
  await shootCard(page, ".card", "dashboard.png");

  // The home page's live demo card, showing the signed-in session.
  await page.goto(base + "/");
  await shootCard(page, ".hero .card", "home-signed-in.png");

  await browser.close();
})().catch((error) => {
  console.error(error);
  process.exit(1);
});
