// Verifica las páginas principales contra el preview local (python -m http.server 4173 -d dist).
const { chromium } = require('playwright');
const assert = require('assert/strict');
const path = require('path');
async function main() {
  const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
  try {
    const page = await browser.newPage();
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.route('**/_vercel/**', route => route.fulfill({ status: 204, body: '' }));
    for (const width of [1440, 390, 320]) {
      await page.setViewportSize({ width, height: 900 });
      for (const route of ['/', '/senales-de-trafico.html', '/senales/stop.html', '/autoescuelas.html']) {
        await page.goto('http://127.0.0.1:4173' + route);
        await page.evaluate(() => document.fonts.ready);
        await page.evaluate(async () => {
          const images = [...document.images];
          images.forEach(img => img.loading = 'eager');
          await Promise.all(images.map(img => img.complete ? Promise.resolve() : new Promise(resolve => { img.onload = resolve; img.onerror = resolve; })));
        });
        assert.deepEqual(await page.locator('img').evaluateAll(images => images.filter(img => !img.naturalWidth).map(img => img.src)), [], route + ': imagen no cargada');
        assert.equal(await page.locator('h1').count(), 1);
        assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), route + ': desbordamiento ' + width);
        if (process.env.QA_SCREENSHOTS && width !== 320) await page.screenshot({ path: path.join(process.env.QA_SCREENSHOTS, 'bali-' + (route === '/' ? 'home' : route.split('/').pop().replace('.html', '')) + '-' + width + '.png'), fullPage: true });
      }
    }
    await page.locator('#hamburger').click();
    assert.equal(await page.locator('#hamburger').getAttribute('aria-expanded'), 'true');
    await page.keyboard.press('Escape');
    assert.equal(await page.locator('#hamburger').getAttribute('aria-expanded'), 'false');
    assert.deepEqual(errors, []);
    console.log('Interfaz verificada: 4 páginas a 3 anchos y menú.');
  } finally { await browser.close(); }
}
main().catch(error => { console.error(error); process.exitCode = 1; });
