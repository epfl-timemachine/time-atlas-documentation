import { required, startCapture } from '../common.mjs';

const BASE = required('DOCS_BASE_URL');
const TEAM = required('DOCS_TEAM');
const SLUG = required('DOCS_DATASET_SLUG');
const STATE = required('DOCS_STATE');
const SUBMIT = process.env.SUBMIT === '1';
const stage = process.argv[2];

const { page, open, shot, login, saveState, close } = await startCapture({
  guide: 'review-and-publish-a-dataset',
  base: BASE,
  state: stage === 'login' ? undefined : STATE,
  out: process.argv[3],
  openWait: 2000,
  shotWait: 1500,
});

async function openImport() {
  await open(`/workspace/${TEAM}/imports`);
  await page.getByText(SLUG).first().click();
  await page.waitForTimeout(4000);
}

if (stage === 'login') {
  await login(required('DOCS_EMAIL'), required('DOCS_PASSWORD'));
  await saveState(STATE);
}

if (stage === 'review') {
  await open(`/workspace/${TEAM}/resources/datasets`);
  await page.getByRole('link', { name: required('DOCS_DATASET_TITLE') }).first().click();
  await page.waitForTimeout(8000);
  await page.getByRole('heading', { name: 'Historical records' }).evaluate(el => el.scrollIntoView({ block: 'start' }));
  await page.mouse.wheel(0, -120);
  await page.waitForTimeout(4000);
  await shot('1-review');
}

if (stage === 'publish') {
  await openImport();
  await page.getByRole('button', { name: 'Publish everything' }).click();
  await page.waitForTimeout(1500);
  const dialog = page.getByRole('alertdialog');
  await dialog.getByRole('combobox').click();
  await page.waitForTimeout(1000);
  await shot('2-publish');
  await page.getByRole('option', { name: 'Team only' }).click();
  await page.waitForTimeout(800);
  if (SUBMIT) {
    await dialog.getByRole('button', { name: 'Publish everything' }).click();
    await page.waitForTimeout(8000);
    await openImport();
    await shot('3-published');
  }
}

await close();
