import { existsSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

export function required(name) {
  const value = process.env[name];
  if (!value) {
    console.error(`${name} is not set. Set it in an env file and run the script with node --env-file=<file>.`);
    process.exit(1);
  }
  return value;
}

// Each guide sets its own waits, because the screens load at different speeds.
export async function startCapture({ guide, base, state, out, openWait = 3000, shotWait = 0, timeout = 90000 }) {
  out ??= fileURLToPath(new URL(`./${guide}/originals`, import.meta.url));
  mkdirSync(out, { recursive: true });
  const browser = await chromium.launch({ channel: 'chrome' });
  const ctx = await browser.newContext({
    storageState: state && existsSync(state) ? state : undefined,
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 2,
    locale: 'en-US',
    colorScheme: 'light',
  });
  // The development toolbar of Nuxt is not part of the interface.
  await ctx.addInitScript(() => {
    document.addEventListener('DOMContentLoaded', () => {
      const style = document.createElement('style');
      style.textContent = '#nuxt-devtools-container, #nuxt-devtools-anchor { display: none !important; }';
      document.head.append(style);
    });
  });
  const page = await ctx.newPage();

  async function open(path) {
    await page.goto(/^https?:/.test(path) ? path : base + path, { waitUntil: 'networkidle', timeout });
    const accept = page.getByRole('button', { name: 'Accept' });
    if (await accept.isVisible().catch(() => false)) await accept.click();
    await page.waitForTimeout(openWait);
  }
  async function shot(name) {
    await page.waitForTimeout(shotWait);
    await page.screenshot({ path: `${out}/${name}.png` });
    console.log(name, page.url());
  }
  async function login(email, password) {
    await open('/login');
    await page.getByLabel(/email/i).fill(email);
    await page.locator('input[name=password]').fill(password);
    await page.getByRole('button', { name: /log in/i }).click();
    await page.waitForTimeout(5000);
  }
  async function saveState(path) {
    await ctx.storageState({ path });
  }

  return { page, out, open, shot, login, saveState, close: () => browser.close() };
}
