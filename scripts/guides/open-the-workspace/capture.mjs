import { required, startCapture } from '../common.mjs';

const BASE = required('DOCS_BASE_URL');
const STATE = required('DOCS_STATE');
const SUBMIT = process.env.SUBMIT === '1';
const stage = process.argv[2];

if (stage === 'grant') {
  const api = required('DOCS_API_URL');
  const headers = { Authorization: `Bearer ${required('DOCS_ADMIN_TOKEN')}`, Accept: 'application/json', 'Content-Type': 'application/json' };
  const query = new URLSearchParams({ status: 'pending', user: required('DOCS_EMAIL') });
  const list = await fetch(`${api}/platform/access-requests?${query}`, { headers });
  if (!list.ok) throw new Error(`Listing the access requests failed with ${list.status}`);
  const pending = (await list.json()).data.filter(request => request.capability === 'workspace.use');
  if (pending.length !== 1) throw new Error(`Expected one pending Workspace request, found ${pending.length}`);
  if (SUBMIT) {
    const approve = await fetch(`${api}/platform/access-requests/${pending[0].uuid}/approve`, { method: 'POST', headers, body: JSON.stringify({ note: 'Documentation screenshots' }) });
    if (!approve.ok) throw new Error(`Approving the request failed with ${approve.status}`);
  }
  console.log(SUBMIT ? 'approved' : 'pending', pending[0].uuid);
  process.exit(0);
}

const { page, open, shot, login, saveState, close } = await startCapture({
  guide: 'open-the-workspace',
  base: BASE,
  state: ['login', 'register'].includes(stage) ? undefined : STATE,
  out: process.argv[3],
  openWait: 2000,
  shotWait: 1500,
  timeout: 120000,
});

if (stage === 'login') {
  await login(required('DOCS_EMAIL'), required('DOCS_PASSWORD'));
}

if (stage === 'register') {
  await open('/register');
  await page.locator('input[name=name]').fill('Example Contributor');
  await page.locator('input[name=email]').fill(required('DOCS_EMAIL'));
  await page.locator('input[name=password]').fill(required('DOCS_PASSWORD'));
  await page.locator('input[name=confirmPassword]').fill(required('DOCS_PASSWORD'));
  await page.getByRole('checkbox').check();
  await shot('1-register');
  if (SUBMIT) {
    await page.getByRole('button', { name: 'Create account' }).click();
    await page.waitForTimeout(6000);
    await shot('1-registered');
  }
}

if (stage === 'email') {
  await open(required('DOCS_MAILPIT_URL'));
  await page.getByText(/verify/i).first().click();
  await page.waitForTimeout(3000);
  await shot('2-email');
  if (SUBMIT) {
    const link = await page.frameLocator('iframe').first().getByRole('link', { name: /verify/i }).first().getAttribute('href');
    await open(link);
    await shot('2-verified');
  }
}

if (stage === 'access') {
  await open('/workspace');
  await page.getByRole('textbox').fill('I am a historian at a university archive. I would like to publish a set of photographs of Venetian buildings with their places and dates.');
  await shot('3-access');
  if (SUBMIT) {
    await page.getByRole('button', { name: 'Request access' }).click();
    await page.waitForTimeout(4000);
    await shot('3-requested');
  }
}

if (stage === 'dashboard') {
  await open('/');
  await page.waitForTimeout(4000);
  await page.getByRole('banner').getByRole('button').last().click();
  await page.waitForTimeout(1500);
  await shot('4-menu');
  await page.getByRole('link', { name: 'Workspace' }).first().click();
  await page.waitForTimeout(5000);
  for (const section of ['Resources', 'Ingestions']) {
    await page.getByRole('button', { name: section }).or(page.getByText(section, { exact: true })).first().click();
    await page.waitForTimeout(1500);
  }
  await shot('5-dashboard');
}

// A registration that is not submitted leaves no session to keep.
if (stage !== 'register' || SUBMIT) await saveState(STATE);
await close();
