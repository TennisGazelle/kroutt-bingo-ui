// Captures the running React app, not an illustrative mockup.
// Usage (after npm run dev): node scripts/capture-dashboard.cjs
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

(async () => {
  const browser = await chromium.launch({ headless: true });
  try {
    const page = await browser.newPage({ viewport: { width: 1536, height: 1024 }, deviceScaleFactor: 1 });
    await page.goto('http://127.0.0.1:3000', { waitUntil: 'networkidle' });
    await page.getByRole('button', { name: 'I 23, not called' }).click();
    await page.getByRole('button', { name: 'I 27, not called' }).click();
    await page.getByRole('button', { name: 'G 57, not called' }).click();
    await page.getByRole('combobox').click();
    await page.getByRole('option', { name: 'Four Corners' }).click();
    await page.getByText('The 4 corners').waitFor();
    const output = path.join(__dirname, '..', 'docs', 'screenshots', 'host-dashboard.png');
    fs.mkdirSync(path.dirname(output), { recursive: true });
    await page.screenshot({ path: output, fullPage: true, animations: 'disabled' });
    console.log('Captured live dashboard:', output);
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exit(1); });
