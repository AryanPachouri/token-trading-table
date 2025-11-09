// Placeholder script: take responsive screenshots via Puppeteer
import puppeteer from "puppeteer";

const breakpoints = [
  { w: 320, h: 800 },
  { w: 768, h: 1000 },
  { w: 1024, h: 900 },
  { w: 1440, h: 900 }
];

const url = "http://localhost:3000/";

const run = async () => {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  for (const bp of breakpoints) {
    await page.setViewport({ width: bp.w, height: bp.h });
    await page.goto(url, { waitUntil: "networkidle0" });
    await page.waitForSelector(".table-grid");
    await page.screenshot({ path: `./snapshot-${bp.w}.png` });
    console.log(`Saved snapshot-${bp.w}.png`);
  }
  await browser.close();
};
run();
