// Take sectional screenshots for design QA
const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  await page.goto('file:///C:/Users/gsent/Desktop/crispsync/index.html', { waitUntil: 'load' });
  // Wait for fonts
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(400);

  const tag = process.argv[2] || 'v1';

  // Hero (viewport)
  await page.screenshot({ path: `screenshot-${tag}-1-hero.png` });

  // Scroll segments capturing each block
  const sections = [
    ['#main .mockup-section', `screenshot-${tag}-2-mockup.png`],
    ['#modules', `screenshot-${tag}-3-modules-intro.png`],
    ['main > section.module:nth-of-type(4)', `screenshot-${tag}-4-module1.png`],
    ['main > section.module:nth-of-type(5)', `screenshot-${tag}-5-module2.png`],
    ['main > section.module:nth-of-type(6)', `screenshot-${tag}-6-module3.png`],
    ['main > section.module:nth-of-type(7)', `screenshot-${tag}-7-module4.png`],
    ['.tenancy', `screenshot-${tag}-8-tenancy.png`],
    ['.capabilities', `screenshot-${tag}-9-capabilities.png`],
    ['.trust', `screenshot-${tag}-10-trust.png`],
    ['.pricing', `screenshot-${tag}-11-pricing.png`],
    ['.faq', `screenshot-${tag}-12-faq.png`],
    ['.demo-cta', `screenshot-${tag}-13-demo.png`],
    ['.footer', `screenshot-${tag}-14-footer.png`],
  ];

  for (const [sel, path] of sections) {
    try {
      const el = await page.$(sel);
      if (!el) { console.log('miss:', sel); continue; }
      await el.scrollIntoViewIfNeeded();
      await page.waitForTimeout(200);
      await el.screenshot({ path });
      console.log('ok:', path);
    } catch (e) {
      console.log('err:', sel, e.message);
    }
  }

  // Module-by-module via .module index
  const modules = await page.$$('.module');
  for (let i = 0; i < modules.length; i++) {
    await modules[i].scrollIntoViewIfNeeded();
    await page.waitForTimeout(150);
    await modules[i].screenshot({ path: `screenshot-${tag}-mod${i+1}.png` });
    console.log('ok: mod', i+1);
  }

  // Full page
  await page.goto('file:///C:/Users/gsent/Desktop/crispsync/index.html', { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(400);
  await page.screenshot({ path: `screenshot-${tag}-full.png`, fullPage: true });
  console.log('ok: full');

  // Mobile shots
  await page.setViewportSize({ width: 390, height: 844 });
  await page.waitForTimeout(200);
  await page.screenshot({ path: `screenshot-${tag}-mobile-hero.png` });
  await page.screenshot({ path: `screenshot-${tag}-mobile-full.png`, fullPage: true });
  console.log('ok: mobile');

  await browser.close();
})();
