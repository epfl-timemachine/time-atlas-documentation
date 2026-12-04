import { startCapture } from '../common.mjs';

const BASE = process.env.DOCS_BASE_URL ?? 'https://timeatlas.eu';
const RIALTO = '16.00,45.43800,12.33600,0.00,0.0';
const UGHI = 'a8de4475-49de-5ffd-935b-f5f1176405cb';

const { page, open, shot, close } = await startCapture({ guide: 'compare-historical-maps', base: BASE, out: process.argv[2], shotWait: 4000 });

await open(`/?position=${RIALTO}&time=1700,1799&maps=${UGHI}`);
await page.getByRole('tab', { name: /Maps/ }).first().click();
await page.waitForTimeout(1500);
await page.getByRole('tabpanel', { name: 'Maps' }).getByRole('button', { name: 'Panel settings' }).click();
await shot('1-map');

await open(`/?position=${RIALTO}&time=1700,1799&maps=${UGHI}&split=true`);
await page.getByRole('tab', { name: /Maps/ }).first().click();
await shot('2-split');

await close();
