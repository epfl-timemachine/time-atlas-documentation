import { startCapture } from '../common.mjs';

const BASE = process.env.DOCS_BASE_URL ?? 'https://timeatlas.eu';
const RECORD = 'd4a8b0f9-a6e3-57ed-a28e-4db4b35c324e';
const POI = '30f6891c-2df3-5560-b36f-d081dbf8a708';
const DATASET = 'ceae95e7-b6cc-5e0c-849b-69774b6aa43c';
const OVERVIEW = '13.50,45.42760,12.33600,0.00,0.0';

const { page, out, open, shot, close } = await startCapture({ guide: 'follow-a-record-to-its-source', base: BASE, out: process.argv[2] });

await open(`/?position=${OVERVIEW}&data=${DATASET}&time=1582,1582&poi=${POI}&hr=${RECORD}`);
await shot('1-map');

await page.setViewportSize({ width: 1024, height: 900 });
await open(`/historical-record/${RECORD}`);
await page.screenshot({ path: `${out}/2-record-full.png`, fullPage: true });
console.log('2-record-full');
await page.setViewportSize({ width: 1440, height: 900 });

await open(`/collection/${DATASET}`);
await page.waitForTimeout(4000);
await shot('4-collection');

await open(`/historical-record/${RECORD}`);
await page.getByRole('button', { name: 'Source', exact: true }).or(page.getByRole('link', { name: 'Source', exact: true })).first().click();
await page.waitForLoadState('networkidle');
await page.waitForTimeout(4000);
await shot('5-document-space');

await close();
