import { startCapture } from '../common.mjs';

const BASE = process.env.DOCS_BASE_URL ?? 'https://timeatlas.eu';
const VENICE = '14.00,45.43700,12.33300,0.00,0.0';
const POI = '30f6891c-2df3-5560-b36f-d081dbf8a708';
const POI_POSITION = '17.00,45.43500,12.34667,0.00,0.0';

const { page, open, shot, close } = await startCapture({ guide: 'explore-a-place-and-period', base: BASE, out: process.argv[2], shotWait: 3000 });

await open(`/?position=${VENICE}&time=1700,1799`);
await page.getByRole('button', { name: 'Expand timeline' }).click();
await shot('1-period');

await open(`/?position=${POI_POSITION}&poi=${POI}`);
await shot('2-point');

await open(`/?position=${VENICE}&time=1700,1799`);
await page.getByRole('tab', { name: /Maps/ }).first().click();
await page.waitForTimeout(1500);
await page.getByRole('button', { name: 'Load maps' }).click();
await shot('3-maps');

await close();
