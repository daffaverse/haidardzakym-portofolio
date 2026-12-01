import { chromium } from 'playwright';
import fs from 'node:fs';

const BASE = process.env.QA_BASE || 'http://localhost:5173';
const OUT = 'C:/Users/ASUS/.gemini/antigravity/brain/da1101da-b1f8-4474-a470-16e8f2241a3e/scratch/shots';
fs.mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
const errors = [];
page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
page.on('pageerror', (e) => errors.push('PAGEERROR ' + e.message));
page.on('response', (r) => r.status() >= 400 && errors.push(`HTTP ${r.status()} ${r.url()}`));

await page.goto(BASE, { waitUntil: 'networkidle' });
await page.waitForTimeout(2200);
await page.screenshot({ path: `${OUT}/01-hero.png` });

// Name text
console.log('NAME:', await page.locator('[data-hero="card"] p').first().innerText());
const hero = await page.locator('#home').boundingBox();
console.log('HERO bottom y (viewport 1080):', Math.round(hero.y + hero.height));

// Broken images
async function brokenImgs(label) {
  const broken = await page.evaluate(() =>
    [...document.images].filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.src)
  );
  console.log(label, 'BROKEN IMAGES:', broken.length, broken.slice(0, 6));
}

// Nav clicks -> check gap between header and section label
for (const id of ['profile', 'experience', 'projects', 'achievements', 'certifications']) {
  const labels = { profile: 'PROFILE', experience: 'EXPERIENCE', projects: 'PROJECTS', achievements: 'ACHIEVEMENTS', certifications: 'CERTIFICATIONS' };
  await page.locator('header nav button', { hasText: labels[id] }).first().click();
  await page.waitForTimeout(2600);
  const gap = await page.evaluate((sid) => {
    const h = document.querySelector('header').getBoundingClientRect();
    const a = document.getElementById(sid).querySelector('[data-anchor]').getBoundingClientRect();
    return Math.round(a.top - h.bottom);
  }, id);
  console.log(`NAV ${id}: gap header->first label = ${gap}px`);
  await page.screenshot({ path: `${OUT}/nav-${id}.png` });
}

// Full slow scroll to trigger reveals, then check hidden elements
await page.evaluate(() => window.scrollTo(0, 0));
const total = await page.evaluate(() => document.documentElement.scrollHeight);
for (let y = 0; y < total; y += 450) {
  await page.evaluate((yy) => window.scrollTo(0, yy), y);
  await page.waitForTimeout(160);
}
await page.waitForTimeout(900);
const hidden = await page.evaluate(() => {
  const out = [];
  document.querySelectorAll('[data-anim],[data-c-anim],[data-p-anim],[data-proj-cover],[data-exp-card],[data-exp-head]').forEach((el) => {
    const cs = getComputedStyle(el);
    if (cs.visibility === 'hidden' || parseFloat(cs.opacity) < 0.05) out.push(el.className.slice(0, 50) || el.tagName);
  });
  return out;
});
console.log('STILL HIDDEN AFTER FULL SCROLL:', hidden.length, hidden.slice(0, 8));
await brokenImgs('HOME');

// Publication link
const pub = await page.locator('a[href*="uns.id/publication"]').count();
console.log('PUBLICATION LINKS:', pub, await page.locator('a[href*="uns.id/publication"]').first().getAttribute('href'));

// Projects section screenshots
await page.locator('header nav button', { hasText: 'PROJECTS' }).first().click();
await page.waitForTimeout(1600);
await page.screenshot({ path: `${OUT}/projects-cover.png` });
await page.mouse.wheel(0, 900);
await page.waitForTimeout(1200);
await page.screenshot({ path: `${OUT}/projects-cards.png` });
await page.mouse.wheel(0, 1000);
await page.waitForTimeout(1200);
await page.screenshot({ path: `${OUT}/projects-slide1.png` });

// Scroll-to-top
await page.evaluate(() => window.scrollTo(0, 3000));
await page.waitForTimeout(500);
const topBtn = page.locator('button[aria-label="Back to top"]');
console.log('TOP BTN opacity visible:', await topBtn.evaluate((b) => getComputedStyle(b).opacity));
await page.screenshot({ path: `${OUT}/scrolltop.png` });
await topBtn.click();
await page.waitForTimeout(1500);
console.log('AFTER TOP CLICK scrollY:', await page.evaluate(() => Math.round(window.scrollY)));

// Detail page
await page.goto(`${BASE}/projects/market-dashboard`, { waitUntil: 'networkidle' });
await page.waitForTimeout(1500);
await page.screenshot({ path: `${OUT}/detail.png`, fullPage: false });
await brokenImgs('DETAIL');

// Language switch
await page.goto(BASE, { waitUntil: 'networkidle' });
await page.locator('button', { hasText: /^ID$/ }).first().click();
await page.waitForTimeout(600);
console.log('ID NAV:', await page.locator('header nav').innerText());

console.log('CONSOLE/NETWORK ERRORS:', errors.length, errors.slice(0, 6));
await browser.close();
