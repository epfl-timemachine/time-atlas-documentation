import { required, startCapture } from '../common.mjs';

const BASE = required('DOCS_BASE_URL');
const TEAM = required('DOCS_TEAM');
const SLUG = required('DOCS_DATASET_SLUG');
const STATE = required('DOCS_STATE');
const SUBMIT = process.env.SUBMIT === '1';
const stage = process.argv[2];

const { page, out, open, shot, login, saveState, close } = await startCapture({
  guide: 'import-a-dataset',
  base: BASE,
  state: stage === 'login' ? undefined : STATE,
  out: process.argv[3],
  openWait: 2000,
  shotWait: 1500,
});

async function expand(name) {
  await page.locator('.name-cell', { hasText: new RegExp(`^\\s*${name}\\s*$`) }).getByRole('button', { name: 'Expand' }).click();
  await page.waitForTimeout(1500);
}

if (stage === 'login') {
  await login(required('DOCS_EMAIL'), required('DOCS_PASSWORD'));
  await saveState(STATE);
}

if (stage === 'upload') {
  await open(`/workspace/${TEAM}/files`);
  await page.getByRole('button', { name: 'Upload' }).click();
  await page.locator('input[type=file]:not([webkitdirectory])').setInputFiles(required('DOCS_PACKAGE'));
  await shot('1-upload');
  if (SUBMIT) {
    await page.getByRole('button', { name: 'Extract and upload' }).click();
    await page.waitForTimeout(15000);
    await open(`/workspace/${TEAM}/files`);
    for (const name of ['datasets', SLUG, 'iiif', 'manifests'])
      await expand(name);
    await shot('1-files');
  }
}

if (stage === 'import') {
  await open(`/workspace/${TEAM}/imports/new`);
  await expand('datasets');
  await page.locator('.name-cell', { hasText: new RegExp(`^\\s*${SLUG}\\s*$`) }).getByRole('checkbox').click();
  await page.waitForTimeout(2000);
  await shot('2-new-import');
  await page.getByRole('button', { name: 'Create import' }).last().click();
  await page.waitForTimeout(1500);
  await shot('2-confirm');
  if (SUBMIT) {
    await page.getByRole('alertdialog').getByRole('button', { name: 'Create import' }).click();
    for (let i = 0; i < 20; i++) {
      await page.waitForTimeout(4000);
      await page.screenshot({ path: `${out}/3-running-${String(i).padStart(2, '0')}.png`, timeout: 60000 }).catch(() => {});
    }
  }
}

await close();
