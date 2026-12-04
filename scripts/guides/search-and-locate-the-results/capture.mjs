import { startCapture } from '../common.mjs';

const BASE = process.env.DOCS_BASE_URL ?? 'https://timeatlas.eu';
const VENICE = '14.50,45.43800,12.33600,0.00,0.0';

const { page, open, shot, close } = await startCapture({ guide: 'search-and-locate-the-results', base: BASE, out: process.argv[2], shotWait: 4000 });

await open('/search?q=Rialto&images=1');
await shot('1-results');

await open('/search?q=Rialto&datasets=europeana-pipeline-postcards&f[final_country]=Italy&images=1');
await page.getByRole('button', { name: 'Filters' }).click();
await page.waitForTimeout(2000);
await page.locator('button, label', { hasText: /^Italy\s*7$/ }).first().scrollIntoViewIfNeeded();
await shot('2-filters');

await open(`/?q=Rialto&position=${VENICE}`);
await shot('3-map');

await close();
